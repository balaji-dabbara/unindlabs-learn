---
contentType: lesson
lessonId: lesson-components-props-and-state
pathId: path-2
moduleId: module-react-with-typescript
title: 'Components, props & state'
objectives:
  - Function components and props
  - 'State with `useState`, and lifting state up'
  - Rendering lists with keys
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Components, props & state

Module: [React with TypeScript](../modules/module-react-with-typescript.md)

React builds interfaces from components that receive props and manage state. Thinking in components keeps complex screens manageable.

## Key concepts

- Function components and props
- State with `useState`, and lifting state up
- Rendering lists with keys

## Try it

Build typed `EventList`, `EventCard` and `BookingForm` components. Lift the selected event into a parent so both list and form use it.

## Common mistakes

- Copying props into state and letting them drift
- Using array indexes as keys for lists that change

## Check your understanding

1. When should state be lifted up?
2. Why do list items need stable keys?

## Learn more from official sources

- [Learn React (react.dev)](https://react.dev/learn)

Next: the module lab, [Booking front end](../exercises/exercise-react-with-typescript.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/components-props-and-state>
