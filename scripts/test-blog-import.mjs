import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";


const importer = path.resolve("scripts/import-blogs.mjs");
const root = fs.mkdtempSync(
  path.join(os.tmpdir(), "deaf-blog-test-")
);

const output = path.join(root, "src/data/cmsBlogs.js");
const input = path.join(root, "blogs-export.json");

fs.mkdirSync(path.dirname(output), { recursive: true });

let passed = 0;
let failed = 0;

const date = "2026-12-16T10:00:00.000Z";

const validBlog = {
  slug: "test-article",
  title: "Test Article",
  excerpt: "Test article description.",
  content: "<h2>Introduction</h2><p>Safe content.</p>",
  category: "Community",
  author: "Community Team",
  image: "",
  imageAlt: "",
  showImage: false,
  country: "Global",
  signLanguage: "All Sign Languages",
  tags: ["Community"],
  featured: false,
  seoTitle: "",
  seoDescription: "",
  createdAt: date,
  updatedAt: date,
  status: "published",
};

function runImport(blogs, overrides = {}) {
  fs.writeFileSync(
    input,
    JSON.stringify({
      schemaVersion: 1,
      exportedAt: date,
      count: blogs.length,
      blogs,
      ...overrides,
    })
  );

  return spawnSync(
    process.execPath,
    [importer, input],
    { cwd: root, encoding: "utf8" }
  );
}

async function test(name, callback) {
  try {
    await callback();
    passed++;
    console.log(`PASS: ${name}`);
  } catch (error) {
    failed++;
    console.error(`FAIL: ${name}`);
    console.error(error.message);
  }
}

function reject(changes) {
  const before = fs.readFileSync(output, "utf8");

  const result = runImport([
    { ...validBlog, ...changes },
  ]);

  assert.equal(result.status, 1);
  assert.equal(fs.readFileSync(output, "utf8"), before);
}

async function readBlogs() {
  const source = fs.readFileSync(output, "utf8");

  const module = await import(
    "data:text/javascript;base64," +
    Buffer.from(source).toString("base64")
  );

  return module.cmsBlogs;
}

try {
  await test("Valid published article", async () => {
    assert.equal(runImport([validBlog]).status, 0);
    const blogs = await readBlogs();
    assert.equal(blogs.length, 1);
    assert.equal(blogs[0].slug, validBlog.slug);
  });

  await test("Reject draft article", () => {
    reject({ status: "draft" });
  });

  await test("Reject invalid slug", () => {
    reject({ slug: "../unsafe" });
  });

  await test("Reject empty title", () => {
    reject({ title: "" });
  });

  await test("Reject oversized title", () => {
    reject({ title: "a".repeat(151) });
  });

  await test("Reject empty content", () => {
    reject({ content: "" });
  });

  await test("Reject invalid date", () => {
    reject({ createdAt: "invalid" });
  });

  await test("Reject reversed dates", () => {
    reject({ updatedAt: "2020-01-01T00:00:00Z" });
  });

  await test("Reject duplicate tags", () => {
    reject({ tags: ["Test", "Test"] });
  });

  await test("Reject invalid boolean", () => {
    reject({ featured: "true" });
  });

  await test("Reject unsafe image URL", () => {
    reject({ image: "javascript:alert(1)" });
  });

  await test("Reject image path traversal", () => {
    reject({ image: "/images/../private.png" });
  });

  await test("Reject missing local image", () => {
    reject({ image: "/images/missing.webp" });
  });

  await test("Require visible cover image alt text", () => {
    reject({
      image: "https://example.com/image.webp",
      showImage: true,
      imageAlt: "",
    });
  });

  await test("Reject duplicate slugs", () => {
    assert.equal(
      runImport([validBlog, validBlog]).status,
      1
    );
  });

  await test("Reject empty export", () => {
    assert.equal(runImport([]).status, 1);
  });

  await test("Reject invalid schema", () => {
    assert.equal(
      runImport([validBlog], { schemaVersion: 99 }).status,
      1
    );
  });

  await test("Reject count mismatch", () => {
    assert.equal(
      runImport([validBlog], { count: 99 }).status,
      1
    );
  });

  await test("Remove malicious scripts", async () => {
    assert.equal(runImport([{
      ...validBlog,
      content: "<p>Safe text</p><script>alert(1)</script>",
    }]).status, 0);

    const [blog] = await readBlogs();

    assert.ok(!blog.content.includes("<script"));
    assert.ok(!blog.content.includes("alert(1)"));
  });

  await test("Remove unsafe event handlers", async () => {
    assert.equal(runImport([{
      ...validBlog,
      content: '<p onclick="alert(1)">Safe text</p>',
    }]).status, 0);

    const [blog] = await readBlogs();
    assert.ok(!blog.content.includes("onclick"));
  });

  await test("Remove javascript links", async () => {
    assert.equal(runImport([{
      ...validBlog,
      content: '<p><a href="javascript:alert(1)">Link</a></p>',
    }]).status, 0);

    const [blog] = await readBlogs();
    assert.ok(!blog.content.includes("javascript:"));
  });

  await test("Remove unauthorized iframe", async () => {
    assert.equal(runImport([{
      ...validBlog,
      content: '<p>Video</p><iframe src="https://evil.example"></iframe>',
    }]).status, 0);

    const [blog] = await readBlogs();
    assert.ok(!blog.content.includes("<iframe"));
  });

  await test("Preserve approved YouTube embed", async () => {
    assert.equal(runImport([{
      ...validBlog,
      content: '<p>Video</p><iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"></iframe>',
    }]).status, 0);

    const [blog] = await readBlogs();

    assert.ok(blog.content.includes("<iframe"));
    assert.ok(blog.content.includes("sandbox="));
  });

  await test("Exclude private metadata", async () => {
    assert.equal(runImport([{
      ...validBlog,
      privateNote: "Internal information",
      adminUid: "private-id",
    }]).status, 0);

    const [blog] = await readBlogs();

    assert.ok(!("privateNote" in blog));
    assert.ok(!("adminUid" in blog));
  });

  await test("Create automatic backup", () => {
    const files = fs.readdirSync(path.dirname(output));

    assert.ok(files.some(file => file.endsWith(".bak")));
  });

} finally {
  fs.rmSync(root, {
    recursive: true,
    force: true,
    maxRetries: 5,
    retryDelay: 300,
  });
}

console.log(`\nPassed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log(`Total: ${passed + failed}`);

if (failed > 0) process.exitCode = 1;
