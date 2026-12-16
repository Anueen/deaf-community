export const ROLES = {
  OWNER: "owner",
  ADMIN: "admin",
  EDITOR: "editor",
};

export const PERMISSIONS = {
  DASHBOARD: "dashboard",
  BLOGS: "blogs",
  EVENTS: "events",
  LANGUAGES: "languages",
  TEAM: "team",
  COMMUNITY: "community",
  MEDIA: "media",
  SEO: "seo",
  PUBLISHING: "publishing", SETTINGS: "settings",
  USERS: "users",
};

const rolePermissions = {
  owner: Object.values(PERMISSIONS),

  admin: ["publishing", 
    "dashboard",
    "blogs",
    "events",
    "languages",
    "team",
    "community",
    "media",
    "seo",
    "settings",
  ],

  editor: [
    "dashboard",
    "blogs",
    "events",
    "languages",
    "media",
    "settings",
  ],
};

export function isValidRole(role) {
  return Object.values(ROLES).includes(role);
}

export function hasPermission(admin, permission) {
  if (!admin || admin.active !== true) {
    return false;
  }

  return (
    rolePermissions[admin.role]?.includes(permission)
    ?? false
  );
}

export function isOwner(admin) {
  return (
    admin?.active === true &&
    admin?.role === ROLES.OWNER
  );
}

export function getRoleLabel(role) {
  const labels = {
    owner: "Owner",
    admin: "Administrator",
    editor: "Editor",
  };

  return labels[role] || "Unknown";
}
