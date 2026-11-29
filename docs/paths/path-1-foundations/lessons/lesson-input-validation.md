---
contentType: lesson
lessonId: lesson-input-validation
pathId: path-1
moduleId: module-security-awareness
title: Input validation
objectives:
  - 'Validate type, length, format and range'
  - Validate on the server even if the browser also checks
  - Return clear 400 errors that say what to fix
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Input validation

Module: [Security awareness](../modules/module-security-awareness.md)

_Where this fits: Authorisation controls who can act. Input validation controls what they can send, because no input can be trusted._

Never trust input from users or other systems. Validating it on the server stops bugs, bad data and many attacks.

## Key concepts

- Validate type, length, format and range
- Validate on the server even if the browser also checks
- Return clear 400 errors that say what to fix

## Diagram

**Validating input on the server.** Every request is checked on the server, even if the browser already checked it, because anyone can bypass the browser.

```mermaid
flowchart LR
  browser["Browser check<br/>helpful, not trusted"]
  attacker(["Someone calling<br/>the API directly"])
  api["API validation<br/>type, length, format, range"]
  ok[("Saved")]
  bad["400 Bad Request<br/>with what to fix"]
  browser --> api
  attacker --> api
  api -->|"valid"| ok
  api -->|"invalid"| bad
  class browser client
  class attacker external
  class api service
  class ok data
  class bad external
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

### Validating on the server

Reject bad input with a clear 400 response.

```csharp
app.MapPost("/api/tasks", (TaskInput input) =>
{
    if (string.IsNullOrWhiteSpace(input.Title) || input.Title.Length > 100)
        return Results.BadRequest("Title is required and must be 100 characters or fewer.");
    // save the task...
    return Results.Created("/api/tasks", input);
});
```

**Try it yourself:**

1. In a terminal: `dotnet new web -o TryApi`, then `cd TryApi` and `code .`.
2. In `Program.cs`, add `record TaskInput(string Title);` at the end of the file and the endpoint above before `app.Run();`. Send it an empty title to see the 400 response.
3. Run it with `dotnet run` and open the URL it prints, or call it from a `.http` file.

## Try it

Add server-side validation to your task API for title length and due date, and test it with invalid requests.

## Common mistakes

- Validating only in the browser
- Error messages that reveal internal details

## Check your understanding

1. Why validate on the server?
2. Name three things to validate about a field.

## Learn more from official sources

- [Input validation cheat sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)

## Explore further

**Where validation happens**

| Layer | Purpose | Can it be skipped by an attacker? |
| --- | --- | --- |
| Browser (HTML `required`, `type`, JavaScript) | Quick feedback for users | Yes |
| API (server code) | The real check | No |
| Database constraints | The last line of defence | No |

**Words to search for:** allow-list validation, server-side validation, client-side validation, sanitisation, output encoding, cross-site scripting (XSS), SQL injection.

**Further reading:**

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Cross Site Scripting Prevention Cheat Sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Client-side form validation (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [Model validation in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/mvc/models/validation)

Next: the module lab, [Secure the task tracker](../exercises/exercise-security-awareness.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/input-validation>
