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

if (errors > 0) {
  console.error(`Content validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log("Content validation passed.");
