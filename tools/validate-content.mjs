import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const schemaDir = path.join(rootDir, "schemas");

const schemaMap = {
  path: "path.schema.json",
  milestone: "milestone.schema.json",
  module: "module.schema.json",
  lesson: "lesson.schema.json",
  exercise: "exercise.schema.json",
  "project-brief": "project-brief.schema.json",
  capstone: "capstone.schema.json",
  "resource-link": "resource-link.schema.json"
};

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validators = {};

for (const [type, fileName] of Object.entries(schemaMap)) {
  const schemaText = await readFile(path.join(schemaDir, fileName), "utf8");
  validators[type] = ajv.compile(JSON.parse(schemaText));
}

async function getMarkdownFiles(dir) {
  const results = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const resolved = path.resolve(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...await getMarkdownFiles(resolved));
    } else if (entry.name.endsWith(".md")) {
      results.push(resolved);
    }
  }
  return results;
}

const markdownFiles = await getMarkdownFiles(path.join(rootDir, "docs"));
let errors = 0;

for (const absPath of markdownFiles) {
  const source = await readFile(absPath, "utf8");
  const parsed = matter(source);
  const data = parsed.data || {};

  if (!data.contentType) {
    continue;
  }

  const validator = validators[data.contentType];
  if (!validator) {
    console.error(`Unknown contentType '${data.contentType}' in ${path.relative(rootDir, absPath)}`);
    errors += 1;
    continue;
  }

  const valid = validator(data);
  if (!valid) {
    console.error(`Validation failed for ${path.relative(rootDir, absPath)}:`);
    for (const issue of validator.errors || []) {
      console.error(`  - ${issue.instancePath || "(root)"} ${issue.message}`);
    }
    errors += 1;
  }

  const fileName = path.basename(absPath);
  if (fileName !== fileName.toLowerCase()) {
    console.error(`Naming rule failed for ${path.relative(rootDir, absPath)}: file name must be lowercase.`);
    errors += 1;
  }
}

// The canonical syllabus: structure rules carried over from the Launchpad academy tests.
const syllabus = JSON.parse(await readFile(path.join(rootDir, "src", "data", "syllabus.json"), "utf8"));
const slugify = (text) => text.toLowerCase().replace(/c#/gi, "csharp").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const submissionTypes = ["code", "notes", "report", "demo", "presentation"];
const fail = (message) => {
  console.error(`Syllabus: ${message}`);
  errors += 1;
};

if (syllabus.paths.map((p) => p.number).join(",") !== "1,2,3,4") fail("expected paths numbered 1 to 4 in order");
for (const p of syllabus.paths) {
  if (!p.outcomes?.length || !p.prerequisites?.length || !p.capstone) fail(`${p.id} needs outcomes, prerequisites and a capstone`);
  const milestoneIds = p.milestones.map((m) => m.id);
  if (new Set(milestoneIds).size !== milestoneIds.length) fail(`${p.id} has duplicate milestone ids`);
  if (p.milestones.length < 4) fail(`${p.id} needs at least 4 milestones`);
  if (p.milestones.filter((m) => m.capstone).length !== 1 || !p.milestones.at(-1).capstone) {
    fail(`${p.id} needs exactly one capstone milestone, and it must be last`);
  }
  const lessonIds = [];
  const moduleIds = [];
  for (const m of p.milestones) {
    if (!m.goal || !m.modules.length) fail(`${p.id}/${m.id} needs a goal and modules`);
    if (!m.projects.length && !m.capstone) fail(`${p.id}/${m.id} needs a milestone project or the capstone`);
    for (const mod of m.modules) {
      const where = `${p.id}/${m.id}/${mod.title}`;
      if (!mod.topics.length) fail(`${where} has no topics`);
      lessonIds.push(...mod.topics.map(slugify));
      moduleIds.push(slugify(mod.title));
      // Every module ends with a rigorous, checkable lab.
      const lab = mod.lab;
      if (!lab) {
        fail(`${where} has no lab: every module must end with a practical exercise`);
        continue;
      }
      if (!lab.title || !lab.brief || lab.brief.length < 30) fail(`${where} lab needs a title and a brief of at least 30 characters`);
      if (!Array.isArray(lab.tasks) || lab.tasks.length < 3) fail(`${where} lab needs at least 3 tasks`);
      if (!Array.isArray(lab.acceptance) || lab.acceptance.length < 3) fail(`${where} lab needs at least 3 acceptance criteria`);
      if (![...(lab.tasks || []), ...(lab.acceptance || [])].every((item) => typeof item === "string" && item.length >= 15)) {
        fail(`${where} lab tasks and criteria must be specific (15+ characters each)`);
      }
      if (!submissionTypes.includes(lab.submission)) fail(`${where} lab submission must be one of ${submissionTypes.join(", ")}`);
      if (!lab.stretch) fail(`${where} lab needs a stretch goal`);
    }
  }
  const moduleDupes = moduleIds.filter((id, i) => moduleIds.indexOf(id) !== i);
  if (moduleDupes.length) fail(`${p.id} has duplicate module ids: ${[...new Set(moduleDupes)].join(", ")}`);
  const dupes = lessonIds.filter((id, i) => lessonIds.indexOf(id) !== i);
  if (dupes.length) fail(`${p.id} has duplicate lesson ids: ${[...new Set(dupes)].join(", ")}`);
}
const milestoneText = JSON.stringify(syllabus.paths.map((p) => p.milestones));
if (/\b\d+\s*(hours?|hrs?|days?|weeks?|months?)\b/i.test(milestoneText)) fail("milestones and modules must not state durations");
if (/₹|\bINR\b|\bUSD\b|\$\s?\d|\d{2},\d{3}|\bfees?\b|\bstipends?\b/i.test(JSON.stringify(syllabus))) fail("syllabus must not mention prices, fees or stipends");

if (errors > 0) {
  console.error(`Content validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log("Content validation passed.");
