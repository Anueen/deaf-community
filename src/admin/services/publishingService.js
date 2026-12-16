import { hasPermission } from "../config/permissions";

import {
  prepareBlogExport,
  downloadBlogExport,
} from "./blogExportService";

import {
  prepareEventsExport,
  downloadEventsExport,
} from "./eventExportService";

import {
  prepareLanguageExport,
  downloadLanguageExport,
} from "./languageExportService";

import {
  prepareTeamExport,
  downloadTeamExport,
} from "./teamExportService";

import {
  prepareCommunityExport,
  downloadCommunityExport,
} from "./communityExportService";

import {
  prepareSeoExport,
  downloadSeoExport,
} from "./seoExportService";

const exporters = {
  blogs: {
    prepare: prepareBlogExport,
    download: downloadBlogExport,
  },
  events: {
    prepare: prepareEventsExport,
    download: downloadEventsExport,
  },
  languages: {
    prepare: prepareLanguageExport,
    download: downloadLanguageExport,
  },
  team: {
    prepare: prepareTeamExport,
    download: downloadTeamExport,
  },
  community: {
    prepare: prepareCommunityExport,
    download: downloadCommunityExport,
  },
  seo: {
    prepare: prepareSeoExport,
    download: downloadSeoExport,
  },
};

export async function prepareModuleExport(admin, module) {
  if (
    !hasPermission(admin, "publishing") ||
    !hasPermission(admin, module)
  ) {
    throw new Error("Export permission denied.");
  }

  const exporter = Object.hasOwn(exporters, module)
    ? exporters[module]
    : null;

  if (!exporter) {
    throw new Error("Unknown export module.");
  }

  const data = await exporter.prepare();

  return {
    module,
    data,
    empty: data.count === 0,
  };
}

export function downloadModuleExport(admin, snapshot) {
  const { module, data } = snapshot;

  if (
    !hasPermission(admin, "publishing") ||
    !hasPermission(admin, module)
  ) {
    throw new Error("Export permission denied.");
  }

  if (!Object.hasOwn(exporters, module)) {
    throw new Error("Unknown export module.");
  }

  if (data.count === 0) {
    throw new Error(
      "Empty export blocked. Use the individual module to review content removal."
    );
  }

  exporters[module].download(data);
}

export async function prepareAllExports(admin) {
  if (!hasPermission(admin, "publishing")) {
    throw new Error("Publishing permission denied.");
  }

  const modules = Object.keys(exporters).filter(
    module => hasPermission(admin, module)
  );

  const results = [];

  for (const module of modules) {
    try {
      const snapshot = await prepareModuleExport(
        admin,
        module
      );

      results.push({
        module,
        status: snapshot.empty ? "empty" : "ready",
        snapshot,
        message: snapshot.empty
          ? "No approved content."
          : "Ready to download.",
      });

    } catch (error) {
      results.push({
        module,
        status: "failed",
        message: error.message || "Export failed.",
      });
    }
  }

  return results;
}
