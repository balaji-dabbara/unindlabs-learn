import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { glob } from "glob";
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

const markdownFiles = await glob("docs/**/*.md", { cwd: rootDir, nodir: true });
let errors = 0;

for (const relPath of markdownFiles) {
  const absPath = path.join(rootDir, relPath);
  const source = await readFile(absPath, "utf8");
  const parsed = matter(source);
  const data = parsed.data || {};

  if (!data.contentType) {
    continue;
  }

  const validator = validators[data.contentType];
  if (!validator) {
    console.error(`Unknown contentType '${data.contentType}' in ${relPath}`);
    errors += 1;
    continue;
  }

  const valid = validator(data);
  if (!valid) {
    console.error(`Validation failed for ${relPath}:`);
    for (const issue of validator.errors || []) {
      console.error(`  - ${issue.instancePath || "(root)"} ${issue.message}`);
    }
    errors += 1;
  }

  const fileName = path.basename(relPath);
  if (fileName !== fileName.toLowerCase()) {
    console.error(`Naming rule failed for ${relPath}: file name must be lowercase.`);
    errors += 1;
  }
}

if (errors > 0) {
  console.error(`Content validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log("Content validation passed.");
