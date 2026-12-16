import {
  collection,
  query,
  where,
  getCountFromServer,
  doc,
  getDocFromServer,
} from "firebase/firestore";

import { db } from "../config/firebase";
import { hasPermission } from "../config/permissions";
import { mediaManifest } from "../../data/mediaManifest";

async function countDocuments(name, status) {
  const reference = collection(db, name);

  const source = status
    ? query(reference, where("status", "==", status))
    : reference;

  const snapshot = await getCountFromServer(source);

  return snapshot.data().count;
}

async function getContentStats(name, statuses) {
  const [total, ...counts] = await Promise.all([
    countDocuments(name),
    ...statuses.map((status) =>
      countDocuments(name, status)
    ),
  ]);

  return {
    total,
    ...Object.fromEntries(
      statuses.map((status, index) => [
        status,
        counts[index],
      ])
    ),
  };
}

async function countCommunityLinks() {
  const snapshot = await getDocFromServer(
    doc(db, "settings", "communityLinks")
  );

  if (!snapshot.exists()) return 0;

  const data = snapshot.data();

  return [
    "discord",
    "telegram",
    "whatsapp",
    "instagram",
    "youtube",
    "facebook",
  ].filter(
    (platform) =>
      data[platform]?.enabled === true &&
      Boolean(data[platform]?.url)
  ).length;
}

const sources = [
  {
    key: "blogs",
    collection: "blogs",
    statuses: ["published", "draft"],
  },
  {
    key: "events",
    collection: "events",
    statuses: ["published", "draft", "cancelled"],
  },
  {
    key: "languages",
    collection: "languages",
    statuses: ["published", "draft"],
  },
  {
    key: "team",
    collection: "teamMembers",
    statuses: ["published", "draft"],
  },
];

export async function getDashboardStats(admin) {
  if (!hasPermission(admin, "dashboard")) {
    throw new Error("Dashboard access denied.");
  }

  const stats = {
    breakdown: {},
  };

  const allowedSources = sources.filter(
    (source) => hasPermission(admin, source.key)
  );

  const tasks = allowedSources.map(async (source) => {
    const result = await getContentStats(
      source.collection,
      source.statuses
    );

    stats[source.key] = result.total;
    stats.breakdown[source.key] = result;
  });

  if (hasPermission(admin, "community")) {
    tasks.push(
      countCommunityLinks().then((count) => {
        stats.community = count;
      })
    );
  }

  if (hasPermission(admin, "media")) {
    stats.media = mediaManifest.images.length;
  }

  await Promise.all(tasks);

  return {
    ...stats,
    updatedAt: new Date().toISOString(),
  };
}
