---
contentType: lesson
lessonId: lesson-attributes
pathId: path-1
moduleId: module-data-modelling
title: Attributes
objectives:
  - Choosing a data type for each attribute
  - 'Storing each fact once, in the right entity'
  - 'Separating values, such as first and last name, when you will search by them'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Attributes

Module: [Data modelling](../modules/module-data-modelling.md)

Attributes are the facts you store about each entity, such as a book’s title and author. Each becomes a column.

## Key concepts

- Choosing a data type for each attribute
- Storing each fact once, in the right entity
- Separating values, such as first and last name, when you will search by them

## Diagram

**Attributes of each entity.** Each attribute is stored once, in the entity it describes, with a suitable data type.

```mermaid
erDiagram
  BOOK ||--o{ LOAN : "is lent in"
  MEMBER ||--o{ LOAN : "borrows"
  BOOK {
    int id PK
    string title
    string author
    int published_year
  }
  MEMBER {
    int id PK
    string name
    string email
  }
  LOAN {
    int id PK
    date borrowed_on
    date due_on
    date returned_on
  }
```

## Try it

For books, members and loans, list the attributes with a data type and say which entity owns each one.

## Common mistakes

- Storing a member’s name in the loans table
- Storing dates as text

## Check your understanding

1. What is an attribute?
2. Why store each fact only once?

## Learn more from official sources

- [CREATE TABLE (SQLite)](https://www.sqlite.org/lang_createtable.html)

Next: the module lab, [Model a college library](../exercises/exercise-data-modelling.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/attributes>
