// Generates the curriculum docs in docs/paths/<path>/ from src/data/syllabus.json, the canonical
// syllabus: index.md, syllabus.md, milestones/, modules/, lessons/, exercises/ (one lab per module),
// projects/ (one brief per milestone project) and capstone/ (one blueprint per path).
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
const lessonContent = {};
for (const p of syllabus.paths) {
  lessonContent[p.id] = JSON.parse(await readFile(path.join(rootDir, "src", "data", "lessons", `${p.id}.json`), "utf8"));
}
const dirs = (await readdir(pathsDir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);

// Lesson diagrams: src/data/diagrams/<path id>/<lesson id>.mmd (Mermaid) or .svg (e.g. Excalidraw).
const diagramsDir = path.join(rootDir, "src", "data", "diagrams");
const diagramClasses = (await readFile(path.join(diagramsDir, "_classes.mmd"), "utf8")).replace(/\r\n/g, "\n").trim();
async function diagramFor(pathId, lessonSlug, lessonTitle) {
  const base = path.join(diagramsDir, pathId, lessonSlug);
  const mermaid = await readFile(`${base}.mmd`, "utf8").catch(() => null);
  if (mermaid !== null) {
    const text = mermaid.replace(/\r\n/g, "\n");
    const front = text.match(/^---\n([\s\S]*?)\n---\n/);
    const title = front?.[1].match(/^title:\s*(.+)$/m)?.[1].trim() ?? lessonTitle;
    const body = front ? text.slice(front[0].length) : text;
    const caption = body.match(/^%%\s*caption:\s*(.+)$/m)?.[1].trim() ?? "";
    const diagram = body.replace(/^%%\s*caption:.*$/m, "").trim();
    // Shared styles (classDef) only apply to flowcharts.
    const source = /^(flowchart|graph)\b/.test(diagram) ? `${diagram}\n${diagramClasses}` : diagram;
    return { kind: "mermaid", title, caption, source };
  }
  const svg = await readFile(`${base}.svg`, "utf8").catch(() => null);
  if (svg !== null) {
    const [title, ...rest] = ((await readFile(`${base}.caption.txt`, "utf8").catch(() => null)) ?? lessonTitle).trim().split(/\r?\n/);
    return { kind: "image", title: title.trim(), caption: rest.join(" ").trim(), file: path.relative(rootDir, `${base}.svg`).replace(/\\/g, "/") };
  }
  return null;
}
/** Filled before rendering, once `slugify` below is defined. */
const lessonDiagrams = {};

function renderDiagram(diagram) {
  if (!diagram) return [];
  const figure =
    diagram.kind === "mermaid"
      ? ["```mermaid", diagram.source, "```"]
      : [`![${diagram.title}](../../../../${diagram.file})`];
  return ["## Diagram", "", `**${diagram.title}.** ${diagram.caption}`, "", ...figure, ""];
}

/** Folders whose contents are fully generated; anything else in them is stale. */
const generatedFolders = ["milestones", "modules", "lessons", "exercises", "projects", "capstone"];
const banner = "<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->";
const submissionLabels = { code: "Code in your repository", notes: "Written notes", report: "Written report", demo: "Live demo", presentation: "Presentation" };

const slugify = (text) => text.toLowerCase().replace(/c#/gi, "csharp").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const list = (items) => items.map((item) => `- ${item}`).join("\n");
const numbered = (items) => items.map((item, i) => `${i + 1}. ${item}`).join("\n");

// Effort estimates (focused working time, not calendar time). Mirrors src/lib/text.tsx.
const formatMinutes = (minutes) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours >= 10) return `${Math.round(minutes / 60)} h`;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
};
const lessonMinutes = (p, topic) => lessonContent[p.id][slugify(topic)].minutes;
const moduleMinutes = (p, mod) => mod.topics.reduce((total, topic) => total + lessonMinutes(p, topic), 0) + mod.lab.minutes;
const milestoneMinutes = (p, m) => m.modules.reduce((total, mod) => total + moduleMinutes(p, mod), 0);
const page = (data, body) => matter.stringify(`\n${banner}\n\n${body.trim()}\n`, data, { lineWidth: -1 });
const learnUrl = (p, suffix = "") => `https://learn.unindlabs.com/paths/${p.id}${suffix}`;

const ids = (p, m, mod) => ({
  pathId: `path-${p.number}`,
  milestoneId: m && `milestone-${m.id}`,
  moduleId: mod && `module-${slugify(mod.title)}`,
  exerciseId: mod && `exercise-${slugify(mod.title)}`,
});
const projectId = (project) => `project-${slugify(project.title)}`;
const capstoneId = (p) => `capstone-${slugify(p.capstoneBrief.title)}`;
const lessonId = (topic) => `lesson-${slugify(topic)}`;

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
    `Estimated time: about ${formatMinutes(lab.minutes)}. Submit: ${submissionLabels[lab.submission]}. Stretch: ${lab.stretch}`,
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
    lines.push(
      `### Milestone ${index + 1}: ${m.title}${m.capstone ? " (capstone)" : ""}`,
      "",
      `**Goal:** ${m.goal}`,
      "",
      `**Estimated effort:** about ${formatMinutes(milestoneMinutes(p, m))} of lessons and labs, plus ${m.capstone ? "the capstone project" : "the milestone project"}.`,
      "",
    );
    for (const mod of m.modules) {
      lines.push(
        `#### ${mod.title} (about ${formatMinutes(moduleMinutes(p, mod))})`,
        "",
        ...(mod.intro ? [mod.intro, ""] : []),
        "Lessons:",
        "",
        list(mod.topics.map((topic) => `${topic} (${formatMinutes(lessonMinutes(p, topic))})`)),
        "",
        renderLab(mod),
        "",
      );
    }
    if (m.projects.length) {
      lines.push(m.projects.length === 1 ? "**Milestone project:**" : "**Milestone projects:**", "", list(m.projects.map((project) => `[${project.title}](projects/${projectId(project)}.md): ${project.summary}`)), "");
    }
    if (m.capstone) lines.push("**Capstone project:**", "", `[${p.capstoneBrief.title}](capstone/${capstoneId(p)}.md): ${p.capstone}`, "");
  });
  lines.push("## Outcomes", "", "When you finish, you will be able to:", "", list(p.outcomes), "");
  lines.push("## Skills you will build", "", list([...p.highlights, ...p.aiHighlights]), "");
  return lines.join("\n");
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
  const projects = p.milestones.flatMap((m) => m.projects.map((project) => `[${project.title}](projects/${projectId(project)}.md)`));
  const capstones = [`[${p.capstoneBrief.title}](capstone/${capstoneId(p)}.md)`];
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
    ...(p.setup ? ["- [Before you start: set up your tools](setup.md)"] : []),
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
      ...(m.projects.length ? m.projects.map((project) => `Mentor has reviewed and accepted the project: ${project.title}.`) : [`Mentor has reviewed and accepted the capstone: ${p.capstoneBrief.title}.`]),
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
    ...(m.projects.length ? ["## Milestone project" + (m.projects.length > 1 ? "s" : ""), "", list(m.projects.map((project) => `[${project.title}](../projects/${projectId(project)}.md): ${project.summary}`)), ""] : []),
    ...(m.capstone ? ["## Capstone project", "", `[${p.capstoneBrief.title}](../capstone/${capstoneId(p)}.md): ${p.capstone}`, ""] : []),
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
    ...(mod.intro ? [mod.intro, ""] : []),
    "",
    "## Lessons",
    "",
    numbered(mod.topics.map((topic) => `[${topic}](../lessons/${lessonId(topic)}.md)`)),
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
    "## Estimated time",
    "",
    `About ${formatMinutes(lab.minutes)} of focused work, not counting the stretch goal.`,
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

const languageNames = { csharp: "C#", java: "Java", python: "Python", javascript: "JavaScript" };

const cell = (text) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");
function markdownTable(table) {
  return [
    `**${table.caption}**`,
    "",
    `| ${table.columns.map(cell).join(" | ")} |`,
    `| ${table.columns.map(() => "---").join(" | ")} |`,
    ...table.rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
  ].join("\n");
}

function renderLesson(p, m, mod, topic) {
  const content = lessonContent[p.id][slugify(topic)];
  const data = {
    contentType: "lesson",
    lessonId: lessonId(topic),
    pathId: `path-${p.number}`,
    moduleId: ids(p, m, mod).moduleId,
    title: topic,
    objectives: content.concepts,
    estimatedEffort: `about ${formatMinutes(content.minutes)}`,
  };
  const body = [
    `# Lesson: ${topic}`,
    "",
    `Module: [${mod.title}](../modules/${ids(p, m, mod).moduleId}.md)`,
    "",
    ...(content.leadIn ? [`_Where this fits: ${content.leadIn}_`, ""] : []),
    content.overview,
    "",
    "## Key concepts",
    "",
    list(content.concepts),
    "",
    ...renderDiagram(lessonDiagrams[`${p.id}/${slugify(topic)}`]),
    ...(content.compare
      ? [
          "## Across languages",
          "",
          content.compare.intro,
          "",
          ...content.compare.snippets.flatMap((snippet) => [`### ${languageNames[snippet.language]}`, "", "```" + snippet.language, snippet.source, "```", ""]),
          "**Output (the same in every language):**",
          "",
          "```",
          content.compare.output,
          "```",
          "",
          "**How the languages differ:**",
          "",
          list(content.compare.differences),
          "",
        ]
      : []),
    ...(content.examples?.length
      ? [
          "## In the real world",
          "",
          "_Real products are simplified here to show the idea._",
          "",
          ...content.examples.flatMap((example) => [
            `### ${example.title}`,
            "",
            example.text,
            "",
            ...(example.code ? ["```" + (example.code.language === "text" ? "" : example.code.language), example.code.source, "```", ""] : []),
            ...(example.code?.run?.length ? ["**Try it yourself:**", "", numbered(example.code.run), ""] : []),
          ]),
        ]
      : []),
    "## Try it",
    "",
    content.practice,
    "",
    "## Common mistakes",
    "",
    list(content.pitfalls),
    "",
    "## Check your understanding",
    "",
    numbered(content.check),
    "",
    "## Learn more from official sources",
    "",
    list(content.references.map(([title, url]) => `[${title}](${url})`)),
    "",
    ...(content.explore
      ? [
          "## Explore further",
          "",
          ...(content.explore.table ? [markdownTable(content.explore.table), ""] : []),
          `**Words to search for:** ${content.explore.terms.join(", ")}.`,
          "",
          "**Further reading:**",
          "",
          list(content.explore.links.map(([title, url]) => `[${title}](${url})`)),
          "",
        ]
      : []),
    `Next: the module lab, [${mod.lab.title}](../exercises/${ids(p, m, mod).exerciseId}.md). On the learning platform: <${learnUrl(p, `/lessons/${slugify(topic)}`)}>`,
  ].join("\n");
  return page(data, body);
}

function renderProject(p, m, project) {
  const data = {
    contentType: "project-brief",
    projectId: projectId(project),
    pathId: `path-${p.number}`,
    title: project.title,
    problemStatement: project.problem,
    deliverables: project.deliverables,
    evaluationCriteria: project.evaluation,
    estimatedEffort: "milestone-based",
  };
  const body = [
    `# Project brief: ${project.title}`,
    "",
    `Milestone project for [${m.title}](../milestones/${ids(p, m).milestoneId}.md), reviewed by a mentor before you move on.`,
    "",
    "## Problem",
    "",
    project.problem,
    "",
    "## Deliverables",
    "",
    list(project.deliverables),
    "",
    "## How it is assessed",
    "",
    list(project.evaluation),
    "",
    "## Modules that prepare you",
    "",
    list(m.modules.map((mod) => `[${mod.title}](../modules/${ids(p, m, mod).moduleId}.md), lab [${mod.lab.title}](../exercises/${ids(p, m, mod).exerciseId}.md)`)),
  ].join("\n");
  return page(data, body);
}

function renderCapstone(p) {
  const cap = p.capstoneBrief;
  const data = {
    contentType: "capstone",
    capstoneId: capstoneId(p),
    pathId: `path-${p.number}`,
    title: cap.title,
    scenario: cap.scenario,
    milestones: cap.phases,
    rubric: cap.rubric,
  };
  const body = [
    `# Capstone blueprint: ${cap.title}`,
    "",
    p.capstone,
    "",
    "## Scenario",
    "",
    cap.scenario,
    "",
    "## Phases",
    "",
    numbered(cap.phases),
    "",
    "## Rubric",
    "",
    list(cap.rubric),
  ].join("\n");
  return page(data, body);
}

for (const p of syllabus.paths) {
  for (const m of p.milestones) for (const mod of m.modules) for (const topic of mod.topics) {
    const diagram = await diagramFor(p.id, slugify(topic), topic);
    if (diagram) lessonDiagrams[`${p.id}/${slugify(topic)}`] = diagram;
  }
}

function renderSetup(p) {
  const lines = [
    banner,
    "",
    `# Before you start: set up your tools (Path ${p.number})`,
    "",
    p.setup.intro,
    "",
  ];
  p.setup.items.forEach((item, index) => {
    lines.push(
      `## ${index + 1}. ${item.title}${item.required ? " (required)" : ""}`,
      "",
      item.why,
      "",
      numbered(item.steps),
      "",
      `**Check it works:** ${/[.!?]$/.test(item.verify) ? item.verify : "`" + item.verify + "`"}`,
      "",
      list(item.links.map(([title, url]) => `[${title}](${url})`)),
      "",
    );
  });
  lines.push(`Track your setup on the learning platform: <${learnUrl(p, "/setup")}>`, "");
  return lines.join("\n");
}

/** Every file this generator owns, keyed by absolute path. */
const outputs = new Map();
const add = (dir, rel, content) => outputs.set(path.join(pathsDir, dir, rel), content);

for (const p of syllabus.paths) {
  const dir = dirs.find((name) => name.startsWith(`path-${p.number}-`));
  if (!dir) throw new Error(`No docs/paths/path-${p.number}-* folder for ${p.id}`);
  add(dir, "syllabus.md", renderSyllabus(p));
  if (p.setup) add(dir, "setup.md", renderSetup(p));
  add(dir, "index.md", await renderIndex(p, dir));
  add(dir, `capstone/${capstoneId(p)}.md`, renderCapstone(p));
  p.milestones.forEach((m, i) => {
    add(dir, `milestones/${ids(p, m).milestoneId}.md`, renderMilestone(p, m, i));
    for (const mod of m.modules) {
      add(dir, `modules/${ids(p, m, mod).moduleId}.md`, renderModule(p, m, mod));
      add(dir, `exercises/${ids(p, m, mod).exerciseId}.md`, renderExercise(p, m, mod));
      for (const topic of mod.topics) add(dir, `lessons/${lessonId(topic)}.md`, renderLesson(p, m, mod, topic));
    }
    for (const project of m.projects) add(dir, `projects/${projectId(project)}.md`, renderProject(p, m, project));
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
  }
}

if (problems) process.exit(1);
if (check) console.log("Generated curriculum docs are up to date.");
