<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Before you start: set up your tools (Path 3)

Set up these tools before Path 3 starts so you can focus on architecture, reliability and production operations instead of environment troubleshooting.

## 1. Docker Desktop (required)

Path 3 covers containers, packaging, local environment parity and deployment workflows.

1. Install Docker Desktop for your operating system.
2. Enable virtualization/WSL integration if prompted.
3. Start Docker Desktop and confirm daemon is running.

**Check it works:** `docker --version`

- [Docker Desktop download](https://www.docker.com/products/docker-desktop/)
- [Install Docker Desktop](https://docs.docker.com/desktop/setup/install/windows-install/)
- [Docker getting started](https://docs.docker.com/get-started/)

## 2. kubectl (required)

Path 3 includes Kubernetes and AKS basics, so kubectl must be available locally.

1. Install kubectl using the official Kubernetes install instructions.
2. Add kubectl to PATH if needed.
3. Run a client version check in your terminal.

**Check it works:** `kubectl version --client`

- [Install kubectl](https://kubernetes.io/docs/tasks/tools/)
- [AKS documentation](https://learn.microsoft.com/en-us/azure/aks/)
- [Kubernetes documentation](https://kubernetes.io/docs/home/)

## 3. Azure CLI with Bicep (required)

Path 3 uses infrastructure-as-code, production deployment patterns and cloud diagnostics on Azure.

1. Install Azure CLI and sign in using `az login`.
2. Install Bicep support by running `az bicep install`.
3. Install Azure Developer CLI (azd) for end-to-end environment workflows.

**Check it works:** `az bicep version`

- [Install Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)
- [Install Azure Developer CLI](https://learn.microsoft.com/en-us/azure/developer/azure-developer-cli/install-azd)

## 4. Observability tooling basics (required)

Path 3 lessons on monitoring, tracing and incident response require log and trace visibility.

1. Install any local viewer/tooling you plan to use for logs and traces.
2. Read the Azure Monitor and OpenTelemetry quickstarts.
3. Capture one sample trace from a test app or tutorial.

**Check it works:** Open the OpenTelemetry docs quickstart and complete one instrumentation step.

- [Azure Monitor docs](https://learn.microsoft.com/en-us/azure/azure-monitor/)
- [OpenTelemetry docs](https://opentelemetry.io/docs/)
- [Application Insights docs](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview)

## 5. Security and load-testing readiness (required)

Path 3 includes secure defaults, threat awareness and load/performance testing in production-like conditions.

1. Review OWASP Top 10 categories relevant to APIs and web apps.
2. Read Azure Load Testing docs and identify one scenario to benchmark.
3. Document one reliability target (for example availability or latency) before implementation.

**Check it works:** Write a short note with one threat category and one load-test hypothesis for your current project.

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Azure Load Testing](https://learn.microsoft.com/en-us/azure/load-testing/)
- [SRE Book](https://sre.google/sre-book/table-of-contents/)

Track your setup on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/setup>
