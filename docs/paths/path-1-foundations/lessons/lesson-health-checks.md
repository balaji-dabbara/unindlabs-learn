---
contentType: lesson
lessonId: lesson-health-checks
pathId: path-1
moduleId: module-monitoring-basics
title: Health checks
objectives:
  - A `/health` endpoint that returns healthy or unhealthy
  - Checking dependencies such as the database
  - Platforms poll health checks and act on failures
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Health checks

Module: [Monitoring basics](../modules/module-monitoring-basics.md)

_Where this fits: Logs and error handling tell people about problems. Health checks tell the hosting platform, so it can restart a broken app automatically._

A health check is an endpoint that says whether the app and its dependencies are working. Hosting platforms use it to restart or replace broken instances.

## Key concepts

- A `/health` endpoint that returns healthy or unhealthy
- Checking dependencies such as the database
- Platforms poll health checks and act on failures

## Diagram

**How health checks are used.** The hosting platform keeps calling the health endpoint and restarts the app when it reports a problem.

```mermaid
sequenceDiagram
  participant Platform as Hosting platform
  participant App
  participant DB as Database
  loop every 30 seconds
    Platform->>App: GET /health
    App->>DB: can I connect?
    DB-->>App: yes
    App-->>Platform: Healthy
  end
  Platform->>App: GET /health
  App-->>Platform: Unhealthy, database down
  Platform->>App: restart or alert
```

## In the real world

_Real products are simplified here to show the idea._

### Adding a health check

Hosting platforms call `/health` to decide whether to restart your app.

```csharp
builder.Services.AddHealthChecks();
// ...
app.MapHealthChecks("/health");
```

**Try it yourself:**

1. In a terminal: `dotnet new web -o TryApi`, then `cd TryApi` and `code .`.
2. In `Program.cs`, add `builder.Services.AddHealthChecks();` before `builder.Build()` and `app.MapHealthChecks("/health");` after it. Open `/health` in the browser: it should say Healthy.
3. Run it with `dotnet run` and open the URL it prints, or call it from a `.http` file.

### Health checks on every cloud

Azure App Service, AWS load balancers and Google Cloud Run can all call a health endpoint and stop sending traffic to an instance that reports unhealthy.

## Try it

Add ASP.NET Core health checks with a database check, then stop the database and watch the result change.

## Common mistakes

- Health checks that always say healthy
- Slow health checks that time out

## Check your understanding

1. What does a health check report?
2. Who uses health checks?

## Learn more from official sources

- [Health checks in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks)

## Explore further

**Kinds of health check**

| Check | Answers | Used by |
| --- | --- | --- |
| Liveness | Is the process running? | The platform, to restart a stuck app |
| Readiness | Can it serve requests now (database reachable)? | Load balancers, to send traffic |
| External uptime | Can users reach it from the internet? | Monitoring services and on-call staff |

**Words to search for:** health endpoint, liveness probe, readiness probe, uptime monitoring, dependency check, status page.

**Further reading:**

- [Health Endpoint Monitoring pattern (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/patterns/health-endpoint-monitoring)
- [Liveness, readiness and startup probes (Kubernetes)](https://kubernetes.io/docs/concepts/workloads/pods/probes/)
- [Health check in App Service (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/app-service/monitor-instances-health-check)

Next: the module lab, [Make the app observable](../exercises/exercise-monitoring-basics.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/health-checks>
