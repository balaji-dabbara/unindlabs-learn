// Generates the curriculum docs in docs/paths/<path>/ from src/data/syllabus.json, the canonical
// syllabus: index.md, syllabus.md, milestones/, modules/ and exercises/ (one lab per module).
// Usage: node tools/generate-syllabus.mjs          (write files, remove stale generated files)
//        node tools/generate-syllabus.mjs --check  (fail if anything is out of date)
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pathsDir = path.join(rootDir, "docs", "paths");
const check = process.argv.includes("--check");

const syllabus = JSON.parse(await readFile(path.join(rootDir, "src", "data", "syllabus.json"), "utf8"));
const dirs = (await readdir(pathsDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);

/** Folders whose contents are fully generated; anything else in them is stale. */
const generatedFolders = ["milestones", "modules", "exercises", "lessons"];
const banner = "<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->";
const submissionLabels = { code: "Code in your repository", notes: "Written notes", report: "Written report", demo: "Live demo", presentation: "Presentation" };

const slugify = (text) => text.toLowerCase().replace(/c#/gi, "csharp").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const list = (items) => items.map((item) => `- ${item}`).join("\n");
const numbered = (items) => items.map((item, i) => `${i + 1}. ${item}`).join("\n");
const page = (data, body) => matter.stringify(`\n${banner}\n\n${body.trim()}\n`, data, { lineWidth: -1 });
const learnUrl = (p, suffix = "") => `https://learn.unindlabs.com/paths/${p.id}${suffix}`;

const ids = (p, m, mod) => ({
  pathId: `path-${p.number}`,
  milestoneId: m && `milestone-${m.id}`,
  moduleId: mod && `module-${slugify(mod.title)}`,
  exerciseId: mod && `exercise-${slugify(mod.title)}`,
});

function renderLab(mod) {
  const lab = mod.lab;
  return [
    `**Module lab: ${lab.title}**`,
    "",
    lab.brief,
    "",
    "Tasks:",
    "",
    numbered(lab.tasks),
    "",
    "Done when:",
    "",
    list(lab.acceptance),
    "",
    `Submit: ${submissionLabels[lab.submission]}. Stretch: ${lab.stretch}`,
  ].join("\n");
}

function renderSyllabus(p) {
  const lines = [
    banner,
    "",
    `# Path ${p.number} Syllabus: ${p.title}`,
    "",
    p.tagline,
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
    "## How each module works",
    "",
    "Work through the lessons, then finish the module lab. A lab is complete only when every task is done and every acceptance criterion is met, with evidence you can show your mentor. Each milestone ends with a project that a mentor reviews before you move on.",
    "",
    "## Milestones",
    "",
  ];
  p.milestones.forEach((m, index) => {
    lines.push(`### Milestone ${index + 1}: ${m.title}${m.capstone ? " (capstone)" : ""}`, "", `**Goal:** ${m.goal}`, "");
    for (const mod of m.modules) {
      lines.push(`#### ${mod.title}`, "", "Lessons:", "", list(mod.topics), "", renderLab(mod), "");
    }
    if (m.projects.length) lines.push(m.projects.length === 1 ? "**Milestone project:**" : "**Milestone projects:**", "", list(m.projects), "");
    if (m.capstone) lines.push("**Capstone project:**", "", p.capstone, "");
  });
  lines.push("## Outcomes", "", "When you finish, you will be able to:", "", list(p.outcomes), "");
  lines.push("## Skills you will build", "", list([...p.highlights, ...p.aiHighlights]), "");
  return lines.join("\n");
}

async function linkedPages(dir, folder) {
  const folderPath = path.join(pathsDir, dir, folder);
  const names = await readdir(folderPath).catch(() => []);
  const pages = [];
  for (const name of names.filter((n) => n.endsWith(".md")).sort()) {
    const { data } = matter(await readFile(path.join(folderPath, name), "utf8"));
    pages.push(`[${data.title || name}](${folder}/${name})`);
  }
  return pages;
}

async function renderIndex(p, dir) {
  const data = {
    contentType: "path",
    pathId: `path-${p.number}`,
    title: `Path ${p.number}: ${p.title}`,
    sequence: p.number,
    targetLearnerProfile: `${p.audience}.`,
    outcomes: p.outcomes,
    milestoneRefs: p.milestones.map((m) => ids(p, m).milestoneId),
    moduleRefs: p.milestones.flatMap((m) => m.modules.map((mod) => ids(p, m, mod).moduleId)),
    tags: p.highlights.map(slugify),
  };
  const milestones = p.milestones.map((m, i) => {
    const modules = m.modules
      .map((mod) => `   - [${mod.title}](modules/${ids(p, m, mod).moduleId}.md), lab: [${mod.lab.title}](exercises/${ids(p, m, mod).exerciseId}.md)`)
      .join("\n");
    return `${i + 1}. [${m.title}](milestones/${ids(p, m).milestoneId}.md)${m.capstone ? " (capstone)" : ""}\n${modules}`;
  });
  const projects = await linkedPages(dir, "projects");
  const capstones = await linkedPages(dir, "capstone");
  const body = [
    `# Path ${p.number}: ${p.title}`,
    "",
    "## Path overview",
    "",
    p.tagline,
    "",
    p.summary,
    "",
    "## Target learner profile",
    "",
    `${p.audience}.`,
    "",
    p.entry,
    "",
    "## Outcomes",
    "",
    list(p.outcomes),
    "",
    "## Syllabus",
    "",
    `- [Full syllabus](syllabus.md)`,
    `- On the learning platform: <${learnUrl(p)}>`,
    "",
    "## Milestones, modules and labs",
    "",
    milestones.join("\n"),
    "",
    ...(projects.length ? ["## Project briefs", "", numbered(projects), ""] : []),
    ...(capstones.length ? ["## Capstone blueprint", "", numbered(capstones), ""] : []),
  ].join("\n");
  return page(data, body);
}

function renderMilestone(p, m, index) {
  const data = {
    contentType: "milestone",
    milestoneId: ids(p, m).milestoneId,
    pathId: `path-${p.number}`,
    title: m.title,
    goal: m.goal,
    completionSignals: [
      "Every module lab in this milestone meets all of its acceptance criteria.",
      ...(m.projects.length ? m.projects.map((project) => `Mentor has reviewed and accepted: ${project}.`) : [`Mentor has reviewed and accepted the capstone: ${p.capstone}`]),
    ],
    moduleRefs: m.modules.map((mod) => ids(p, m, mod).moduleId),
  };
  const body = [
    `# Milestone ${index + 1}: ${m.title}`,
    "",
    `**Goal:** ${m.goal}`,
    "",
    "## Modules",
    "",
    numbered(m.modules.map((mod) => `[${mod.title}](../modules/${ids(p, m, mod).moduleId}.md) with lab [${mod.lab.title}](../exercises/${ids(p, m, mod).exerciseId}.md)`)),
    "",
    ...(m.projects.length ? ["## Milestone project" + (m.projects.length > 1 ? "s" : ""), "", list(m.projects), ""] : []),
    ...(m.capstone ? ["## Capstone project", "", p.capstone, ""] : []),
    `On the learning platform: <${learnUrl(p, `#${m.id}`)}>`,
  ].join("\n");
  return page(data, body);
}

function renderModule(p, m, mod) {
  const { moduleId, exerciseId, pathId } = ids(p, m, mod);
  const data = {
    contentType: "module",
    moduleId,
    pathId,
    title: mod.title,
    summary: `${mod.topics.join(", ")}. Ends with the lab "${mod.lab.title}".`,
    lessonRefs: mod.topics.map((topic) => `lesson-${slugify(topic)}`),
    exerciseRefs: [exerciseId],
  };
  const body = [
    `# Module: ${mod.title}`,
    "",
    `Part of [${m.title}](../milestones/${ids(p, m).milestoneId}.md).`,
    "",
    "## Lessons",
    "",
    numbered(mod.topics.map((topic) => `[${topic}](${learnUrl(p, `/lessons/${slugify(topic)}`)})`)),
    "",
    "## Module lab",
    "",
    `[${mod.lab.title}](../exercises/${exerciseId}.md): ${mod.lab.brief}`,
  ].join("\n");
  return page(data, body);
}

function renderExercise(p, m, mod) {
  const { moduleId, exerciseId, pathId } = ids(p, m, mod);
  const lab = mod.lab;
  const data = {
    contentType: "exercise",
    exerciseId,
    pathId,
    moduleId,
    title: lab.title,
    task: lab.brief,
    acceptanceCriteria: lab.acceptance,
    submissionType: lab.submission,
  };
  const body = [
    `# Lab: ${lab.title}`,
    "",
    `Module: [${mod.title}](../modules/${moduleId}.md)`,
    "",
    lab.brief,
    "",
    "## Tasks",
    "",
    numbered(lab.tasks),
    "",
    "## Acceptance criteria",
    "",
    "The lab is complete only when every criterion is met and you can show the evidence.",
    "",
    list(lab.acceptance),
    "",
    "## Submit",
    "",
    `${submissionLabels[lab.submission]}, shared with your mentor for review.`,
    "",
    "## Stretch goal",
    "",
    lab.stretch,
    "",
    `Track this lab on the learning platform: <${learnUrl(p, `/labs/${slugify(mod.title)}`)}>`,
  ].join("\n");
  return page(data, body);
}

/** Every file this generator owns, keyed by absolute path. */
const outputs = new Map();
const add = (dir, rel, content) => outputs.set(path.join(pathsDir, dir, rel), content);

for (const p of syllabus.paths) {
  const dir = dirs.find((name) => name.startsWith(`path-${p.number}-`));
  if (!dir) throw new Error(`No docs/paths/path-${p.number}-* folder for ${p.id}`);
  add(dir, "syllabus.md", renderSyllabus(p));
  add(dir, "index.md", await renderIndex(p, dir));
  p.milestones.forEach((m, i) => {
    add(dir, `milestones/${ids(p, m).milestoneId}.md`, renderMilestone(p, m, i));
    for (const mod of m.modules) {
      add(dir, `modules/${ids(p, m, mod).moduleId}.md`, renderModule(p, m, mod));
      add(dir, `exercises/${ids(p, m, mod).exerciseId}.md`, renderExercise(p, m, mod));
    }
  });
}

let problems = 0;
const rel = (file) => path.relative(rootDir, file);

for (const [file, content] of outputs) {
  const current = await readFile(file, "utf8").catch(() => null);
  if (current !== null && current.replace(/\r\n/g, "\n") === content) continue;
  if (check) {
    console.error(`Out of date: ${rel(file)}. Run npm run generate:syllabus.`);
    problems += 1;
  } else {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content);
    console.log(`Wrote ${rel(file)}`);
  }
}

for (const dir of dirs) {
  for (const folder of generatedFolders) {
    const folderPath = path.join(pathsDir, dir, folder);
    const names = await readdir(folderPath).catch(() => []);
    for (const name of names) {
      const file = path.join(folderPath, name);
      if (outputs.has(file)) continue;
      if (check) {
        console.error(`Stale generated file: ${rel(file)}. Run npm run generate:syllabus.`);
        problems += 1;
      } else {
        await rm(file);
        console.log(`Removed ${rel(file)}`);
      }
    }
    if (!check && folder === "lessons" && names.length) await rm(folderPath, { recursive: true, force: true });
  }
}

if (problems) process.exit(1);
if (check) console.log("Generated curriculum docs are up to date.");
