import assert from "node:assert/strict";

import {
  emptyUser,
  validateNewUser,
} from "../src/admin/config/userConfig.js";

const valid = {
  name: "Test Editor",
  email: "editor@example.com",
  password: "Example@Test123",
  confirmPassword: "Example@Test123",
  role: "editor",
  active: true,
};

const tests = [
  ["Valid Editor", () =>
    assert.deepEqual(validateNewUser(valid), {})],

  ["Valid Admin", () =>
    assert.deepEqual(
      validateNewUser({ ...valid, role: "admin" }),
      {}
    )],

  ["Empty form rejected", () =>
    assert.ok(validateNewUser(emptyUser).name)],

  ["Invalid email rejected", () =>
    assert.ok(validateNewUser({
      ...valid, email: "invalid"
    }).email)],

  ["Weak password rejected", () =>
    assert.ok(validateNewUser({
      ...valid, password: "123"
    }).password)],

  ["Password mismatch rejected", () =>
    assert.ok(validateNewUser({
      ...valid, confirmPassword: "different"
    }).confirmPassword)],

  ["Owner creation rejected", () =>
    assert.ok(validateNewUser({
      ...valid, role: "owner"
    }).role)],

  ["Unknown role rejected", () =>
    assert.ok(validateNewUser({
      ...valid, role: "guest"
    }).role)],

  ["Invalid status rejected", () =>
    assert.ok(validateNewUser({
      ...valid, active: "true"
    }).active)],

  ["Disabled account accepted", () =>
    assert.deepEqual(
      validateNewUser({ ...valid, active: false }),
      {}
    )],
];

for (const [name, run] of tests) {
  run();
  console.log("PASS:", name);
}

console.log("\nPassed:", tests.length);
console.log("Failed: 0");
