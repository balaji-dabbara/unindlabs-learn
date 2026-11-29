---
contentType: lesson
lessonId: lesson-insert
pathId: path-1
moduleId: module-sql-fundamentals
title: INSERT
objectives:
  - Listing the columns you are inserting into
  - Inserting several rows at once
  - Parameterised inserts to prevent SQL injection
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: INSERT

Module: [SQL fundamentals](../modules/module-sql-fundamentals.md)

`INSERT` adds new rows to a table. Applications insert data every time a user creates something.

## Key concepts

- Listing the columns you are inserting into
- Inserting several rows at once
- Parameterised inserts to prevent SQL injection

## Diagram

**Inserting a row safely.** The app sends the values as parameters, so user input can never change the SQL itself.

```mermaid
sequenceDiagram
  participant App as C# app
  participant DB as SQLite
  App->>DB: INSERT INTO book (title, author) VALUES (@title, @author)
  App->>DB: @title = Malgudi Days, @author = R. K. Narayan
  DB-->>App: 1 row inserted, new id 11
```

## In the real world

_Real products are simplified here to show the idea._

### Inserting safely from C#

Parameters keep user input separate from the SQL, which prevents SQL injection.

```csharp
using var cmd = connection.CreateCommand();
cmd.CommandText = "INSERT INTO book (title, author) VALUES ($title, $author)";
cmd.Parameters.AddWithValue("$title", title);
cmd.Parameters.AddWithValue("$author", author);
cmd.ExecuteNonQuery();
```

## Try it

Insert ten books with a single statement, then insert one from a C# program using parameters.

## Common mistakes

- Building SQL by joining strings with user input
- Leaving out required columns

## Check your understanding

1. Why list the columns in an insert?
2. How do parameters prevent SQL injection?

## Learn more from official sources

- [INSERT (SQLite)](https://www.sqlite.org/lang_insert.html)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

Next: the module lab, [Query the library](../exercises/exercise-sql-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/insert>
