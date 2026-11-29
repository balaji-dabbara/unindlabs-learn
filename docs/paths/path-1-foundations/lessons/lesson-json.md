---
contentType: lesson
lessonId: lesson-json
pathId: path-1
moduleId: module-api-basics
title: JSON
objectives:
  - 'Objects, arrays, strings, numbers, booleans and null'
  - Serialising C# objects to JSON and back with `System.Text.Json`
  - Validating JSON input instead of trusting it
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: JSON

Module: [API basics](../modules/module-api-basics.md)

JSON is the most common format for sending data between APIs and apps. It is plain text that both people and programs can read.

## Key concepts

- Objects, arrays, strings, numbers, booleans and null
- Serialising C# objects to JSON and back with `System.Text.Json`
- Validating JSON input instead of trusting it

## Try it

Write a C# record for a note, serialise a list of notes to JSON, save it to a file, then read it back and print it. Break the file on purpose and handle the error.

## Common mistakes

- Assuming incoming JSON has every field you expect
- Mixing up naming styles, such as `firstName` and `FirstName`

## Check your understanding

1. What JSON types are there?
2. What should your program do with invalid JSON?

## Learn more from official sources

- [Learn web development (MDN Web Docs)](https://developer.mozilla.org/en-US/docs/Learn_web_development)

Next: the module lab, [Notes API](../exercises/exercise-api-basics.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/json>
