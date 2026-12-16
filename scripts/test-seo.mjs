import assert from "node:assert/strict";

import {
  validateSiteUrl,
  validateSeoImage,
  seoLocales,
  seoLimits,
} from "../src/admin/config/seoConfig.js";

let passed = 0;
let failed = 0;

function test(name, callback) {
  try {
    callback();
    passed++;
    console.log("PASS:", name);
  } catch (error) {
    failed++;
    console.error("FAIL:", name);
    console.error(error.message);
  }
}

// Website URL validation

test("Empty website URL allowed", () => {
  assert.equal(validateSiteUrl(""), "");
});

test("Valid HTTPS website URL", () => {
  assert.equal(
    validateSiteUrl("https://example.com"),
    "https://example.com"
  );
});

test("Trailing slash normalized", () => {
  assert.equal(
    validateSiteUrl("https://example.com/"),
    "https://example.com"
  );
});

test("HTTP website rejected", () => {
  assert.throws(() =>
    validateSiteUrl("http://example.com")
  );
});

test("Invalid website rejected", () => {
  assert.throws(() =>
    validateSiteUrl("invalid-url")
  );
});

test("Website path rejected", () => {
  assert.throws(() =>
    validateSiteUrl("https://example.com/about")
  );
});

test("Query parameters rejected", () => {
  assert.throws(() =>
    validateSiteUrl("https://example.com?test=1")
  );
});

test("URL fragment rejected", () => {
  assert.throws(() =>
    validateSiteUrl("https://example.com/#test")
  );
});

test("Custom port rejected", () => {
  assert.throws(() =>
    validateSiteUrl("https://example.com:8080")
  );
});

test("URL credentials rejected", () => {
  assert.throws(() =>
    validateSiteUrl("https://user:pass@example.com")
  );
});

test("JavaScript website URL rejected", () => {
  assert.throws(() =>
    validateSiteUrl("javascript:alert(1)")
  );
});

// Sharing image validation

test("Empty image allowed", () => {
  assert.equal(validateSeoImage(""), "");
});

test("Local image allowed", () => {
  assert.equal(
    validateSeoImage("/images/hero-community.webp"),
    "/images/hero-community.webp"
  );
});

test("HTTPS image allowed", () => {
  assert.equal(
    validateSeoImage("https://example.com/image.webp"),
    "https://example.com/image.webp"
  );
});

test("HTTP image rejected", () => {
  assert.throws(() =>
    validateSeoImage("http://example.com/image.webp")
  );
});

test("Directory traversal rejected", () => {
  assert.throws(() =>
    validateSeoImage("/images/../private.webp")
  );
});

test("JavaScript image rejected", () => {
  assert.throws(() =>
    validateSeoImage("javascript:alert(1)")
  );
});

test("Image credentials rejected", () => {
  assert.throws(() =>
    validateSeoImage("https://user:pass@example.com/image.webp")
  );
});

test("Invalid local directory rejected", () => {
  assert.throws(() =>
    validateSeoImage("/private/image.webp")
  );
});

test("Data URL rejected", () => {
  assert.throws(() =>
    validateSeoImage("data:image/png;base64,test")
  );
});

// Configuration validation

test("Supported locales available", () => {
  assert.deepEqual(
    seoLocales.map((locale) => locale.value),
    ["en_US", "en_GB", "en_IN", "en_AU"]
  );
});

test("Website name limit correct", () => {
  assert.equal(seoLimits.name, 80);
});

test("SEO title limit correct", () => {
  assert.equal(seoLimits.title, 70);
});

test("Description limit correct", () => {
  assert.equal(seoLimits.description, 160);
});

test("Image alternative text limit correct", () => {
  assert.equal(seoLimits.imageAlt, 250);
});

console.log("\n================================");
console.log("SEO VALIDATION TEST RESULTS");
console.log("================================");
console.log("Passed:", passed);
console.log("Failed:", failed);
console.log("Total:", passed + failed);

if (failed > 0) {
  process.exitCode = 1;
}
