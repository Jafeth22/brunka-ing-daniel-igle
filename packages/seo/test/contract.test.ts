import { test } from "node:test";
import assert from "node:assert/strict";
import { organizationLd, safeJson } from "../src/index.ts";

test("el negocio lleva teléfono, oficinas y redes", () => {
  const ld = organizationLd({ name: "B", alternateNames: [], url: "https://x.test", phone: "+506", email: "a@x.test", socials: [{ url: "https://s.test" }], offices: [{ city: "c", region: "r", street: "s" }] }, "i", []);
  assert.equal(ld.address.length, 1);
  assert.deepEqual(ld.sameAs, ["https://s.test"]);
});
test("el JSON-LD no puede cerrar la etiqueta script", () => {
  assert.ok(!safeJson({ a: "</script>" }).includes("</script>"));
});
