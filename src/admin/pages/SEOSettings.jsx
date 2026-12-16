import SEOExport from "../components/seo/SEOExport";
import MediaPickerButton from "../components/media/MediaPickerButton";
import SEOPreview from "../components/seo/SEOPreview";
import { useEffect, useState } from "react";
import {
  getSeoSettings,
  saveSeoSettings,
} from "../services/seoService";

import {
  defaultSeoSettings,
  seoLocales,
} from "../config/seoConfig";

export default function SEOSettings() {
  const [form, setForm] = useState({
    ...defaultSeoSettings,
  });

  const [original, setOriginal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const dirty =
    JSON.stringify(form) !== JSON.stringify(original);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const settings = await getSeoSettings();

      setForm(settings);
      setOriginal(settings);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function change(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  }

  async function handleSave(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const settings = await saveSeoSettings(form);

      setForm(settings);
      setOriginal(settings);

      setSuccess("SEO settings saved successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    if (!original) return;

    setForm({ ...original });
    setError("");
    setSuccess("");
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

  if (loading) {
    return (
      <div className="p-6 text-slate-500">
        Loading SEO settings...
      </div>
    );
  }

  if (!original) {
    return (
      <div className="p-6 space-y-4">
        <p className="text-red-600">{error}</p>

        <button
          onClick={loadSettings}
          className="rounded-xl bg-violet-600 px-5 py-3 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          SEO Settings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage search engine visibility and website metadata.
        </p>
      </div>

      {error && (
        <div role="alert" className="rounded-xl bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div role="status" className="rounded-xl bg-green-50 p-4 text-green-700">
          {success}
        </div>
      )}

      <SEOPreview form={form} />

      <SEOExport disabled={dirty || saving} />

      <form onSubmit={handleSave} className="space-y-6">

        <fieldset disabled={saving} className="space-y-6">

          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">

            <h2 className="text-lg font-semibold">
              General SEO
            </h2>

            <div>
              <label htmlFor="seo-name" className="mb-2 block text-sm font-medium">
                Website Name
              </label>

              <input
                id="seo-name"
                className={inputClass}
                value={form.name}
                maxLength={80}
                required
                onChange={(e) => change("name", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="seo-title" className="mb-2 block text-sm font-medium">
                Default SEO Title
              </label>

              <input
                id="seo-title"
                className={inputClass}
                value={form.title}
                maxLength={70}
                required
                onChange={(e) => change("title", e.target.value)}
              />

              <p className="mt-1 text-right text-xs text-slate-500">
                {form.title.length}/70
              </p>
            </div>

            <div>
              <label htmlFor="seo-description" className="mb-2 block text-sm font-medium">
                Meta Description
              </label>

              <textarea
                id="seo-description"
                className={inputClass}
                rows={4}
                maxLength={160}
                required
                value={form.description}
                onChange={(e) => change("description", e.target.value)}
              />

              <p className="mt-1 text-right text-xs text-slate-500">
                {form.description.length}/160
              </p>
            </div>

            <div>
              <label htmlFor="seo-url" className="mb-2 block text-sm font-medium">
                Production Website URL
              </label>

              <input
                id="seo-url"
                type="url"
                className={inputClass}
                placeholder="https://example.com"
                value={form.url}
                maxLength={2048}
                onChange={(e) => change("url", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="seo-locale" className="mb-2 block text-sm font-medium">
                Website Locale
              </label>

              <select
                id="seo-locale"
                className={inputClass}
                value={form.locale}
                onChange={(e) => change("locale", e.target.value)}
              >
                {seoLocales.map((locale) => (
                  <option key={locale.value} value={locale.value}>
                    {locale.label}
                  </option>
                ))}
              </select>
            </div>

          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">

            <h2 className="text-lg font-semibold">
              Social Sharing
            </h2>

            <div>
              <label htmlFor="seo-image" className="mb-2 block text-sm font-medium">
                Default Sharing Image
              </label>

              <input
                id="seo-image"
                className={inputClass}
                placeholder="/images/hero-community.webp"
                value={form.image}
                maxLength={2048}
                onChange={(e) => {
                  change("image", e.target.value);
                  change("imageAlt", "");
                }}
              />
              <div className="mt-3 flex flex-wrap items-center gap-3">

                <MediaPickerButton
                  value={form.image}
                  category="general"
                  onChange={(url) => {
                    change("image", url);
                    change("imageAlt", "");
                  }}
                />

                {form.image && (
                  <button
                    type="button"
                    onClick={() => {
                      change("image", "");
                      change("imageAlt", "");
                    }}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Remove Image
                  </button>
                )}

              </div>

              <p className="mt-2 text-xs text-slate-500">
                Recommended sharing image size: 1200 x 630 pixels.
              </p>

            </div>

            <div>
              <label htmlFor="seo-image-alt" className="mb-2 block text-sm font-medium">
                Image Alternative Text
              </label>

              <input
                id="seo-image-alt"
                className={inputClass}
                value={form.imageAlt}
                maxLength={250}
                onChange={(e) => change("imageAlt", e.target.value)}
              />
            </div>

          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">

            <h2 className="mb-5 text-lg font-semibold">
              Search Engine Visibility
            </h2>

            <label className="flex cursor-pointer items-center justify-between gap-4">

              <div>
                <p className="font-medium">
                  Enable Search Engine Indexing
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Allow search engines to index the website
                  after publishing the SEO configuration.
                </p>
              </div>

              <input
                type="checkbox"
                className="h-5 w-5 shrink-0 accent-violet-600"
                checked={form.indexingEnabled}
                onChange={(e) =>
                  change("indexingEnabled", e.target.checked)
                }
              />

            </label>

            <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              Saving settings does not immediately update
              the public website. Export and deployment
              are required.
            </div>

          </section>

        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-4">

          <p className="text-sm text-slate-500">
            {dirty ? "Unsaved changes" : "All changes saved"}
          </p>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={handleReset}
              disabled={!dirty || saving}
              className="rounded-xl border border-slate-200 px-5 py-3 disabled:opacity-50"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={!dirty || saving}
              className="rounded-xl bg-violet-600 px-6 py-3 font-medium text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>

          </div>

        </div>

      </form>

    </div>
  );
}
