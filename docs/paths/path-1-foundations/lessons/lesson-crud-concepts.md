---
contentType: lesson
lessonId: lesson-crud-concepts
pathId: path-1
moduleId: module-sql-fundamentals
title: CRUD concepts
objectives:
  - Create → INSERT → POST
  - Read → SELECT → GET; Update → UPDATE → PUT or PATCH
  - Delete → DELETE → DELETE
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: CRUD concepts

Module: [SQL fundamentals](../modules/module-sql-fundamentals.md)

_Where this fits: You have now used all four SQL statements that change and read data. Together they are called CRUD, and the same four operations appear in every API you will build._

Create, read, update and delete (CRUD) are the four basic things applications do with data. They map directly to SQL statements and API methods.

## Key concepts

- Create → INSERT → POST
- Read → SELECT → GET; Update → UPDATE → PUT or PATCH
- Delete → DELETE → DELETE

## Diagram

**CRUD across the layers.** Each CRUD operation maps to an HTTP method in the API and a SQL statement in the database.

```mermaid
flowchart LR
  c["Create"] --> post["POST /tasks"] --> ins[("INSERT")]
  r["Read"] --> get["GET /tasks"] --> sel[("SELECT")]
  u["Update"] --> put["PUT /tasks/7"] --> upd[("UPDATE")]
  d["Delete"] --> del["DELETE /tasks/7"] --> dele[("DELETE")]
  class c,r,u,d client
  class post,get,put,del service
  class ins,sel,upd,dele data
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

### CRUD in a notes app

Writing a note, opening it, editing it and deleting it in Google Keep or Apple Notes are create, read, update and delete.

```
Create  POST   /notes      INSERT INTO note ...
Read    GET    /notes/7    SELECT ... WHERE id = 7
Update  PUT    /notes/7    UPDATE note ... WHERE id = 7
Delete  DELETE /notes/7    DELETE FROM note WHERE id = 7
```

## Try it

For a task tracker, write each CRUD operation with its SQL statement and its HTTP method in a table.

## Common mistakes

- Using GET for actions that change data
- Forgetting the failure case for each operation

## Check your understanding

1. Which HTTP method creates data?
2. Which SQL statement matches ‘read’?

## Learn more from official sources

- [Minimal APIs overview (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis)

## Explore further

**CRUD in SQL and HTTP**

| Operation | SQL | HTTP | Example route |
| --- | --- | --- | --- |
| Create | `INSERT` | `POST` | `POST /students` |
| Read | `SELECT` | `GET` | `GET /students/42` |
| Update | `UPDATE` | `PUT` or `PATCH` | `PUT /students/42` |
| Delete | `DELETE` | `DELETE` | `DELETE /students/42` |

**Words to search for:** CRUD, REST resource, idempotent, ORM, repository pattern, data access layer.

**Further reading:**

- [Create, read, update and delete (Wikipedia)](https://en.wikipedia.org/wiki/Create,_read,_update_and_delete)
- [Tutorial: create a minimal API with ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api)
- [Entity Framework Core overview (Microsoft Learn)](https://learn.microsoft.com/en-us/ef/core/)

Next: the module lab, [Query the library](../exercises/exercise-sql-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/crud-concepts>
