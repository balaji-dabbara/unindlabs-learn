---
contentType: lesson
lessonId: lesson-fetching-data
pathId: path-1
moduleId: module-api-integration
title: Fetching data
objectives:
  - '`fetch` with `async` and `await`'
  - Reading JSON with `response.json()`
  - Showing a loading state while waiting
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Fetching data

Module: [API integration](../modules/module-api-integration.md)

_Where this fits: With developer tools ready to help, you can connect your page to a real API. The first step is fetching data when the page loads._

Pages load data from APIs with `fetch`, then display it. This is how a static page becomes a real application.

## Key concepts

- `fetch` with `async` and `await`
- Reading JSON with `response.json()`
- Showing a loading state while waiting

## Diagram

**Fetching data when the page loads.** The page shows a loading state, calls the API and then renders the data it gets back.

```mermaid
sequenceDiagram
  participant Page
  participant API
  Page->>Page: show Loading…
  Page->>API: fetch GET /api/notes
  API-->>Page: 200 and JSON list
  Page->>Page: response.json()
  Page->>Page: render the notes
```

## In the real world

_Real products are simplified here to show the idea._

### Loading notes with fetch

The page asks the API for data and renders it.

```javascript
async function loadNotes() {
  list.textContent = "Loading…";
  const response = await fetch("/api/notes");
  const notes = await response.json();
  list.replaceChildren(...notes.map((note) => {
    const item = document.createElement("li");
    item.textContent = note.text;
    return item;
  }));
}
```

**Try it yourself:**

1. Open your notes page in the browser (it needs the `#notes` list and `#note-form` from the HTML lesson).
2. Open developer tools with F12 and go to the Console tab.
3. Paste the code and press Enter, or add it in a `<script>` tag at the end of the page.

### Infinite scroll

Instagram and YouTube fetch the next batch of posts or videos as you scroll near the bottom, instead of loading everything at once.

## Try it

Load notes from your API when the page opens and render them as a list, with a ‘Loading…’ message while waiting.

## Common mistakes

- Not waiting for the response before using the data
- Leaving a blank page while data loads

## Check your understanding

1. What does `await` do with `fetch`?
2. Why show a loading state?

## Learn more from official sources

- [Using the Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

## Explore further

**Calling an API from each language**

| Language | Built-in client | Example |
| --- | --- | --- |
| JavaScript | `fetch` | `await fetch("/api/tasks")` |
| C# | `HttpClient` | `await client.GetFromJsonAsync<Task[]>("/api/tasks")` |
| Python | `urllib.request` (or the `requests` package) | `requests.get(url).json()` |
| Java | `HttpClient` | `client.send(request, BodyHandlers.ofString())` |

**Words to search for:** fetch API, promise, async and await, loading state, CORS, caching, axios.

**Further reading:**

- [Fetching data from the server (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests)
- [async function (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function)
- [Cross-Origin Resource Sharing (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

Next: the module lab, [Connect the page to an API](../exercises/exercise-api-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/fetching-data>
