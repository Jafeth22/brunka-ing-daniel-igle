import { test } from "node:test";
import assert from "node:assert/strict";
import { createLeadService, type Lead } from "../src/index.ts";

const memory = () => { let d: Lead[] = []; return { all: () => d, save: (l: Lead[]) => { d = l; } }; };
const good = { name: "Ana", email: "ana@example.com", phone: "88888888", country: "CR", location: "Pavones", budget: "", message: "", source: "test" };

test("rechaza datos incompletos", () => {
  const r = createLeadService(memory()).submit({ ...good, email: "x", location: "" });
  assert.deepEqual(r.ok === false && r.fields, ["email", "location"]);
});
test("guarda y avanza de etapa", () => {
  const s = createLeadService(memory());
  const r = s.submit(good);
  assert.ok(r.ok);
  s.advance(s.list()[0]!.id);
  assert.equal(s.list()[0]!.stage, "contactado");
});
