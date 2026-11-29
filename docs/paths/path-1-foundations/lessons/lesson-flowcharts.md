---
contentType: lesson
lessonId: lesson-flowcharts
pathId: path-1
moduleId: module-problem-solving
title: Flowcharts
objectives:
  - 'Start and end, process boxes and decision diamonds'
  - Arrows show the order of steps
  - Loops appear as arrows that go back to an earlier step
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Flowcharts

Module: [Problem solving](../modules/module-problem-solving.md)

_Where this fits: Pseudocode describes logic in words. Flowcharts draw the same logic, which makes decisions and loops easier to see and discuss._

Flowcharts draw logic as boxes and arrows, which makes decisions and loops easy to see and discuss with others.

## Key concepts

- Start and end, process boxes and decision diamonds
- Arrows show the order of steps
- Loops appear as arrows that go back to an earlier step

## Diagram

**A flowchart with a loop and a decision.** Decisions are diamonds and loops are arrows that go back. This one allows three password attempts.

```mermaid
flowchart TB
  start(["Start"])
  ask["Ask for password"]
  correct{"Correct?"}
  tries{"Tries left?"}
  inside(["Signed in"])
  locked(["Locked out"])
  start --> ask --> correct
  correct -->|"yes"| inside
  correct -->|"no"| tries
  tries -->|"yes"| ask
  tries -->|"no"| locked
  class start,inside,locked user
  class ask client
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

### ATM PIN entry

Cash machines lock a card after a few wrong PIN attempts. That rule is a loop with a decision, exactly what a flowchart shows clearly before anyone writes code.

## Try it

Draw a Mermaid flowchart for ‘keep asking for a password until it is correct, three tries at most’.

## Common mistakes

- Decisions with only one way out
- Flowcharts with no clear end

## Check your understanding

1. What shape shows a decision?
2. How does a loop appear in a flowchart?

## Learn more from official sources

- [Flowchart (Wikipedia)](https://en.wikipedia.org/wiki/Flowchart)
- [Mermaid documentation](https://mermaid.js.org/intro/)

## Explore further

**Flowchart shapes**

| Shape | Means | In Mermaid |
| --- | --- | --- |
| Rounded box | Start or end | `A([Start])` |
| Rectangle | A step | `B[Add the marks]` |
| Diamond | A yes/no decision | `C{Mark ≥ 40?}` |
| Parallelogram | Input or output | `D[/Read a mark/]` |

**Words to search for:** flowchart symbols, decision diamond, terminator, swimlane diagram, UML activity diagram, diagrams as code, Mermaid.

**Further reading:**

- [Mermaid flowchart syntax](https://mermaid.js.org/syntax/flowchart.html)
- [Mermaid Live Editor](https://mermaid.live/)
- [Excalidraw: hand-drawn style diagrams](https://excalidraw.com/)
- [draw.io (diagrams.net)](https://www.drawio.com/)

Next: the module lab, [Plan before you code](../exercises/exercise-problem-solving.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/flowcharts>
