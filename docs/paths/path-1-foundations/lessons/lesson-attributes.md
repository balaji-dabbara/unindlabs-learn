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
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Attributes

Module: [Data modelling](../modules/module-data-modelling.md)

_Where this fits: Entities say what you store things about. Attributes say what you store about each one, and where each fact belongs._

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

## In the real world

_Real products are simplified here to show the idea._

### Attributes of a book

Each attribute becomes a column with a type.

```sql
CREATE TABLE book (
    id             INTEGER PRIMARY KEY,
    title          TEXT NOT NULL,
    author         TEXT NOT NULL,
    isbn           TEXT UNIQUE,
    published_year INTEGER
);
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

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
