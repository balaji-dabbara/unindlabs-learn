// Parses every Mermaid lesson diagram (src/data/diagrams/<path id>/<lesson id>.mmd) with the real
// Mermaid parser, so a syntax error fails `npm run test` instead of showing up in the app.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const diagramsDir = path.join(rootDir, "src", "data", "diagrams");

// Mermaid needs a DOM to load; jsdom provides one.
const dom = new JSDOM("<!doctype html><html><body></body></html>", { pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.DOMParser = dom.window.DOMParser;
const { default: mermaid } = await import("mermaid");

const classes = await readFile(path.join(diagramsDir, "_classes.mmd"), "utf8");
let checked = 0;
let failed = 0;
for (const entry of await readdir(diagramsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  for (const name of (await readdir(path.join(diagramsDir, entry.name))).filter((file) => file.endsWith(".mmd"))) {
    checked += 1;
    const text = (await readFile(path.join(diagramsDir, entry.name, name), "utf8")).replace(/\r\n/g, "\n");
    const body = text.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^%%\s*caption:.*$/m, "");
    try {
      const diagram = body.trim();
      await mermaid.parse(/^(flowchart|graph)\b/.test(diagram) ? `${diagram}\n${classes}` : diagram);
    } catch (error) {
      failed += 1;
      console.error(`Diagram ${entry.name}/${name} is not valid Mermaid:\n  ${String(error.message || error).split("\n").slice(0, 4).join("\n  ")}`);
    }
  }
}

if (failed) {
  console.error(`${failed} of ${checked} diagram(s) failed. Preview them at https://mermaid.live.`);
  process.exit(1);
}
console.log(`All ${checked} Mermaid diagrams parse.`);
