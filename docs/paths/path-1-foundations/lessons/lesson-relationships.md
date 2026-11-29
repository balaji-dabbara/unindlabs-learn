---
contentType: lesson
lessonId: lesson-relationships
pathId: path-1
moduleId: module-relational-databases
title: Relationships
objectives:
  - 'One-to-many: one course has many lessons'
  - 'Many-to-many: students and courses, through an enrolments table'
  - Foreign keys enforce relationships
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Relationships

Module: [Relational databases](../modules/module-relational-databases.md)

_Where this fits: Foreign keys link one table to another. This lesson uses them to model real relationships, such as students taking courses._

Relationships connect tables, such as students enrolling in courses. Modelling them correctly avoids duplicated and inconsistent data.

## Key concepts

- One-to-many: one course has many lessons
- Many-to-many: students and courses, through an enrolments table
- Foreign keys enforce relationships

## Diagram

**Students and courses.** A many-to-many relationship needs a linking table: one student takes many courses, and one course has many students.

```mermaid
erDiagram
  STUDENT ||--o{ ENROLMENT : "enrols in"
  COURSE ||--o{ ENROLMENT : "has"
  STUDENT {
    int id PK
    string name
  }
  COURSE {
    string code PK
    string title
  }
  ENROLMENT {
    int student_id FK
    string course_code FK
    date enrolled_on
  }
```

## In the real world

_Real products are simplified here to show the idea._

### Students and courses

One student takes many courses and one course has many students, so a linking table holds the pairs.

```sql
SELECT s.name, e.course_code
FROM student s
JOIN enrolment e ON e.student_id = s.id
ORDER BY s.name;
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

### Customers and orders

In an online shop, one customer has many orders, but each order belongs to one customer: a one-to-many relationship.

## Try it

Create students, courses and enrolments tables, and enrol three students on two courses each.

## Common mistakes

- Copying course names into the students table
- Forgetting the linking table for many-to-many

## Check your understanding

1. How do you model a many-to-many relationship?
2. What stops an enrolment for a course that does not exist?

## Learn more from official sources

- [Foreign key support (SQLite)](https://www.sqlite.org/foreignkeys.html)

Next: the module lab, [First database](../exercises/exercise-relational-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/relationships>
