---
contentType: lesson
lessonId: lesson-calling-apis-and-handling-errors
pathId: path-2
moduleId: module-react-with-typescript
title: Calling APIs & handling errors
objectives:
  - Fetching data in effects or with a data library
  - 'Loading, empty, error and success states'
  - Showing server validation errors next to the right field
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Calling APIs & handling errors

Module: [React with TypeScript](../modules/module-react-with-typescript.md)

_Where this fits: After components, props & state, this lesson moves to calling apis & handling errors so you can apply the previous concept with more depth and better engineering judgment._

Front ends must handle slow, failed and empty responses gracefully. Users judge your app by how it behaves when things go wrong.

## Key concepts

- Fetching data in effects or with a data library
- Loading, empty, error and success states
- Showing server validation errors next to the right field

## Diagram

**Calling APIs And Handling Errors.** Fetching data in effects or with a data library; Loading, empty, error and success states

```mermaid
stateDiagram-v2
[*] --> Loading
Loading --> Success: 2xx with data
Loading --> Empty: 2xx with no results
Loading --> Error: network or server failure
Loading --> Invalid: 400 validation details
Invalid --> Loading: user corrects form
Error --> Loading: retry
Success --> Loading: refresh
Empty --> Loading: change filter
```

## In the real world

_Real products are simplified here to show the idea._

### Displaying a booking conflict from the API

A visitor submits a booking after the last seat has been taken. The API returns a conflict response with a safe message; the client maps that response to the booking form, preserves the visitor's other input and offers a refresh rather than showing a blank page or a false confirmation.

## Try it

Connect your components to the API with explicit loading, empty and error states. Simulate a slow network and a server error in the browser and check each state.

## Common mistakes

- Showing a blank screen while loading
- Swallowing errors with an empty `catch`

## Check your understanding

1. Which four states should a data view handle?
2. How should a form show a server validation error?

## Learn more from official sources

- [Learn React (react.dev)](https://react.dev/learn)
- [Using the Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

## Explore further

**Words to search for:** calling apis & handling errors, react with typescript, calling apis & handling errors best practices, calling apis & handling errors design patterns, calling apis & handling errors trade-offs, calling apis & handling errors implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

Next: the module lab, [Booking front end](../exercises/exercise-react-with-typescript.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/calling-apis-and-handling-errors>
