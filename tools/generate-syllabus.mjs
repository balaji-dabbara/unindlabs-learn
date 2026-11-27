// Writes docs/paths/<path>/syllabus.md from src/data/syllabus.json, the canonical syllabus.
// Usage: node tools/generate-syllabus.mjs          (write files)
//        node tools/generate-syllabus.mjs --check  (fail if any file is out of date)
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pathsDir = path.join(rootDir, "docs", "paths");
const check = process.argv.includes("--check");

const syllabus = JSON.parse(await readFile(path.join(rootDir, "src", "data", "syllabus.json"), "utf8"));
const dirs = (await readdir(pathsDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);

const list = (items) => items.map((item) => `- ${item}`).join("\n");

function render(p) {
  const lines = [
    `<!-- Generated from src/data/syllabus.json by \`npm run generate:syllabus\`. Do not edit by hand. -->`,
    "",
    `# Path ${p.number} Syllabus: ${p.title}`,
    "",
    `${p.tagline}`,
    "",
    p.summary,
    "",
    "## At a glance",
    "",
    `- **Who it's for:** ${p.audience}`,
    `- **Entry:** ${p.entry}`,
    `- **Pace:** ${p.pace}`,
    `- **Format:** ${p.format}`,
    "",
    "## Before you start",
    "",
    list(p.prerequisites),
    "",
    "## Milestones",
    "",
    "Work through the milestones in order. Each one groups related modules around a single goal and ends with a project that a mentor reviews before you move on.",
    "",
  ];

  p.milestones.forEach((m, index) => {
    lines.push(`### Milestone ${index + 1}: ${m.title}${m.capstone ? " (capstone)" : ""}`, "", `**Goal:** ${m.goal}`, "");
    for (const mod of m.modules) {
      lines.push(`#### ${mod.title}`, "", list(mod.topics), "");
    }
    if (m.projects.length) {
      lines.push(m.projects.length === 1 ? "**Milestone project:**" : "**Milestone projects:**", "", list(m.projects), "");
    }
    if (m.capstone) {
      lines.push("**Capstone project:**", "", p.capstone, "");
    }
  });

  lines.push("## Outcomes", "", "When you finish, you will be able to:", "", list(p.outcomes), "");
  lines.push("## Skills you will build", "", list([...p.highlights, ...p.aiHighlights]), "");
  return lines.join("\n");
}

let stale = 0;
for (const p of syllabus.paths) {
  const dir = dirs.find((name) => name.startsWith(`path-${p.number}-`));
  if (!dir) throw new Error(`No docs/paths/path-${p.number}-* folder for ${p.id}`);
  const file = path.join(pathsDir, dir, "syllabus.md");
  const next = render(p);
  const current = await readFile(file, "utf8").catch(() => "");
  if (current.replace(/\r\n/g, "\n") === next) continue;
  if (check) {
    console.error(`Out of date: ${path.relative(rootDir, file)}. Run npm run generate:syllabus.`);
    stale += 1;
  } else {
    await writeFile(file, next);
    console.log(`Wrote ${path.relative(rootDir, file)}`);
  }
}

if (stale) process.exit(1);
if (check) console.log("Syllabus docs are up to date.");
