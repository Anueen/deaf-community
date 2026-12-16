import {
  collection,
  query,
  orderBy,
  limit,
  getDocsFromServer,
} from "firebase/firestore";

import { db } from "../config/firebase";
import { hasPermission } from "../config/permissions";

const sources = [
  {
    collection: "blogs",
    permission: "blogs",
    type: "blog",
    label: "Blog Post",
    path: "/blogs",
  },
  {
    collection: "events",
    permission: "events",
    type: "event",
    label: "Event",
    path: "/events",
  },
  {
    collection: "languages",
    permission: "languages",
    type: "language",
    label: "Sign Language",
    path: "/languages",
  },
  {
    collection: "teamMembers",
    permission: "team",
    type: "team",
    label: "Team Member",
    path: "/team",
  },
];

async function getRecentContent(source) {
  const reference = query(
    collection(db, source.collection),
    orderBy("updatedAt", "desc"),
    limit(8)
  );

  const snapshot = await getDocsFromServer(reference);

  return snapshot.docs.map((document) => {
    const data = document.data();

    return {
      id: `${source.type}-${document.id}`,
      title: data.title || data.name || "Untitled",
      type: source.type,
      label: source.label,
      path: source.path,
      status: data.status || "unknown",
      updatedAt: data.updatedAt?.toMillis?.() || 0,
    };
  });
}

export async function getRecentActivity(admin) {
  if (!hasPermission(admin, "dashboard")) {
    throw new Error("Activity access denied.");
  }

  const allowedSources = sources.filter(
    (source) =>
      hasPermission(admin, source.permission)
  );

  const results = await Promise.all(
    allowedSources.map(getRecentContent)
  );

  return results
    .flat()
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 8);
}
