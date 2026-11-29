import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const syllabusPath = path.join(root, "src", "data", "syllabus.json");

const referenceCatalog = [
  { title: "Microsoft Learn", url: "https://learn.microsoft.com/", tags: ["general", "microsoft", "engineering"] },
  { title: ".NET documentation", url: "https://learn.microsoft.com/en-us/dotnet/", tags: ["dotnet", "c#", "csharp", "asp.net", "api", "backend"] },
  { title: "C# documentation", url: "https://learn.microsoft.com/en-us/dotnet/csharp/", tags: ["c#", "csharp", "linq", "async", "oop"] },
  { title: "ASP.NET Core documentation", url: "https://learn.microsoft.com/en-us/aspnet/core/", tags: ["asp.net", "api", "http", "web", "signalr", "auth"] },
  { title: "Entity Framework Core", url: "https://learn.microsoft.com/en-us/ef/core/", tags: ["entity framework", "ef", "database", "sql", "migration"] },
  { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/", tags: ["typescript", "react", "frontend", "javascript"] },
  { title: "React documentation", url: "https://react.dev/", tags: ["react", "components", "state", "frontend", "ui"] },
  { title: "Git documentation", url: "https://git-scm.com/doc", tags: ["git", "branch", "merge", "collaboration"] },
  { title: "GitHub Docs", url: "https://docs.github.com/", tags: ["github", "pull request", "code review", "actions", "ci"] },
  { title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions", tags: ["github actions", "ci", "pipeline", "cd"] },
  { title: "xUnit documentation", url: "https://xunit.net/docs/getting-started/v2/getting-started", tags: ["xunit", "test", "testing", "unit", "integration"] },
  { title: "Azure App Service documentation", url: "https://learn.microsoft.com/en-us/azure/app-service/", tags: ["azure", "app service", "deploy", "deployment", "web"] },
  { title: "Azure Monitor documentation", url: "https://learn.microsoft.com/en-us/azure/azure-monitor/", tags: ["monitor", "logging", "metrics", "observability", "alert"] },
  { title: "Azure OpenAI Service docs", url: "https://learn.microsoft.com/en-us/azure/ai-services/openai/", tags: ["azure openai", "llm", "rag", "embedding", "agent"] },
  { title: "Azure AI Search documentation", url: "https://learn.microsoft.com/en-us/azure/search/", tags: ["search", "retrieval", "rag", "embedding", "index"] },
  { title: "Model Context Protocol", url: "https://modelcontextprotocol.io/", tags: ["mcp", "tool", "agent", "protocol", "integration"] },
  { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", tags: ["security", "threat", "injection", "vulnerability", "secure"] },
  { title: "Microsoft Entra ID documentation", url: "https://learn.microsoft.com/en-us/entra/identity/", tags: ["entra", "identity", "auth", "access", "authorization"] },
  { title: "Azure Key Vault documentation", url: "https://learn.microsoft.com/en-us/azure/key-vault/", tags: ["key vault", "secret", "security", "identity"] },
  { title: "Docker Docs", url: "https://docs.docker.com/", tags: ["docker", "container", "image"] },
  { title: "Kubernetes documentation", url: "https://kubernetes.io/docs/home/", tags: ["kubernetes", "aks", "orchestration", "container"] },
  { title: "Azure Kubernetes Service docs", url: "https://learn.microsoft.com/en-us/azure/aks/", tags: ["aks", "kubernetes", "azure", "container"] },
  { title: "Azure Bicep documentation", url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/", tags: ["bicep", "iac", "infrastructure", "deployment"] },
  { title: "OpenTelemetry documentation", url: "https://opentelemetry.io/docs/", tags: ["telemetry", "tracing", "observability", "instrumentation"] },
  { title: "Azure Load Testing docs", url: "https://learn.microsoft.com/en-us/azure/load-testing/", tags: ["load", "testing", "performance", "capacity"] },
  { title: "SRE Book", url: "https://sre.google/sre-book/table-of-contents/", tags: ["sre", "slo", "incident", "error budget", "reliability"] },
  { title: "Architecture Decision Records", url: "https://adr.github.io/", tags: ["adr", "architecture", "decision", "design"] },
  { title: "The C4 model", url: "https://c4model.com/", tags: ["c4", "architecture", "diagram", "design"] }
];

function hashText(text) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 33 + text.charCodeAt(i)) >>> 0;
  return h;
}

function pickExtraReference(lessonId, lesson) {
  const existingUrls = new Set((lesson.references || []).map((entry) => entry?.[1]).filter(Boolean));
  const text = [
    lessonId,
    lesson.overview || "",
    ...(lesson.concepts || []),
    ...(lesson.pitfalls || []),
    ...(lesson.check || []),
  ].join(" ").toLowerCase();

  const scored = referenceCatalog
    .filter((item) => !existingUrls.has(item.url))
    .map((item) => ({
      ...item,
      score: item.tags.reduce((acc, tag) => acc + (text.includes(tag) ? 1 : 0), 0),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.title.localeCompare(b.title);
    });

  const top = scored.filter((item) => item.score > 0);
  if (top.length > 0) {
    const pick = top[hashText(lessonId) % top.length];
    return [pick.title, pick.url];
  }

  const fallback = scored[hashText(lessonId) % scored.length] || referenceCatalog[0];
  return [fallback.title, fallback.url];
}

function ensurePathSetup(syllabus, pathId, setup) {
  const pathObj = syllabus.paths.find((entry) => entry.id === pathId);
  if (!pathObj.setup || !Array.isArray(pathObj.setup.items) || pathObj.setup.items.length === 0) {
    pathObj.setup = setup;
  }
}

const path2Setup = {
  intro: "Set up these tools before Path 2 starts. This ensures your machine can build full-stack applications, run tests and deploy to Azure without setup blockers during labs.",
  items: [
    {
      id: "nodejs",
      title: "Node.js 20 LTS",
      why: "Path 2 uses React, TypeScript and npm scripts for frontend and automation work.",
      required: true,
      links: [
        ["Download Node.js", "https://nodejs.org/en/download"],
        ["Install Node.js on Windows/macOS/Linux", "https://nodejs.org/en/about/previous-releases"],
        ["npm documentation", "https://docs.npmjs.com/"]
      ],
      steps: [
        "Install Node.js 20 LTS from nodejs.org.",
        "On Windows you can use `winget install OpenJS.NodeJS.LTS`; on macOS you can use `brew install node@20`.",
        "Reopen the terminal and confirm npm is available."
      ],
      verify: "node --version"
    },
    {
      id: "dotnet-10-sdk",
      title: ".NET SDK 10",
      why: "Path 2 backend labs and API projects run on modern .NET and C#.",
      required: true,
      links: [
        ["Download .NET", "https://dotnet.microsoft.com/en-us/download"],
        ["Install .NET on Windows", "https://learn.microsoft.com/en-us/dotnet/core/install/windows"],
        ["Install .NET on macOS", "https://learn.microsoft.com/en-us/dotnet/core/install/macos"]
      ],
      steps: [
        "Install the .NET 10 SDK (SDK, not runtime-only).",
        "Close and reopen the terminal.",
        "Run a quick check by creating and running a console app."
      ],
      verify: "dotnet --version"
    },
    {
      id: "azure-cli",
      title: "Azure CLI",
      why: "Path 2 includes cloud deployment, configuration and monitoring on Azure.",
      required: true,
      links: [
        ["Install Azure CLI", "https://learn.microsoft.com/en-us/cli/azure/install-azure-cli"],
        ["Azure CLI overview", "https://learn.microsoft.com/en-us/cli/azure/what-is-azure-cli"],
        ["Create an Azure free account", "https://azure.microsoft.com/en-us/free/"]
      ],
      steps: [
        "Install Azure CLI using the official install guide.",
        "Sign in with `az login`.",
        "Select the right subscription if you have more than one."
      ],
      verify: "az --version"
    },
    {
      id: "sql-server-tools",
      title: "SQL tooling",
      why: "Path 2 database modules require querying relational databases and validating schema changes.",
      required: true,
      links: [
        ["Azure Data Studio", "https://learn.microsoft.com/en-us/azure-data-studio/download-azure-data-studio"],
        ["SQL Server tools", "https://learn.microsoft.com/en-us/sql/tools/overview-sql-tools"],
        ["SQL basics on Microsoft Learn", "https://learn.microsoft.com/en-us/training/paths/get-started-querying-with-transact-sql/"]
      ],
      steps: [
        "Install Azure Data Studio or your preferred SQL client.",
        "Install SQL extensions if prompted.",
        "Connect to a sample SQL database and run a basic SELECT query."
      ],
      verify: "Open your SQL client and run: SELECT 1;"
    },
    {
      id: "github-copilot-or-agent",
      title: "AI coding assistant",
      why: "Path 2 includes AI-assisted development, coding-agent workflows and MCP basics.",
      required: true,
      links: [
        ["GitHub Copilot", "https://github.com/features/copilot"],
        ["Set up GitHub Copilot", "https://docs.github.com/en/copilot/how-tos/set-up/set-up-for-self"],
        ["Model Context Protocol", "https://modelcontextprotocol.io/"]
      ],
      steps: [
        "Choose an assistant you will use consistently during Path 2 (for example GitHub Copilot).",
        "Sign in and complete setup in your editor.",
        "Ask a test prompt about your current project and verify response quality."
      ],
      verify: "Ask one coding question in your assistant and confirm you receive a response."
    }
  ]
};

const path3Setup = {
  intro: "Set up these tools before Path 3 starts so you can focus on architecture, reliability and production operations instead of environment troubleshooting.",
  items: [
    {
      id: "docker-desktop",
      title: "Docker Desktop",
      why: "Path 3 covers containers, packaging, local environment parity and deployment workflows.",
      required: true,
      links: [
        ["Docker Desktop download", "https://www.docker.com/products/docker-desktop/"],
        ["Install Docker Desktop", "https://docs.docker.com/desktop/setup/install/windows-install/"],
        ["Docker getting started", "https://docs.docker.com/get-started/"]
      ],
      steps: [
        "Install Docker Desktop for your operating system.",
        "Enable virtualization/WSL integration if prompted.",
        "Start Docker Desktop and confirm daemon is running."
      ],
      verify: "docker --version"
    },
    {
      id: "kubectl",
      title: "kubectl",
      why: "Path 3 includes Kubernetes and AKS basics, so kubectl must be available locally.",
      required: true,
      links: [
        ["Install kubectl", "https://kubernetes.io/docs/tasks/tools/"],
        ["AKS documentation", "https://learn.microsoft.com/en-us/azure/aks/"],
        ["Kubernetes documentation", "https://kubernetes.io/docs/home/"]
      ],
      steps: [
        "Install kubectl using the official Kubernetes install instructions.",
        "Add kubectl to PATH if needed.",
        "Run a client version check in your terminal."
      ],
      verify: "kubectl version --client"
    },
    {
      id: "azure-cli-and-bicep",
      title: "Azure CLI with Bicep",
      why: "Path 3 uses infrastructure-as-code, production deployment patterns and cloud diagnostics on Azure.",
      required: true,
      links: [
        ["Install Azure CLI", "https://learn.microsoft.com/en-us/cli/azure/install-azure-cli"],
        ["Azure Bicep documentation", "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/"],
        ["Install Azure Developer CLI", "https://learn.microsoft.com/en-us/azure/developer/azure-developer-cli/install-azd"]
      ],
      steps: [
        "Install Azure CLI and sign in using `az login`.",
        "Install Bicep support by running `az bicep install`.",
        "Install Azure Developer CLI (azd) for end-to-end environment workflows."
      ],
      verify: "az bicep version"
    },
    {
      id: "observability-stack",
      title: "Observability tooling basics",
      why: "Path 3 lessons on monitoring, tracing and incident response require log and trace visibility.",
      required: true,
      links: [
        ["Azure Monitor docs", "https://learn.microsoft.com/en-us/azure/azure-monitor/"],
        ["OpenTelemetry docs", "https://opentelemetry.io/docs/"],
        ["Application Insights docs", "https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview"]
      ],
      steps: [
        "Install any local viewer/tooling you plan to use for logs and traces.",
        "Read the Azure Monitor and OpenTelemetry quickstarts.",
        "Capture one sample trace from a test app or tutorial."
      ],
      verify: "Open the OpenTelemetry docs quickstart and complete one instrumentation step."
    },
    {
      id: "security-and-testing-tooling",
      title: "Security and load-testing readiness",
      why: "Path 3 includes secure defaults, threat awareness and load/performance testing in production-like conditions.",
      required: true,
      links: [
        ["OWASP Top 10", "https://owasp.org/www-project-top-ten/"],
        ["Azure Load Testing", "https://learn.microsoft.com/en-us/azure/load-testing/"],
        ["SRE Book", "https://sre.google/sre-book/table-of-contents/"]
      ],
      steps: [
        "Review OWASP Top 10 categories relevant to APIs and web apps.",
        "Read Azure Load Testing docs and identify one scenario to benchmark.",
        "Document one reliability target (for example availability or latency) before implementation."
      ],
      verify: "Write a short note with one threat category and one load-test hypothesis for your current project."
    }
  ]
};

const syllabus = JSON.parse(await readFile(syllabusPath, "utf8"));
ensurePathSetup(syllabus, "practical-ai", path2Setup);
ensurePathSetup(syllabus, "production-agentic", path3Setup);

await writeFile(syllabusPath, `${JSON.stringify(syllabus, null, 2)}\n`, "utf8");

const lessonTargets = ["practical-ai", "production-agentic"];
for (const pathId of lessonTargets) {
  const lessonsPath = path.join(root, "src", "data", "lessons", `${pathId}.json`);
  const lessons = JSON.parse(await readFile(lessonsPath, "utf8"));

  for (const [lessonId, lesson] of Object.entries(lessons)) {
    if (!Array.isArray(lesson.references)) lesson.references = [];
    const urlSet = new Set(lesson.references.map((entry) => entry?.[1]).filter(Boolean));

    while (lesson.references.length < 2) {
      const extra = pickExtraReference(lessonId, lesson);
      if (!urlSet.has(extra[1])) {
        lesson.references.push(extra);
        urlSet.add(extra[1]);
      } else {
        break;
      }
    }
  }

  await writeFile(lessonsPath, `${JSON.stringify(lessons, null, 2)}\n`, "utf8");
}

console.log("Added setup guides (Path 2/3) and upgraded references for Path 2/3 lessons.");
