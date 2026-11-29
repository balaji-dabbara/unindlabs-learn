---
contentType: lesson
lessonId: lesson-errors
pathId: path-1
moduleId: module-monitoring-basics
title: Errors
objectives:
  - Catching errors where you can act on them
  - 'Friendly messages for users, detailed logs for engineers'
  - Never showing stack traces to users
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Errors

Module: [Monitoring basics](../modules/module-monitoring-basics.md)

_Where this fits: Logs record what happened. Good error handling decides what users see when something fails, while the details go to the logs._

Every application has errors. Handling them well means users see a friendly message while engineers get the details.

## Key concepts

- Catching errors where you can act on them
- Friendly messages for users, detailed logs for engineers
- Never showing stack traces to users

## Diagram

**Two audiences for an error.** When something fails, the user sees a friendly message and engineers get the full details in the logs.

```mermaid
flowchart LR
  fail["Database call fails"]
  handler["Error handler"]
  user(["User sees:<br/>Something went wrong,<br/>please try again"])
  logs[("Logs get:<br/>exception, stack trace,<br/>request id")]
  fail --> handler
  handler --> user
  handler --> logs
  class fail external
  class handler service
  class user user
  class logs data
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## In the real world

_Real products are simplified here to show the idea._

### A friendly error page

When a big site fails, you see a friendly page, while engineers see the full details in their logs and dashboards.

```csharp
app.UseExceptionHandler(errorApp => errorApp.Run(async context =>
{
    context.Response.StatusCode = 500;
    await context.Response.WriteAsJsonAsync(new { message = "Something went wrong. Please try again." });
}));
```

**Try it yourself:**

1. In a terminal: `dotnet new web -o TryApi`, then `cd TryApi` and `code .`.
2. In `Program.cs`, add the exception handler after `builder.Build()`, plus an endpoint that throws, such as `app.MapGet("/boom", () => { throw new Exception("Test"); });`. Call `/boom` to see the friendly message.
3. Run it with `dotnet run` and open the URL it prints, or call it from a `.http` file.

## Try it

Make your API return a friendly error for a database failure while logging the full exception, and test it by breaking the connection.

## Common mistakes

- Swallowing errors with an empty `catch`
- Showing internal details to users

## Check your understanding

1. What should users see when an error happens?
2. Where should the error details go?

## Learn more from official sources

- [Handle errors in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling)

## Explore further

**Tracking errors in production**

| Tool | From | Notes |
| --- | --- | --- |
| Application Insights | Azure | Built into Azure Monitor |
| CloudWatch and X-Ray | AWS | Logs, metrics and traces |
| Error Reporting | Google Cloud | Groups similar errors |
| Sentry | Independent | Works with most languages; free tier |

**Words to search for:** exception handling, global error handler, Problem Details, error budget, alerting, Sentry, Application Insights.

**Further reading:**

- [Handle errors in ASP.NET Core APIs (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling-api)
- [Application Insights overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview)
- [Error Handling Cheat Sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html)

Next: the module lab, [Make the app observable](../exercises/exercise-monitoring-basics.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/errors>
