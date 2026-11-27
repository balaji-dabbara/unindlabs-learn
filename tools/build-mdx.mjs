import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { glob } from "glob";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { compile, run } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { mdxComponents } from "./mdx-components.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcRoot = path.join(rootDir, "content", "mdx");
const outRoot = path.join(rootDir, "docs", "generated");

await rm(outRoot, { recursive: true, force: true });
await mkdir(outRoot, { recursive: true });

const mdxFiles = await glob("**/*.mdx", { cwd: srcRoot, nodir: true });

for (const relFile of mdxFiles) {
  const absFile = path.join(srcRoot, relFile);
  const srcText = await readFile(absFile, "utf8");
  const parsed = matter(srcText);
  const compiled = await compile(parsed.content, {
    outputFormat: "function-body"
  });

  const loaded = await run(compiled, {
    ...runtime,
    baseUrl: import.meta.url
  });

  const MdxPage = loaded.default;
  const html = renderToStaticMarkup(
    React.createElement(MdxPage, { components: mdxComponents })
  );

  const pageTitle = parsed.data.title || path.basename(relFile, ".mdx");
  const outMd = [
    "---",
    `title: ${pageTitle}`,
    "---",
    "",
    "<link rel=\"stylesheet\" href=\"/assets/css/interactive-blocks.css\">",
    "<script defer src=\"/assets/js/interactive-blocks.js\"></script>",
    "",
    `<div class=\"lms-mdx-page\">${html}</div>`,
    ""
  ].join("\n");

  const outFile = path.join(outRoot, relFile.replace(/\.mdx$/u, ".md"));
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, outMd, "utf8");
}

console.log(`Built ${mdxFiles.length} MDX file(s).`);
