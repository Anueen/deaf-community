import fs from "node:fs";
import path from "node:path";

import { siteConfig } from "../src/data/siteConfig.js";
import { publicRoutes } from "./public-routes.mjs";

const output = path.resolve("dist");

fs.mkdirSync(output, { recursive: true });

const robotsPath = path.join(output, "robots.txt");
const sitemapPath = path.join(output, "sitemap.xml");

const baseUrl = siteConfig.url?.replace(/\/+$/, "") || "";

const indexingEnabled =
  siteConfig.indexingEnabled === true;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

if (baseUrl) {
  const url = new URL(baseUrl);

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.port ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error("Invalid production website URL.");
  }
}

if (indexingEnabled && !baseUrl) {
  throw new Error(
    "Production website URL required for indexing."
  );
}

if (!indexingEnabled) {
  const robots = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "",
  ].join("\n");

  fs.writeFileSync(robotsPath, robots, "utf8");

  if (fs.existsSync(sitemapPath)) {
    fs.unlinkSync(sitemapPath);
  }

  console.log("SEO: Indexing disabled.");
  console.log("SEO: Public pages use noindex metadata.");
  console.log("SEO: Sitemap disabled.");

} else {
  const routes = [...new Set(publicRoutes)].filter(
    (route) =>
      route.startsWith("/") &&
      !route.startsWith("//") &&
      !route.startsWith("/admin")
  );

  const entries = routes.map((route) => {
    const canonicalRoute = route === "/"
      ? "/"
      : `${route.replace(/\/+$/, "")}/`;

    const url = `${baseUrl}${canonicalRoute}`;

    return [
      "  <url>",
      `    <loc>${escapeXml(url)}</loc>`,
      "  </url>",
    ].join("\n");
  });

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");

  const robots = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    `Sitemap: ${baseUrl}/sitemap.xml`,
    "",
  ].join("\n");

  fs.writeFileSync(sitemapPath, sitemap, "utf8");
  fs.writeFileSync(robotsPath, robots, "utf8");

  console.log("SEO: Indexing enabled.");
  console.log("SEO: Sitemap generated.");
  console.log("SEO: Public routes:", routes.length);
}
