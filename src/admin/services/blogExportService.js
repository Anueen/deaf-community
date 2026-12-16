import { getBlogs } from "./blogService";

function preparePublicBlog(blog) {
  if (blog.status !== "published") {
    throw new Error("Only published blogs can be exported.");
  }

  if (
    !blog.title?.trim() ||
    !blog.slug?.trim() ||
    !blog.excerpt?.trim() ||
    !blog.content?.trim()
  ) {
    throw new Error(
      `Incomplete published article: ${blog.title || blog.slug}`
    );
  }

  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(blog.slug)
  ) {
    throw new Error(`Invalid blog slug: ${blog.slug}`);
  }

  return {
    title: blog.title,
    slug: blog.slug,
    excerpt: blog.excerpt,
    content: blog.content,
    category: blog.category || "",
    author: blog.author || "",
    image: blog.image || "",
    imageAlt: blog.imageAlt || "",
    showImage: blog.showImage !== false,
    country: blog.country || "",
    signLanguage: blog.signLanguage || "",
    tags: Array.isArray(blog.tags) ? blog.tags : [],
    featured: blog.featured === true,
    seoTitle: blog.seoTitle || "",
    seoDescription: blog.seoDescription || "",
    createdAt: blog.createdAt?.toDate?.().toISOString() || null,
    updatedAt: blog.updatedAt?.toDate?.().toISOString() || null,
    status: "published",
  };
}

export async function prepareBlogExport() {
  const blogs = await getBlogs();

  const publishedBlogs = blogs
    .filter((blog) => blog.status === "published")
    .map(preparePublicBlog);

  const slugs = new Set();

  for (const blog of publishedBlogs) {
    if (slugs.has(blog.slug)) {
      throw new Error(`Duplicate blog slug: ${blog.slug}`);
    }

    slugs.add(blog.slug);
  }

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    count: publishedBlogs.length,
    blogs: publishedBlogs,
  };
}

export function downloadBlogExport(data) {
  if (
    data?.schemaVersion !== 1 ||
    !Array.isArray(data.blogs) ||
    data.count !== data.blogs.length
  ) {
    throw new Error("Invalid blog export data.");
  }

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "blogs-export.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
