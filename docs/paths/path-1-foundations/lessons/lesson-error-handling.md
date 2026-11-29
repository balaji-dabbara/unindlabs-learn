---
contentType: lesson
lessonId: lesson-error-handling
pathId: path-1
moduleId: module-api-integration
title: Error handling
objectives:
  - Checking `response.ok` and the status code
  - Catching network errors with `try` and `catch`
  - Showing errors near where they happened
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Error handling

Module: [API integration](../modules/module-api-integration.md)

_Where this fits: Fetching and sending work when everything goes right. Real networks fail, and this lesson makes your page handle that gracefully._

Networks fail and servers return errors. Good front ends show clear messages instead of breaking or showing nothing.

## Key concepts

- Checking `response.ok` and the status code
- Catching network errors with `try` and `catch`
- Showing errors near where they happened

## Diagram

**Handling every outcome of a request.** A request can succeed, fail with an error status or fail completely. The page must show something sensible for each.

```mermaid
flowchart TB
  req["fetch the API"]
  network{"Network OK?"}
  status{"response.ok?"}
  success(["Show the data"])
  apiError(["Show the server’s<br/>error message"])
  offline(["Show: cannot reach<br/>the server, try again"])
  req --> network
  network -->|"no"| offline
  network -->|"yes"| status
  status -->|"yes"| success
  status -->|"no"| apiError
  class req client
  class success user
  class apiError,offline external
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

### Handling every outcome

Network failures throw; error statuses do not, so check `response.ok`.

```javascript
try {
  const response = await fetch("/api/notes");
  if (!response.ok) {
    showError(`The server said ${response.status}. Please try again.`);
    return;
  }
  render(await response.json());
} catch {
  showError("Cannot reach the server. Check your connection.");
}
```

**Try it yourself:**

1. Open your notes page in the browser (it needs the `#notes` list and `#note-form` from the HTML lesson).
2. Open developer tools with F12 and go to the Console tab.
3. Paste the code and press Enter, or add it in a `<script>` tag at the end of the page.

### Offline messages in apps you use

WhatsApp shows ‘Waiting for network’ and YouTube shows ‘You’re offline’ instead of a blank screen. That is error handling designed for real users.

## Try it

Stop your API, use the page, and make sure it shows a clear error. Then send invalid data and show the server’s validation message.

## Common mistakes

- Treating every response as success
- Empty `catch` blocks that hide errors

## Check your understanding

1. Why is checking `response.ok` necessary?
2. Where should an error message appear?

## Learn more from official sources

- [HTTP response status codes (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

Next: the module lab, [Connect the page to an API](../exercises/exercise-api-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/error-handling>
