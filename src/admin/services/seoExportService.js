import { getSeoSettings } from "./seoService";

export async function prepareSeoExport() {
  const settings = await getSeoSettings();

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    settings: {
      name: settings.name,
      title: settings.title,
      description: settings.description,
      url: settings.url,
      image: settings.image,
      imageAlt: settings.imageAlt,
      locale: settings.locale,
      indexingEnabled: settings.indexingEnabled,
    },
  };
}

export function downloadSeoExport(data) {
  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "seo-export.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
