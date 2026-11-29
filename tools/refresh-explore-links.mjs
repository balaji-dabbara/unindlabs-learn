import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const targetPaths = ["practical-ai", "production-agentic"];

const linkCatalog = [
  { title: "Microsoft Learn", url: "https://learn.microsoft.com/", tags: ["general", "microsoft", "dotnet", "azure"] },
  { title: "Azure Architecture Center", url: "https://learn.microsoft.com/en-us/azure/architecture/", tags: ["architecture", "azure", "system", "design"] },
  { title: "AWS Architecture Center", url: "https://aws.amazon.com/architecture/", tags: ["architecture", "aws", "system", "design"] },
  { title: "Google Cloud Architecture Framework", url: "https://cloud.google.com/architecture/framework", tags: ["architecture", "gcp", "google", "system", "design"] },
  { title: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/", tags: ["web", "frontend", "html", "css", "javascript", "http", "api", "accessibility"] },
  { title: ".NET documentation", url: "https://learn.microsoft.com/en-us/dotnet/", tags: ["dotnet", "csharp", "asp", "api", "backend"] },
  { title: "C# documentation", url: "https://learn.microsoft.com/en-us/dotnet/csharp/", tags: ["csharp", "dotnet", "linq", "async", "oop"] },
  { title: "ASP.NET Core documentation", url: "https://learn.microsoft.com/en-us/aspnet/core/", tags: ["asp", "api", "web", "backend", "authentication", "signalr"] },
  { title: "Entity Framework Core", url: "https://learn.microsoft.com/en-us/ef/core/", tags: ["entity", "framework", "ef", "database", "sql", "migration"] },
  { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/", tags: ["typescript", "frontend", "react", "javascript"] },
  { title: "React documentation", url: "https://react.dev/", tags: ["react", "frontend", "component", "state", "ui"] },
  { title: "Git documentation", url: "https://git-scm.com/doc", tags: ["git", "branch", "merge", "workflow", "collaboration"] },
  { title: "GitHub Docs", url: "https://docs.github.com/", tags: ["github", "pull", "request", "actions", "code", "review", "ci"] },
  { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions", tags: ["github", "actions", "ci", "cd", "pipeline"] },
  { title: "xUnit documentation", url: "https://xunit.net/docs/getting-started/v2/getting-started", tags: ["xunit", "test", "testing", "unit", "integration"] },
  { title: "OpenAI API documentation", url: "https://platform.openai.com/docs/overview", tags: ["llm", "openai", "api", "tool", "agent", "rag", "embedding"] },
  { title: "Azure OpenAI Service docs", url: "https://learn.microsoft.com/en-us/azure/ai-services/openai/", tags: ["azure", "openai", "llm", "rag", "embedding", "agent"] },
  { title: "Azure AI Search documentation", url: "https://learn.microsoft.com/en-us/azure/search/", tags: ["search", "embedding", "rag", "retrieval", "index"] },
  { title: "Model Context Protocol", url: "https://modelcontextprotocol.io/", tags: ["mcp", "tool", "agent", "integration", "server"] },
  { title: "OWASP", url: "https://owasp.org/", tags: ["security", "vulnerability", "threat", "injection", "secure"] },
  { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", tags: ["security", "web", "threat", "risk", "secure"] },
  { title: "Microsoft Entra ID documentation", url: "https://learn.microsoft.com/en-us/entra/identity/", tags: ["entra", "identity", "access", "auth", "authorization"] },
  { title: "Azure Key Vault documentation", url: "https://learn.microsoft.com/en-us/azure/key-vault/", tags: ["key", "vault", "secret", "security", "identity"] },
  { title: "Docker Docs", url: "https://docs.docker.com/", tags: ["docker", "container", "image", "compose"] },
  { title: "Kubernetes documentation", url: "https://kubernetes.io/docs/home/", tags: ["kubernetes", "aks", "container", "orchestration"] },
  { title: "Azure Kubernetes Service docs", url: "https://learn.microsoft.com/en-us/azure/aks/", tags: ["aks", "kubernetes", "azure", "container"] },
  { title: "Azure Container Apps docs", url: "https://learn.microsoft.com/en-us/azure/container-apps/", tags: ["container", "apps", "azure", "deployment"] },
  { title: "Azure Monitor documentation", url: "https://learn.microsoft.com/en-us/azure/azure-monitor/", tags: ["monitor", "observability", "logging", "metrics", "alert"] },
  { title: "OpenTelemetry documentation", url: "https://opentelemetry.io/docs/", tags: ["tracing", "telemetry", "observability", "monitor", "instrumentation"] },
  { title: "Azure Load Testing docs", url: "https://learn.microsoft.com/en-us/azure/load-testing/", tags: ["load", "performance", "capacity", "testing"] },
  { title: "Azure Bicep documentation", url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/", tags: ["bicep", "iac", "infrastructure", "azure", "deployment"] },
  { title: "Azure App Service documentation", url: "https://learn.microsoft.com/en-us/azure/app-service/", tags: ["app", "service", "deployment", "azure", "web"] },
  { title: "Architecture Decision Records", url: "https://adr.github.io/", tags: ["adr", "architecture", "decision", "design"] },
  { title: "The C4 model", url: "https://c4model.com/", tags: ["c4", "diagram", "architecture", "design"] },
  { title: "SRE Book", url: "https://sre.google/sre-book/table-of-contents/", tags: ["sre", "reliability", "slo", "incident", "error", "budget"] },
  { title: "Cloud Native Computing Foundation", url: "https://www.cncf.io/", tags: ["cloud", "native", "container", "kubernetes", "platform"] },
  { title: "Martin Fowler", url: "https://martinfowler.com/", tags: ["design", "architecture", "refactoring", "agile", "ddd"] },
];

function hashText(text) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) {
    h = (h * 31 + text.charCodeAt(i)) >>> 0;
  }
  return h;
}

function pickLinks(lessonId, lesson, moduleTitle, usedTriplets) {
  const text = [
    lessonId,
    moduleTitle || "",
    lesson.overview || "",
    ...(lesson.concepts || []),
    ...(lesson.pitfalls || []),
  ].join(" ").toLowerCase();

  const referenceUrls = new Set((lesson.references || []).map((entry) => entry?.[1]).filter(Boolean));

  const scored = linkCatalog
    .filter((item) => !referenceUrls.has(item.url))
    .map((item) => {
      const score = item.tags.reduce((acc, tag) => acc + (text.includes(tag) ? 1 : 0), 0);
      return { ...item, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.title.localeCompare(b.title);
    });

  const chosen = [];
  for (const item of scored) {
    if (item.score <= 0) continue;
    chosen.push([item.title, item.url]);
    if (chosen.length >= 5) break;
  }

  if (chosen.length < 5) {
    const remaining = scored.filter((item) => !chosen.some((entry) => entry[1] === item.url));
    const seed = hashText(lessonId);
    for (let i = 0; i < remaining.length && chosen.length < 5; i += 1) {
      const item = remaining[(seed + i) % remaining.length];
      if (!chosen.some((entry) => entry[1] === item.url)) {
        chosen.push([item.title, item.url]);
      }
    }
  }

  const pool = chosen.slice(0, 5);
  if (pool.length <= 3) {
    const direct = pool.slice(0, 3);
    usedTriplets.add(direct.map((item) => item[1]).join("|"));
    return direct;
  }

  const seed = hashText(lessonId);
  const combos = [];
  for (let i = 0; i < pool.length; i += 1) {
    for (let j = i + 1; j < pool.length; j += 1) {
      for (let k = j + 1; k < pool.length; k += 1) {
        const triplet = [pool[i], pool[j], pool[k]];
        const key = triplet.map((item) => item[1]).join("|");
        combos.push({ triplet, key });
      }
    }
  }

  combos.sort((a, b) => a.key.localeCompare(b.key));
  for (let offset = 0; offset < combos.length; offset += 1) {
    const candidate = combos[(seed + offset) % combos.length];
    if (!usedTriplets.has(candidate.key)) {
      usedTriplets.add(candidate.key);
      return candidate.triplet;
    }
  }

  const fallback = combos[seed % combos.length];
  usedTriplets.add(fallback.key);
  return fallback.triplet;
}

for (const pathId of targetPaths) {
  const lessonsPath = path.join(root, "src", "data", "lessons", `${pathId}.json`);
  const syllabusPath = path.join(root, "src", "data", "syllabus.json");
  const lessons = JSON.parse(await readFile(lessonsPath, "utf8"));
  const syllabus = JSON.parse(await readFile(syllabusPath, "utf8"));
  const pathObj = syllabus.paths.find((entry) => entry.id === pathId);
  const moduleByLessonId = new Map();

  const slugify = (text) => text.toLowerCase().replace(/c#/gi, "csharp").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  for (const milestone of pathObj.milestones) {
    for (const module of milestone.modules) {
      for (const topic of module.topics || []) {
        moduleByLessonId.set(slugify(topic), module.title);
      }
    }
  }

  const usedTriplets = new Set();
  for (const [lessonId, lesson] of Object.entries(lessons)) {
    if (!lesson.explore) {
      lesson.explore = { terms: [lessonId], links: [] };
    }
    const moduleTitle = moduleByLessonId.get(lessonId) || "module";
    lesson.explore.links = pickLinks(lessonId, lesson, moduleTitle, usedTriplets);
  }

  await writeFile(lessonsPath, `${JSON.stringify(lessons, null, 2)}\n`, "utf8");
}

console.log("Refreshed explore links for practical-ai and production-agentic.");
