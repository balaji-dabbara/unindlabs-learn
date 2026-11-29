---
contentType: lesson
lessonId: lesson-typescript-essentials
pathId: path-2
moduleId: module-react-with-typescript
title: TypeScript essentials
objectives:
  - 'Basic types, interfaces and type aliases'
  - Union types and narrowing
  - Strict mode and avoiding `any`
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: TypeScript essentials

Module: [React with TypeScript](../modules/module-react-with-typescript.md)

_Where this fits: This module begins with typescript essentials, setting the foundation for everything that follows in react with typescript. Focus on understanding the reasoning first, then map each idea to your project work._

TypeScript adds types to JavaScript, catching mistakes before the code runs. It makes large front ends safer to change.

## Key concepts

- Basic types, interfaces and type aliases
- Union types and narrowing
- Strict mode and avoiding `any`

## Diagram

**Typescript Essentials.** Basic types, interfaces and type aliases; Union types and narrowing

```mermaid
flowchart LR
value[unknown API value] --> guard{Type guard}
guard -->|string| text[string branch]
guard -->|number| numeric[number branch]
guard -->|null or other| fallback[Handle remaining case]
text --> narrowed[Narrowed union type]
numeric --> narrowed
fallback --> exhaustive[Exhaustive handling]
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

### Representing API outcomes as a discriminated union

A booking request can be `loading`, `confirmed` or `failed`, with each state carrying only the fields it needs. A TypeScript discriminant lets the UI handle each state explicitly, while a runtime response check is still needed because compile-time types do not validate incoming JSON.

## Try it

Define TypeScript types for your API’s event and booking responses, and fix every error strict mode reports in a small module.

## Common mistakes

- Using `any` to silence errors
- Types that do not match what the API really returns

## Check your understanding

1. What does strict mode change?
2. How does narrowing work with a union type?

## Learn more from official sources

- [TypeScript documentation](https://www.typescriptlang.org/docs/)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)

## Explore further

**Words to search for:** typescript essentials, react with typescript, typescript essentials best practices, typescript essentials design patterns, typescript essentials trade-offs, typescript essentials implementation checklist.

**Further reading:**

- [MDN Web Docs](https://developer.mozilla.org/en-US/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)

Next: the module lab, [Booking front end](../exercises/exercise-react-with-typescript.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/typescript-essentials>
