---
contentType: lesson
lessonId: lesson-sending-data
pathId: path-1
moduleId: module-api-integration
title: Sending data
objectives:
  - 'Sending JSON with `method`, `headers` and `body`'
  - Disabling the button while the request is in progress
  - Updating the page with the server’s response
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Sending data

Module: [API integration](../modules/module-api-integration.md)

_Where this fits: Your page can read data from the API. Next it sends data back, so users can create things, not just view them._

To create or change data, the page sends it to the API, usually as JSON in a POST or PUT request.

## Key concepts

- Sending JSON with `method`, `headers` and `body`
- Disabling the button while the request is in progress
- Updating the page with the server’s response

## Diagram

**Sending a form to the API.** The page sends the form as JSON in a POST request and adds the saved item the server returns.

```mermaid
sequenceDiagram
  actor User
  participant Page
  participant API
  User->>Page: submits the form
  Page->>Page: disable the button
  Page->>API: POST /api/notes with JSON body
  API-->>Page: 201 Created and the saved note
  Page->>Page: add the note, enable the button
```

## In the real world

_Real products are simplified here to show the idea._

### Posting a new note

The body is JSON, and the header says so.

```javascript
const response = await fetch("/api/notes", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: form.note.value }),
});
const saved = await response.json();
```

**Try it yourself:**

1. Open your notes page in the browser (it needs the `#notes` list and `#note-form` from the HTML lesson).
2. Open developer tools with F12 and go to the Console tab.
3. Paste the code and press Enter, or add it in a `<script>` tag at the end of the page.

## Try it

Make your form POST a new note to the API and add the note returned by the server to the list.

## Common mistakes

- Forgetting the `Content-Type: application/json` header
- Letting users click submit many times

## Check your understanding

1. Which header tells the server the body is JSON?
2. Why use the server’s response to update the page?

## Learn more from official sources

- [Using the Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

## Explore further

**Ways a page sends data**

| Way | Body format | Use when |
| --- | --- | --- |
| HTML form submit | `application/x-www-form-urlencoded` | Simple forms with a full page reload |
| `fetch` with JSON | `application/json` | Talking to a JSON API without reloading |
| `fetch` with `FormData` | `multipart/form-data` | Uploading files |

**Words to search for:** POST request, request body, Content-Type: application/json, form submission, FormData, idempotency key, optimistic update.

**Further reading:**

- [Sending form data (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data)
- [FormData (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/FormData)
- [POST method (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST)

Next: the module lab, [Connect the page to an API](../exercises/exercise-api-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/sending-data>
