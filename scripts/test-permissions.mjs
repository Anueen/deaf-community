import assert from "node:assert/strict";

import {
  ROLES,
  PERMISSIONS,
  hasPermission,
  isValidRole,
  isOwner,
} from "../src/admin/config/permissions.js";

const expected = {
  owner: Object.values(PERMISSIONS),

  admin: [
    "publishing",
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

let passed = 0;

for (const role of Object.values(ROLES)) {
  const account = {
    role,
    active: true,
  };

  for (const permission of Object.values(PERMISSIONS)) {
    assert.equal(
      hasPermission(account, permission),
      expected[role].includes(permission),
      `${role}: ${permission}`
    );

    passed++;

    assert.equal(
      hasPermission(
        { role, active: false },
        permission
      ),
      false
    );

    passed++;
  }

  console.log("PASS:", role);
}

assert.equal(hasPermission(null, "dashboard"), false);
assert.equal(hasPermission({}, "dashboard"), false);
assert.equal(hasPermission({ role: "unknown", active: true }, "dashboard"), false);
assert.equal(hasPermission({ role: "owner", active: true }, "unknown"), false);
assert.equal(isValidRole("editor"), true);
assert.equal(isValidRole("guest"), false);
assert.equal(isOwner({ role: "owner", active: true }), true);
assert.equal(isOwner({ role: "admin", active: true }), false);
assert.equal(isOwner({ role: "owner", active: false }), false);

passed += 9;

console.log("\n============================");
console.log("RBAC PERMISSION TEST RESULTS");
console.log("============================");
console.log("Passed:", passed);
console.log("Failed: 0");
