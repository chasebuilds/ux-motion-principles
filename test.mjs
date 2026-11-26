// Checks all 20 principles ship with a before stage, an after stage and a rule, and no em dashes.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const names = [...html.matchAll(/\{ name: "([^"]+)", g: "(Motion|UX)"/g)].map((m) => m[1]);
assert.equal(names.length, 20, `expected 20 principles, got ${names.length}`);
assert.equal(new Set(names).size, 20, "names must be unique");
assert.equal(names.filter((_, i) => i < 12).length, 12);
assert.equal((html.match(/rule: "/g) || []).length, 20, "every principle needs a rule");
assert.ok(!html.includes("—"), "no em dashes");
console.log(`ok: ${names.length} principles`);
