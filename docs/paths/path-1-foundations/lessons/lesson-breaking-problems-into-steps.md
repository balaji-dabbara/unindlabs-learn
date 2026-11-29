---
contentType: lesson
lessonId: lesson-breaking-problems-into-steps
pathId: path-1
moduleId: module-problem-solving
title: Breaking problems into steps
objectives:
  - Split a problem into smaller problems you can solve one at a time
  - Order the steps so each one builds on the last
  - Solve and test each step before moving on
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Breaking problems into steps

Module: [Problem solving](../modules/module-problem-solving.md)

_Where this fits: Milestone 1 gave you the big picture and your tools. Milestone 2 turns you into someone who solves problems with code, and that starts before any code: breaking a problem into steps._

Big problems feel impossible until you break them into small steps. Decomposition is the most important skill a developer has.

## Key concepts

- Split a problem into smaller problems you can solve one at a time
- Order the steps so each one builds on the last
- Solve and test each step before moving on

## Diagram

**Decomposing a problem.** A big problem becomes manageable when it is split into small steps you can solve and test one at a time.

```mermaid
flowchart TB
  big["Make a revision timetable"]
  s1["List the subjects"]
  s2["Get the exam dates"]
  s3["Count the days left"]
  s4["Share the days<br/>between subjects"]
  s5["Print the timetable"]
  big --> s1
  big --> s2
  big --> s3
  big --> s4
  big --> s5
  class big service
  class s1,s2,s3,s4,s5 client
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

### Ordering food, step by step

Even “order food” is many steps: find restaurants near you, show their menus, build a basket, check the address, take payment, send the order to the restaurant and track delivery. Each step can be built and tested on its own.

## Try it

Break ‘make a timetable for exam revision’ into at least six steps, in order, small enough to code one at a time.

## Common mistakes

- Trying to solve everything at once
- Steps so big they hide the hard parts

## Check your understanding

1. What is decomposition?
2. How do you know a step is small enough?

## Learn more from official sources

- [Get started with C# (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/)

## Explore further

**Computational thinking in four moves**

| Move | Question to ask | Example: splitting a restaurant bill |
| --- | --- | --- |
| Decomposition | What smaller problems is this made of? | Read the total, read the people, divide, round |
| Pattern recognition | Have I solved something like this before? | It is like averaging marks |
| Abstraction | What details can I ignore? | The dish names do not matter |
| Algorithm | What exact steps, in what order? | The numbered steps you will code |

**Words to search for:** decomposition, algorithm, computational thinking, divide and conquer, edge case, requirements, abstraction.

**Further reading:**

- [Computational thinking (BBC Bitesize)](https://www.bbc.co.uk/bitesize/guides/zp92mp3/revision/1)
- [Algorithm (Wikipedia)](https://en.wikipedia.org/wiki/Algorithm)
- [How to solve it: Polya’s problem-solving method (Wikipedia)](https://en.wikipedia.org/wiki/How_to_Solve_It)

Next: the module lab, [Plan before you code](../exercises/exercise-problem-solving.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/breaking-problems-into-steps>
