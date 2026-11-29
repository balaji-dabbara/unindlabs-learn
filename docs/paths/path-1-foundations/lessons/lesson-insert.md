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

_Where this fits: SELECT reads data. INSERT adds it, and this lesson also shows how to do that safely when the values come from users._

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

**Try it yourself:**

1. Create a console app and add the SQLite library: `dotnet add package Microsoft.Data.Sqlite`.
2. Open a connection first: `using var connection = new SqliteConnection("Data Source=library.db"); connection.Open();` (add `using Microsoft.Data.Sqlite;` at the top), and set `title` and `author`.
3. Paste the code, run it with `dotnet run`, then check the row with `sqlite3 library.db "SELECT * FROM book;"`.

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

## Explore further

**Safe and unsafe ways to insert user input**

| Approach | Example | Safe? |
| --- | --- | --- |
| String concatenation | `"... VALUES ('" + name + "')"` | No: SQL injection |
| Parameters in C# | `VALUES ($name)` with `AddWithValue` | Yes |
| Parameters in Python | `cursor.execute("... VALUES (?)", (name,))` | Yes |
| An ORM (EF Core, SQLAlchemy) | `db.Students.Add(student)` | Yes |

**Words to search for:** parameterised query, SQL injection, RETURNING, default values, bulk insert, transaction, upsert.

**Further reading:**

- [SQL Injection Prevention Cheat Sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [sqlite3: placeholders in Python](https://docs.python.org/3/library/sqlite3.html#sqlite3-placeholders)
- [Microsoft.Data.Sqlite overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/standard/data/sqlite/)

Next: the module lab, [Query the library](../exercises/exercise-sql-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/insert>
