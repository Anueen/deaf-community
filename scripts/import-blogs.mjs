import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const input = path.resolve(
  process.argv[2] || "cms-imports/blogs-export.json"
);

const output = path.resolve(
  "src/data/cmsBlogs.js"
);

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function text(value, field, max, required = false) {
  assert(typeof value === "string", `${field}: Invalid text`);

  const result = value.trim();

  assert(result.length <= max, `${field}: Too long`);

  if (required) {
    assert(result.length > 0, `${field}: Required`);
  }

  return result;
}

function safeUrl(value) {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

function safeImage(value) {
  if (!value) return true;

  if (safeUrl(value)) return true;

  if (
    !/^\/images\/[a-zA-Z0-9/_\-.]+$/.test(value) ||
    value.includes("..")
  ) {
    return false;
  }

  const file = path.resolve("public", `.${value}`);

  return fs.existsSync(file) && fs.statSync(file).isFile();
}

function sanitizeContent(content) {
  return sanitizeHtml(content, {
    allowedTags: [
      "p", "h1", "h2", "h3", "h4",
      "strong", "b", "em", "i", "u", "s",
      "ul", "ol", "li", "blockquote",
      "a", "img", "br", "hr", "pre", "code",
      "iframe",
    ],

    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "loading"],
      iframe: [
        "src",
        "title",
        "width",
        "height",
        "allowfullscreen",
        "loading",
        "sandbox",
      ],
    },

    allowedSchemes: ["https"],
    allowProtocolRelative: false,

    allowedIframeHostnames: [
      "www.youtube-nocookie.com",
      "www.youtube.com",
    ],

    transformTags: {
      a: (tagName, attrs) => ({
        tagName,
        attribs: {
          href: safeUrl(attrs.href) ? attrs.href : "",
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),

      img: (tagName, attrs) => ({
        tagName,
        attribs: {
          src: attrs.src || "",
          alt: attrs.alt || "",
          loading: "lazy",
        },
      }),

      iframe: (tagName, attrs) => ({
        tagName,
        attribs: {
          src: attrs.src || "",
          title: attrs.title || "Embedded video",
          loading: "lazy",
          sandbox: "allow-scripts allow-same-origin allow-presentation",
          allowfullscreen: "",
        },
      }),
    },

    exclusiveFilter(frame) {
      if (frame.tag === "img") {
        return (
          !frame.attribs.src ||
          !safeImage(frame.attribs.src)
        );
      }

      if (frame.tag === "iframe") {
        try {
          const url = new URL(frame.attribs.src);

          return !(
            safeUrl(frame.attribs.src) &&
            [
              "www.youtube.com",
              "www.youtube-nocookie.com",
            ].includes(url.hostname) &&
            /^\/embed\/[a-zA-Z0-9_-]{11}$/.test(url.pathname)
          );
        } catch {
          return true;
        }
      }

      return false;
    },
  });
}

function validDate(value, field) {
  assert(
    typeof value === "string" &&
    Number.isFinite(Date.parse(value)),
    `${field}: Invalid date`
  );

  return new Date(value).toISOString();
}

function validateBlog(blog) {
  assert(
    blog && typeof blog === "object",
    "Invalid article"
  );

  assert(
    blog.status === "published",
    "Draft articles cannot be imported"
  );

  const slug = text(blog.slug, "Slug", 160, true);

  assert(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug),
    `Invalid slug: ${slug}`
  );

  const image = text(blog.image, "Image", 2048);
  const imageAlt = text(blog.imageAlt, "Image alt", 250);

  assert(safeImage(image), `Invalid image: ${slug}`);

  assert(
    typeof blog.showImage === "boolean",
    "Invalid showImage"
  );

  assert(
    typeof blog.featured === "boolean",
    "Invalid featured value"
  );

  if (image && blog.showImage) {
    assert(imageAlt.length > 0, "Image alt text required");
  }

  assert(
    Array.isArray(blog.tags) && blog.tags.length <= 10,
    "Invalid tags"
  );

  const tags = blog.tags.map((tag) =>
    text(tag, "Tag", 40, true)
  );

  assert(
    new Set(tags).size === tags.length,
    "Duplicate tags"
  );

  const rawContent = text(
    blog.content,
    "Content",
    100000,
    true
  );

  const content = sanitizeContent(rawContent);

  assert(
    sanitizeHtml(content, {
      allowedTags: [],
      allowedAttributes: {},
    }).trim().length > 0,
    `Article has no readable content: ${slug}`
  );

  const createdAt = validDate(
    blog.createdAt,
    "Created date"
  );

  const updatedAt = validDate(
    blog.updatedAt,
    "Updated date"
  );

  assert(
    Date.parse(updatedAt) >= Date.parse(createdAt),
    "Updated date cannot precede created date"
  );

  return {
    slug,
    title: text(blog.title, "Title", 150, true),
    excerpt: text(blog.excerpt, "Excerpt", 500, true),
    content,
    category: text(blog.category, "Category", 80, true),
    author: text(blog.author, "Author", 100, true),
    image,
    imageAlt,
    showImage: blog.showImage,
    country: text(blog.country, "Country", 100),
    signLanguage: text(
      blog.signLanguage,
      "Sign language",
      100
    ),
    tags,
    featured: blog.featured,
    seoTitle: text(blog.seoTitle, "SEO title", 70),
    seoDescription: text(
      blog.seoDescription,
      "SEO description",
      160
    ),
    createdAt,
    updatedAt,
    status: "published",
  };
}

try {
  assert(
    fs.existsSync(input),
    `Export file not found: ${input}`
  );

  const data = JSON.parse(
    fs.readFileSync(input, "utf8").replace(/^\uFEFF/, "")
  );

  assert(data.schemaVersion === 1, "Invalid schema version");

  validDate(data.exportedAt, "Export date");

  assert(Array.isArray(data.blogs), "Invalid blogs array");

  assert(
    data.count === data.blogs.length,
    "Article count mismatch"
  );

  assert(
    data.blogs.length > 0,
    "Empty import blocked to prevent content loss"
  );

  const blogs = data.blogs.map(validateBlog);

  const slugs = blogs.map((blog) => blog.slug);

  assert(
    new Set(slugs).size === slugs.length,
    "Duplicate blog slugs"
  );

  blogs.sort(
    (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
  );

  const source =
    "// Generated by scripts/import-blogs.mjs\n" +
    "// Do not edit manually.\n\n" +
    "export const cmsBlogs = " +
    JSON.stringify(blogs, null, 2) +
    ";\n";

  if (fs.existsSync(output)) {
    const timestamp = new Date()
      .toISOString()
      .replace(/[:.]/g, "-");

    fs.copyFileSync(
      output,
      `${output}.${timestamp}.bak`
    );
  }

  const temporary = `${output}.tmp`;

  fs.writeFileSync(temporary, source, "utf8");
  fs.renameSync(temporary, output);

  console.log("\nBlog import successful");
  console.log(`Imported: ${blogs.length}`);
  console.log(`Output: ${output}`);
  console.log("HTML sanitization: Completed");
  console.log("Existing static blogs: Preserved\n");

} catch (error) {
  console.error(`\nBlog import failed: ${error.message}`);
  process.exitCode = 1;
}
