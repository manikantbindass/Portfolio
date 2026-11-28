import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { isProjectPinned, orderProjects } from "../lib/project-order.ts";
const projects = JSON.parse(
  fs.readFileSync(new URL("../lib/projects.json", import.meta.url), "utf8"),
);

test("pinned projects keep the owner's order without changing the source data", () => {
  const originalOrder = projects.map(p => p.slug);
  const ordered = orderProjects(projects);
  assert.deepEqual(ordered.slice(0, 3).map(p => p.slug), ["dsa", "chainpass", "enterprise-rag"]);
  assert.deepEqual(projects.map(p => p.slug), originalOrder);
  assert.equal(ordered.length, projects.length);
  assert.equal(new Set(ordered.map(p => p.slug)).size, projects.length);
  assert.deepEqual(ordered.filter(p => isProjectPinned(p.slug)).map(p => p.slug), ["dsa", "chainpass", "enterprise-rag"]);
});

test("new projects, project updates, and filtered inputs cannot reorder the pins", () => {
  const changed = projects.map(p => ({ ...p, updatedAt: p.slug === "enterprise-rag" || p.slug === "neuromap" ? "2099-02-01" : p.updatedAt }));
  changed.unshift({ slug: "new-project", updatedAt: "2099-03-01" });
  const ordered = orderProjects(changed.reverse());
  assert.deepEqual(ordered.slice(0, 5).map(p => p.slug), ["dsa", "chainpass", "enterprise-rag", "new-project", "neuromap"]);
  const filtered = ordered.filter(p => p.slug !== "dsa");
  assert.deepEqual(filtered.slice(0, 2).map(p => p.slug), ["chainpass", "enterprise-rag"]);
  assert.deepEqual(orderProjects(changed.filter(p => p.slug !== "dsa")).slice(0, 2).map(p => p.slug), ["chainpass", "enterprise-rag"]);
});
test("every project has substantive case-study sections with pinned source references", () => {
  assert.equal(projects.length, 21);
  for (const p of projects) {
    const s = p.caseStudy;
    const sources = new Set(p.evidence.map((e) => e.path));
    assert(s.architectureSummary.length > 120, p.slug + " architecture");
    assert(
      s.features.length >= 3 &&
        s.technologies.length >= 3 &&
        s.decisions.length >= 2 &&
        s.outcomes.length >= 2,
      p.slug + " missing section",
    );
    assert(
      s.workflow.length >= 3 && s.setup.length > 70,
      p.slug + " workflow/setup",
    );
    for (const entry of [...s.features, ...s.decisions, ...s.outcomes]) {
      assert(
        (entry.description + (entry.tradeoff ?? "")).length > 70,
        p.slug + " thin detail",
      );
      assert(sources.has(entry.source), p.slug + " unpinned detail source");
    }
    for (const tech of s.technologies) {
      assert(tech.description.length > 30, p.slug + " technology role");
      if (tech.source) assert(sources.has(tech.source));
      assert(!/Referenced in the inspected/.test(tech.description));
    }
    for (const source of p.evidence)
      assert(
        source.url.includes("/blob/" + p.sourceCommit + "/"),
        p.slug + " stale commit reference",
      );
  }
});

test("NeuroMap release links and captures preserve its local research scope", () => {
  const p = projects.find(p => p.slug === "neuromap");
  assert(p);
  assert.equal(p.live, null);
  assert.equal(p.release.version, "0.1.1");
  assert.equal(p.release.url, "https://github.com/manikantbindass/NeuroMap.AI/releases/tag/v0.1.1");
  assert.equal(p.screenshots.length, 5);
  for (const capture of p.screenshots) {
    assert(fs.existsSync(new URL("../public" + capture.src, import.meta.url)));
    assert(capture.source.includes("/blob/" + p.sourceCommit + "/"));
  }
  assert(p.resources.some(r => r.url.endsWith(".apk")));
  assert(p.resources.some(r => r.url.endsWith(".exe")));
  assert(!p.resources.some(r => r.url.endsWith(".ipa")));
  assert(p.challenges.some(text => text.includes("synthetic tabular")));
  assert(p.challenges.some(text => text.includes("No hosted public deployment")));
});

test("MathLens exposes its live alpha and real releases without mislabeling artwork as captures", () => {
  const p = projects.find(p => p.slug === "mathlens");
  assert(p);
  assert.equal(p.live, "https://mathlens-wine.vercel.app");
  assert.equal(p.release.version, "0.2.0-alpha.1");
  assert.equal(p.visualKind, "illustration");
  assert.equal(p.screenshots.length, 2);
  for (const art of p.screenshots) {
    assert(fs.existsSync(new URL("../public" + art.src, import.meta.url)));
    assert(art.source.includes("/blob/" + p.sourceCommit + "/"));
  }
  for (const extension of [".exe", ".AppImage", ".apk", ".pdf", ".pptx"])
    assert(p.resources.some(r => r.url.endsWith(extension)), extension);
  assert(!p.resources.some(r => r.url.endsWith(".ipa")));
  assert(p.challenges.some(t => t.includes("debug signing")));
  assert(p.challenges.some(t => t.includes("Supabase") && t.includes("configuration")));
  assert(p.caseStudy.technologies.every(t => t.stage === "source" && t.source));
  assert.equal(projects.filter(p => p.featured).length, 6);
  assert(orderProjects(projects).findIndex(p => p.slug === "mathlens") >= 3);
});

test("LedgerShield replaces its former AutoLedger entry with current local research scope", () => {
  const p = projects.find(p => p.slug === "autoledger");
  assert(p);
  assert.equal(p.title, "LedgerShield");
  assert.equal(p.github, "https://github.com/manikantbindass/ledgershield-ai");
  assert.equal(p.live, null);
  assert.equal(p.release, undefined);
  assert.equal(projects.filter(p => p.github.includes("ledgershield-ai")).length, 1);
  assert(!projects.some(p => p.github.includes("AutoLedgerAI-")));
  assert.equal(p.visualKind, "illustration");
  for (const art of p.screenshots) {
    assert(fs.existsSync(new URL("../public" + art.src, import.meta.url)));
    assert(art.source.includes("/blob/" + p.sourceCommit + "/"));
  }
  assert(p.resources.some(r => r.url.endsWith("resilience-comparison.json")));
  assert(p.resources.some(r => r.url.endsWith("resilience-runs.csv")));
  assert(p.challenges.some(t => t.includes("did not outperform")));
  assert(p.challenges.some(t => t.includes("No public deployment or published GitHub release")));
  assert(orderProjects(projects).findIndex(p => p.slug === "autoledger") >= 3);
});

test("CityPulse retains real source captures, undeployed status, and the permanent project pins", () => {
  const p = projects.find(p => p.slug === "citypulse");
  assert(p);
  assert.equal(p.live, null);
  assert.equal(p.release, undefined);
  assert.equal(p.screenshots.length, 6);
  assert.equal(p.github, "https://github.com/manikantbindass/CityPulse");
  for (const capture of p.screenshots) {
    assert(fs.existsSync(new URL("../public" + capture.src, import.meta.url)));
    assert(capture.source.includes("/blob/" + p.sourceCommit + "/"));
  }
  assert(p.resources.some(r => r.url.endsWith(".pdf") && r.label.includes("draft")));
  assert(p.resources.some(r => r.url.endsWith(".pptx") && r.label.includes("draft")));
  assert(p.challenges.some(t => t.includes("synthetic")));
  assert(p.challenges.some(t => t.includes("No public deployment or published GitHub release")));
  assert(orderProjects(projects).findIndex(p => p.slug === "citypulse") >= 3);
});

test("KubeSentinel showcases its reviewed branch without inventing a release or deployment", () => {
  const p = projects.find(p => p.slug === "kubesentinel");
  assert(p);
  assert.equal(p.live, null);
  assert.equal(p.release, undefined);
  assert.equal(p.sourceCommit, "c10b24d50cf131db73441c6590468903db0ec332");
  assert.equal(p.screenshots.length, 7);
  for (const capture of p.screenshots) {
    assert(fs.existsSync(new URL("../public" + capture.src, import.meta.url)));
    assert(capture.source.includes("/blob/" + p.sourceCommit + "/"));
  }
  assert(p.resources.some(r => r.url === p.github + "/tree/" + p.sourceCommit));
  assert(p.resources.some(r => r.url.endsWith(".pptx")));
  assert.equal(p.resources.filter(r => r.url.endsWith(".pdf")).length, 2);
  assert(p.status.includes("unpublished"));
  assert(p.challenges.some(t => t.includes("unmerged") && t.includes("blocked")));
  assert(p.challenges.some(t => t.includes("synthetic")));
  assert.deepEqual(orderProjects(projects).slice(0, 4).map(p => p.slug), ["dsa", "chainpass", "enterprise-rag", "finshield"]);
});
test("project-specific explanations are not shared placeholder paragraphs", () => {
  const text = projects.flatMap((p) =>
    p.caseStudy.features.map((f) => f.description),
  );
  assert.equal(new Set(text).size, text.length);
  const renderer = fs.readFileSync(
    new URL("../components/ProjectDetails.tsx", import.meta.url),
    "utf8",
  );
  for (const filler of [
    "Implementation has not been published in this repository.",
    "Referenced in the inspected source or project configuration.",
    "See the pinned source files and README for the implementation",
  ])
    assert(!renderer.includes(filler));
});

test("NeuroVision preserves synthetic research scope and real source image", () => {
  const p = projects.find(p => p.slug === "neurovision");
  assert(p);
  assert.equal(p.live, null);
  assert.equal(p.release, undefined);
  assert.equal(p.github, "https://github.com/manikantbindass/NeuroVision");
  assert.equal(p.screenshots.length, 1);
  assert(fs.existsSync(new URL("../public" + p.screenshots[0].src, import.meta.url)));
  assert(p.challenges.some(t => t.includes("spatial-contract")));
  assert(p.challenges.some(t => t.includes("No trained MRI weights")));
  assert(p.resources.some(r => r.url.endsWith("MODEL_CARD.md")));
  assert(!p.resources.some(r => /\.(pdf|pptx)$/.test(r.url)));
  assert.deepEqual(orderProjects(projects).slice(0,4).map(p => p.slug), ["dsa", "chainpass", "enterprise-rag", "finshield"]);
});
test("FlowNova describes its hosted implementation with real captures and runtime boundaries", () => {
  const p = projects.find((p) => p.id === "flownova");
  assert.equal(p.contentStage, "source");
  assert.equal(p.live, "https://flownova-ai.vercel.app");
  assert.equal(p.screenshots.length, 9);
  assert(p.caseStudy.technologies.every(t => t.stage === "source" && t.source));
  for (const capture of [...p.screenshots, p.walkthrough]) {
    assert(fs.existsSync(new URL("../public" + capture.src, import.meta.url)));
    assert(capture.source.includes("/blob/" + p.sourceCommit + "/"));
  }
  assert(p.challenges.some(text => text.includes("browser-scoped")));
  assert(p.challenges.some(text => text.includes("server configuration")));
  assert(p.resources.some(link => link.label.includes("PDF")));
  assert(p.resources.some(link => link.url.endsWith("/releases/latest")));
});

test("RemoteShield release preserves source-only and native network boundaries", () => {
  const p = projects.find(p => p.slug === "remoteshield");
  assert.equal(projects.filter(p => p.slug === "remoteshield").length, 1);
  assert.equal(p.live, null);
  assert(p.release.version.includes("source only"));
  assert(p.release.url.endsWith("source-2.5.0-2026-11-20"));
  assert.equal(p.screenshots.length, 4);
  for (const capture of p.screenshots) {
    assert(fs.existsSync(new URL("../public" + capture.src, import.meta.url)));
    assert(capture.source.includes("/blob/" + p.sourceCommit + "/"));
  }
  assert(p.challenges.some(t => t.includes("reserved test origins")));
  assert(p.challenges.some(t => t.includes("control-plane decision")));
  assert(p.resources.some(r => r.url.endsWith(".pdf")));
  assert(p.resources.some(r => r.url.endsWith(".pptx")));
  assert(!p.resources.some(r => r.url.includes("/releases/download/v2.4.0/")));
});

test("FinShield links genuine captures from the reviewed revision and preserves its demo scope", () => {
  const project = projects.find(p => p.slug === "finshield");
  assert(project);
  assert.equal(project.live, null);
  assert.equal(project.release, undefined);
  assert.deepEqual(project.screenshots.map(capture => capture.src), [
    "/projects/finshield/dashboard.png",
    "/projects/finshield/risk-network.png",
  ]);
  for (const capture of project.screenshots) {
    assert(fs.existsSync(new URL("../public" + capture.src, import.meta.url)));
    assert(capture.source.includes("/blob/" + project.sourceCommit + "/"));
    assert(capture.caption.includes("synthetic"));
  }
});
