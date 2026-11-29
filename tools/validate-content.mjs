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
const comparisonLanguages = ["csharp", "java", "python", "javascript"];
const codeLanguages = ["csharp", "java", "python", "sql", "html", "css", "javascript", "json", "http", "bash", "yaml", "markdown", "text"];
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
  const compareTopics = new Set(); // lessons in modules marked `compareLanguages: true`
  const moduleIds = [];
  for (const m of p.milestones) {
    if (!m.goal || !m.modules.length) fail(`${p.id}/${m.id} needs a goal and modules`);
    if (!m.projects.length && !m.capstone) fail(`${p.id}/${m.id} needs a milestone project or the capstone`);
    for (const mod of m.modules) {
      const where = `${p.id}/${m.id}/${mod.title}`;
      if (!mod.topics.length) fail(`${where} has no topics`);
      if (p.moduleIntrosRequired && (!mod.intro || mod.intro.length < 120)) fail(`${where} needs an introduction of at least 120 characters`);
      lessonIds.push(...mod.topics.map(slugify));
      if (mod.compareLanguages) mod.topics.forEach((topic) => compareTopics.add(slugify(topic)));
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
      if (!Number.isInteger(lab.minutes) || lab.minutes < 15 || lab.minutes > 600) fail(`${where} lab needs an estimate in whole minutes (15 to 600)`);
    }
  }
  const moduleDupes = moduleIds.filter((id, i) => moduleIds.indexOf(id) !== i);
  if (moduleDupes.length) fail(`${p.id} has duplicate module ids: ${[...new Set(moduleDupes)].join(", ")}`);
  const dupes = lessonIds.filter((id, i) => lessonIds.indexOf(id) !== i);
  if (dupes.length) fail(`${p.id} has duplicate lesson ids: ${[...new Set(dupes)].join(", ")}`);

  // Milestone project briefs and the capstone blueprint.
  for (const m of p.milestones) {
    for (const project of m.projects) {
      const where = `${p.id}/${m.id} project "${project.title ?? project}"`;
      if (typeof project !== "object" || !project.summary || !project.title) {
        fail(`${where} must be a brief with a summary and a title`);
        continue;
      }
      if (!project.problem || project.problem.length < 60) fail(`${where} needs a problem statement of at least 60 characters`);
      if (!Array.isArray(project.deliverables) || project.deliverables.length < 3) fail(`${where} needs at least 3 deliverables`);
      if (!Array.isArray(project.evaluation) || project.evaluation.length < 4) fail(`${where} needs at least 4 evaluation criteria`);
    }
  }
  const cap = p.capstoneBrief;
  if (!cap?.title || !cap.scenario || cap.scenario.length < 60) fail(`${p.id} needs a capstone brief with a title and a scenario`);
  // Optional "Before you start" setup guide.
  for (const item of p.setup?.items || []) {
    const where = `${p.id} setup "${item.title ?? item.id}"`;
    if (!item.id || !item.title || !item.why || !item.verify) fail(`${where} needs an id, title, why and a verify check`);
    if (!Array.isArray(item.steps) || !item.steps.length) fail(`${where} needs install steps`);
    if (!Array.isArray(item.links) || !item.links.length || !item.links.every((l) => Array.isArray(l) && l.length === 2 && /^https:\/\//.test(l[1]))) {
      fail(`${where} needs official links as [title, https URL]`);
    }
  }
  if (!Array.isArray(cap?.phases) || cap.phases.length < 3) fail(`${p.id} capstone brief needs at least 3 phases`);
  if (!Array.isArray(cap?.rubric) || cap.rubric.length < 4) fail(`${p.id} capstone brief needs at least 4 rubric items`);

  // Lesson content: every lesson has teaching content with official references, and no orphans.
  const lessons = JSON.parse(await readFile(path.join(rootDir, "src", "data", "lessons", `${p.id}.json`), "utf8").catch(() => "{}"));
  for (const id of lessonIds) {
    const lesson = lessons[id];
    const where = `${p.id} lesson ${id}`;
    if (!lesson) {
      fail(`${where} has no content in src/data/lessons/${p.id}.json`);
      continue;
    }
    if (!lesson.overview || lesson.overview.length < 80) fail(`${where} needs an overview of at least 80 characters`);
    if (!Array.isArray(lesson.concepts) || lesson.concepts.length < 3) fail(`${where} needs at least 3 key concepts`);
    if (!lesson.practice || lesson.practice.length < 60) fail(`${where} needs a concrete practice step`);
    if (!Array.isArray(lesson.pitfalls) || lesson.pitfalls.length < 2) fail(`${where} needs at least 2 common mistakes`);
    if (!Array.isArray(lesson.check) || lesson.check.length < 2 || !lesson.check.every((q) => q.trim().endsWith("?") || q.trim().endsWith("."))) {
      fail(`${where} needs at least 2 check-your-understanding questions`);
    }
    if (!Array.isArray(lesson.references) || !lesson.references.length) fail(`${where} needs at least one official reference`);
    if (!Number.isInteger(lesson.minutes) || lesson.minutes < 5 || lesson.minutes > 180) fail(`${where} needs an estimate in whole minutes (5 to 180)`);
    // Real-world examples: optional, but required on paths with `examplesRequired: true`.
    if (p.examplesRequired && !lesson.examples?.length) fail(`${where} needs at least one real-world example`);
    for (const example of lesson.examples || []) {
      const minText = example.code ? 10 : 40; // code-led examples need only a short introduction
      if (!example.title || !example.text || example.text.length < minText) fail(`${where} example "${example.title}" needs a title and an explanation of at least ${minText} characters`);
      if (example.code && (!codeLanguages.includes(example.code.language) || !example.code.source?.trim())) {
        fail(`${where} example "${example.title}" needs code in one of: ${codeLanguages.join(", ")}`);
      }
      // On paths that require examples, every runnable snippet says how to try it.
      if (p.examplesRequired && example.code && example.code.language !== "text" && !example.code.run?.length) {
        fail(`${where} example "${example.title}" needs "run" steps so learners can try it`);
      }
    }
    // Lead-ins connect each lesson to the one before it.
    if (p.leadInsRequired && (!lesson.leadIn || lesson.leadIn.length < 40)) fail(`${where} needs a lead-in connecting it to the previous lesson`);
    // Explore further: search terms, an optional comparison table and further reading.
    if (p.exploreRequired && !lesson.explore) fail(`${where} needs an "explore" section (terms, links and an optional table)`);
    if (lesson.explore) {
      const { terms, links, table } = lesson.explore;
      if (!Array.isArray(terms) || terms.length < 5 || new Set(terms).size !== terms.length) fail(`${where} explore needs at least 5 distinct search terms`);
      if (!Array.isArray(links) || links.length < 3 || !links.every((l) => Array.isArray(l) && l.length === 2 && l[0] && /^https:\/\//.test(l[1]))) {
        fail(`${where} explore needs at least 3 further-reading links as [title, https URL]`);
      } else {
        const urls = links.map((l) => l[1]);
        const referenced = new Set((lesson.references || []).map((r) => r[1]));
        if (new Set(urls).size !== urls.length) fail(`${where} explore links repeat a URL`);
        for (const url of urls) if (referenced.has(url)) fail(`${where} explore link ${url} repeats an official source`);
      }
      if (table) {
        const okShape = table.caption && Array.isArray(table.columns) && table.columns.length >= 2 && Array.isArray(table.rows) && table.rows.length >= 2;
        if (!okShape || !table.rows.every((row) => Array.isArray(row) && row.length === table.columns.length && row.every((cell) => typeof cell === "string" && cell.trim()))) {
          fail(`${where} explore table needs a caption, 2+ columns and 2+ complete rows`);
        }
      }
    }
    // Across languages: the same concept in C#, Java, Python and JavaScript.
    if (compareTopics.has(id) && !lesson.compare) fail(`${where} is in a module with "compareLanguages" and needs a language comparison`);
    if (lesson.compare) {
      const { intro, snippets, output, differences } = lesson.compare;
      const languages = (snippets || []).map((snippet) => snippet.language);
      const missing = comparisonLanguages.filter((language) => !languages.includes(language));
      if (!intro || intro.length < 40) fail(`${where} comparison needs an introduction of at least 40 characters`);
      if (missing.length || languages.length !== comparisonLanguages.length) fail(`${where} comparison needs exactly one snippet each in ${comparisonLanguages.join(", ")}`);
      if (!(snippets || []).every((snippet) => snippet.source?.trim())) fail(`${where} comparison snippets cannot be empty`);
      if (!output?.trim()) fail(`${where} comparison needs the shared output`);
      if (!Array.isArray(differences) || differences.length < 2) fail(`${where} comparison needs at least 2 differences`);
    }
    for (const ref of lesson.references || []) {
      if (!Array.isArray(ref) || ref.length !== 2 || !ref[0] || !/^https:\/\//.test(ref[1])) fail(`${where} references must be [title, https URL]`);
    }
  }
  for (const id of Object.keys(lessons)) {
    if (!lessonIds.includes(id)) fail(`${p.id} lesson content "${id}" does not match any syllabus topic`);
  }

  // Diagrams: one file per lesson in src/data/diagrams/<path id>/, named after the lesson id.
  const diagramDir = path.join(rootDir, "src", "data", "diagrams", p.id);
  const diagramFiles = await readdir(diagramDir).catch(() => []);
  for (const name of diagramFiles) {
    const where = `diagram ${p.id}/${name}`;
    const lesson = name.replace(/\.caption\.txt$|\.mmd$|\.svg$/, "");
    if (!/\.(mmd|svg)$|\.caption\.txt$/.test(name)) {
      fail(`${where}: use .mmd (Mermaid), .svg (for example an Excalidraw export) or .caption.txt`);
      continue;
    }
    if (!lessonIds.includes(lesson)) fail(`${where} does not match any lesson id in ${p.id}`);
    if (name.endsWith(".mmd")) {
      const text = (await readFile(path.join(diagramDir, name), "utf8")).replace(/\r\n/g, "\n");
      if (!/^---\ntitle:\s*\S.+\n---\n/.test(text)) fail(`${where} needs front matter with a title`);
      if (!/^%%\s*caption:\s*\S.{20,}$/m.test(text)) fail(`${where} needs a "%% caption:" line explaining the diagram`);
      if (!/^\s*(flowchart|graph|sequenceDiagram|classDiagram|stateDiagram|erDiagram|gitGraph|journey|gantt|mindmap|timeline|architecture)/m.test(text)) {
        fail(`${where} has no recognised Mermaid diagram type`);
      }
    }
    if (name.endsWith(".svg") && diagramFiles.includes(`${lesson}.mmd`)) fail(`${where}: a lesson can have a Mermaid or an SVG diagram, not both`);
  }
  // Paths with `diagramsRequired: true` must have a diagram for every lesson.
  if (p.diagramsRequired) {
    const missing = lessonIds.filter((id) => !diagramFiles.includes(`${id}.mmd`) && !diagramFiles.includes(`${id}.svg`));
    if (missing.length) fail(`${p.id} requires a diagram for every lesson; missing: ${missing.join(", ")}`);
  }
}
const milestoneText = JSON.stringify(syllabus.paths.map((p) => p.milestones));
if (/\b\d+\s*(hours?|hrs?|days?|weeks?|months?)\b/i.test(milestoneText)) fail("milestones and modules must not state durations");
if (/₹|\bINR\b|\bUSD\b|\$\s?\d|\d{2},\d{3}|\bfees?\b|\bstipends?\b/i.test(JSON.stringify(syllabus))) fail("syllabus must not mention prices, fees or stipends");

if (errors > 0) {
  console.error(`Content validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log("Content validation passed.");
