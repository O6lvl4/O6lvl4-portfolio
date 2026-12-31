import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import { familyOf } from "../scripts/families.mjs";
import { TEXT } from "../scripts/text.mjs";
import { OWNERS } from "../scripts/owners.mjs";
import { shown } from "../scripts/shown.mjs";

test("Arlk is a language; its and nn's editorial copy retains all three languages", () => {
  assert.equal(familyOf({ full: "O6lvl4/arlk", owner: "O6lvl4", name: "arlk" }).id, "almide");
  const summaries = JSON.parse(readFileSync("data/summaries.json", "utf8"));
  assert(OWNERS.includes("wyve-lang"));
  for (const lang of ["ja", "en", "zh"]) assert(TEXT[lang].orgs["wyve-lang"]);
  for (const name of ["wyve", "homebrew-tap", "objc-spec", "wls", "wjq", "llvm-irlink"]) {
    assert.equal(familyOf({ full: `wyve-lang/${name}`, owner: "wyve-lang", name }).id, "almide");
  }
  const limits = { ja: [42, 26], en: [90, 54], zh: [30, 18] };
  for (const id of ["O6lvl4/arlk", "almide-graphics/nn", "wyve-lang/wyve", "wyve-lang/homebrew-tap", "wyve-lang/objc-spec", "wyve-lang/wls", "wyve-lang/wjq", "wyve-lang/llvm-irlink", "nautrahq/nautra"]) {
    for (const [lang, [lead, point]] of Object.entries(limits)) {
      const copy = summaries[id][lang];
      assert(copy.what.length <= lead);
      assert.equal(copy.points.length, 3);
      assert(copy.points.every((text) => text.length <= point));
      if (id.endsWith("/nn")) assert.match(JSON.stringify(copy), /Qwen/);
    }
  }
});

test("of nautrahq only nautra is shown, among the tools for agents", () => {
  assert(OWNERS.includes("nautrahq"));
  for (const lang of ["ja", "en", "zh"]) assert(TEXT[lang].orgs.nautrahq);
  assert(shown("nautrahq/nautra"));
  assert(!shown("nautrahq/nautra-go"));
  assert(!shown("nautrahq/.github"));
  assert(shown("wyve-lang/wyve"));
  assert.equal(familyOf({ full: "nautrahq/nautra", owner: "nautrahq", name: "nautra" }).id, "agent-tools");
});

test("all languages prefer published releases, label fallback tags honestly, and omit absent versions", () => {
  const root = mkdtempSync(join(tmpdir(), "portfolio-content-test-"));
  mkdirSync(join(root, "data"));
  const project = (name, version) => ({ full: `O6lvl4/${name}`, owner: "O6lvl4", name, url: `https://github.com/O6lvl4/${name}`, language: "Almide", languages: ["Almide"], topics: [], commits: 1, years: { 2026: 1 }, first: "2026-01-01", last: "2026-01-01", score: 1, ...version });
  const projects = [
    project("arlk", { tag: "v0.60.0-rc3", release: { tag: "v0.66.0" } }),
    project("tagged", { tag: "v0.67.0-rc1" }),
    project("unversioned", {}),
    { ...project("wyve", {}), full: "wyve-lang/wyve", owner: "wyve-lang", url: "https://github.com/wyve-lang/wyve", language: "Wyve" },
  ];
  writeFileSync(join(root, "data/projects.json"), JSON.stringify(projects));
  try {
    for (const lang of ["ja", "en", "zh"]) {
      const result = JSON.parse(execFileSync(process.execPath, [resolve("scripts/content.mjs"), lang], { cwd: root, encoding: "utf8" }));
      const works = new Map(result.series.flatMap((s) => s.works.map((w) => [w.id, w])));
      const labels = TEXT[lang].stats;
      assert.deepEqual(result.landing.orgs.find((o) => o.name === "wyve-lang"), { name: "wyve-lang", count: 1 });
      assert.equal(result.landing.orgCommits.find((o) => o.name === "wyve-lang").of, 1);
      assert(works.has("wyve-lang/wyve"));
      assert(works.get("O6lvl4/arlk").stats.some((s) => s.label === labels.release && s.value === "v0.66.0"));
      assert(!JSON.stringify(works.get("O6lvl4/arlk")).includes("v0.60.0-rc3"));
      assert(works.get("O6lvl4/tagged").stats.some((s) => s.label === labels.tag && s.value === "v0.67.0-rc1"));
      assert(!works.get("O6lvl4/unversioned").stats.some((s) => [labels.tag, labels.release].includes(s.label)));
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
