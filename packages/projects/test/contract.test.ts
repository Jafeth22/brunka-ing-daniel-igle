import { test } from "node:test";
import assert from "node:assert/strict";
import { featuredProjects, findProject, listProjects } from "../src/index.ts";

test("cada proyecto tiene textos en ambos idiomas y portada", () => {
  for (const p of listProjects()) {
    assert.ok(p.summary.es && p.summary.en && p.cover, p.slug);
  }
});
test("filtra por zona y encuentra por slug", () => {
  assert.ok(listProjects({ zone: "pavones" }).every((p) => p.zone === "pavones"));
  assert.equal(findProject("la-joya")?.name, "La Joya");
  assert.ok(featuredProjects().every(Boolean));
});
