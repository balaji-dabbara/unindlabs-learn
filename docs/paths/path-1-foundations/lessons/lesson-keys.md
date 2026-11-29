---
contentType: lesson
lessonId: lesson-keys
pathId: path-1
moduleId: module-relational-databases
title: Keys
objectives:
  - Primary keys uniquely identify each row
  - Foreign keys point to a primary key in another table
  - Keys stop duplicate and orphaned data
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Keys

Module: [Relational databases](../modules/module-relational-databases.md)

Keys identify rows. A primary key makes each row unique; a foreign key links a row to a row in another table.

## Key concepts

- Primary keys uniquely identify each row
- Foreign keys point to a primary key in another table
- Keys stop duplicate and orphaned data

## Diagram

**Primary and foreign keys.** The primary key makes each row unique. A foreign key in another table points at it.

```mermaid
erDiagram
  STUDENT ||--o{ ENROLMENT : "has"
  STUDENT {
    int id PK
    string name
  }
  ENROLMENT {
    int id PK
    int student_id FK
    string course_code
  }
```

## Try it

Add a primary key to your students table and try inserting two students with the same id. Record the error.

## Common mistakes

- Tables with no primary key
- Using names as keys, which can change or repeat

## Check your understanding

1. What is a primary key for?
2. What does a foreign key link?

## Learn more from official sources

- [Foreign key support (SQLite)](https://www.sqlite.org/foreignkeys.html)

Next: the module lab, [First database](../exercises/exercise-relational-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/keys>
