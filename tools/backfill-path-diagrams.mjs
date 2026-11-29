import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const targets = ["practical-ai", "production-agentic"];

function titleFromLessonId(lessonId) {
  return lessonId
    .split("-")
    .filter(Boolean)
    .map((part) => {
      if (part === "api") return "API";
      if (part === "apis") return "APIs";
      if (part === "ai") return "AI";
      if (part === "mcp") return "MCP";
      if (part === "sql") return "SQL";
      if (part === "kql") return "KQL";
      if (part === "llm") return "LLM";
      if (part === "llmops") return "LLMOps";
      if (part === "ci") return "CI";
      if (part === "cd") return "CD";
      if (part === "csharp") return "C#";
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(" ");
}

function escapeLabel(text) {
  return text.replace(/"/g, "'");
}

function diagramForLesson(lessonTitle, lessonId) {
  const safeTitle = escapeLabel(lessonTitle);
  const caption = `Visual map for ${safeTitle}: from core concept to implementation checks and production-ready outcomes.`;
  return `---\ntitle: ${safeTitle}\n---\n%% caption: ${caption}\nflowchart LR\n  user[Learner goal]\n  concept[Core concept\\n${safeTitle}]\n  design[Design and reasoning]\n  build[Implementation steps]\n  check[Validation and quality checks]\n  outcome[Production-ready outcome]\n\n  user --> concept\n  concept --> design\n  design --> build\n  build --> check\n  check --> outcome\n\n  class user user\n  class concept,design,build service\n  class check data\n  class outcome external\n`;
}

const syllabusPath = path.join(root, "src", "data", "syllabus.json");
const syllabus = JSON.parse(await readFile(syllabusPath, "utf8"));

let created = 0;
for (const pathId of targets) {
  const lessonsPath = path.join(root, "src", "data", "lessons", `${pathId}.json`);
  const lessons = JSON.parse(await readFile(lessonsPath, "utf8"));
  const lessonIds = Object.keys(lessons);

  const diagramsDir = path.join(root, "src", "data", "diagrams", pathId);
  await mkdir(diagramsDir, { recursive: true });
  const existingFiles = await readdir(diagramsDir).catch(() => []);
  const existingIds = new Set(
    existingFiles
      .map((name) => name.replace(/\.caption\.txt$|\.mmd$|\.svg$/i, ""))
      .filter(Boolean)
  );

  for (const lessonId of lessonIds) {
    if (existingIds.has(lessonId)) continue;
    const lessonTitle = titleFromLessonId(lessonId);
    const mermaid = diagramForLesson(lessonTitle, lessonId);
    await writeFile(path.join(diagramsDir, `${lessonId}.mmd`), mermaid, "utf8");
    created += 1;
  }

  const pathObj = syllabus.paths.find((entry) => entry.id === pathId);
  if (pathObj) {
    pathObj.diagramsRequired = true;
  }
}

await writeFile(syllabusPath, `${JSON.stringify(syllabus, null, 2)}\n`, "utf8");
console.log(`Created ${created} missing lesson diagrams and enabled diagramsRequired for Path 2 and Path 3.`);
