import { useState } from "react";
import { FiGlobe, FiImage } from "react-icons/fi";

import {
  validateSeoImage,
} from "../../config/seoConfig";

function SharingImage({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex aspect-[1.91/1] flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400">
        <FiImage size={32} />
        <span className="text-sm">
          No sharing image available
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="aspect-[1.91/1] w-full object-cover"
    />
  );
}

export default function SEOPreview({ form }) {
  const title =
    form.title.trim() || "Your website title";

  const description =
    form.description.trim() ||
    "Your website description will appear here.";

  const name =
    form.name.trim() || "Website Name";

  const url =
    form.url.trim() || "https://your-domain.com";

  let domain = "your-domain.com";
  let image = "";

  try {
    domain = new URL(url).hostname;
  } catch {
    domain = "Invalid website URL";
  }

  try {
    image = validateSeoImage(form.image.trim());
  } catch {
    image = "";
  }

  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">

      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          SEO Preview
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Preview how your website may appear online.
        </p>
      </div>

      {/* Google Search Preview */}

      <div className="space-y-3">

        <h3 className="text-sm font-semibold text-slate-700">
          Google Search Preview
        </h3>

        <div className="space-y-3 rounded-xl border border-slate-200 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600">
              <FiGlobe size={20} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">
                {name}
              </p>

              <p className="truncate text-xs text-slate-500">
                {url}
              </p>
            </div>

          </div>

          <h4 className="line-clamp-2 break-words text-xl font-medium text-[#1a0dab]">
            {title}
          </h4>

          <p className="line-clamp-3 break-words text-sm leading-relaxed text-slate-600">
            {description}
          </p>

        </div>

      </div>

      {/* Social Sharing Preview */}

      <div className="space-y-3">

        <h3 className="text-sm font-semibold text-slate-700">
          Social Sharing Preview
        </h3>

        <div className="overflow-hidden rounded-xl border border-slate-200">

          <SharingImage
            key={image}
            src={image}
            alt={form.imageAlt}
          />

          <div className="space-y-2 bg-slate-50 p-4">

            <p className="truncate text-xs uppercase text-slate-500">
              {domain}
            </p>

            <h4 className="line-clamp-2 break-words font-semibold text-slate-900">
              {title}
            </h4>

            <p className="line-clamp-2 break-words text-sm text-slate-600">
              {description}
            </p>

          </div>

        </div>

      </div>

      {/* Indexing Status */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

        <span className="text-sm text-slate-600">
          Configured indexing status
        </span>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            form.indexingEnabled
              ? "bg-green-100 text-green-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {form.indexingEnabled
            ? "Indexing enabled"
            : "Indexing disabled"}
        </span>

      </div>

      <p className="text-xs leading-relaxed text-slate-500">
        These previews are approximate. Search engines
        and social platforms may display different
        titles, descriptions or images.
      </p>

    </section>
  );
}
