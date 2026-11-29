---
contentType: lesson
lessonId: lesson-tables
pathId: path-1
moduleId: module-relational-databases
title: Tables
objectives:
  - A table has named columns with data types
  - Each table describes one kind of thing
  - Tables are created with `CREATE TABLE`
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Tables

Module: [Relational databases](../modules/module-relational-databases.md)

_Where this fits: Milestone 2 kept data inside your program, which disappears when it stops. Milestone 3 stores data so it lasts and can be shared, starting with database tables._

A relational database stores data in tables, each about one kind of thing, such as students or books. Tables are the foundation of almost every business application.

## Key concepts

- A table has named columns with data types
- Each table describes one kind of thing
- Tables are created with `CREATE TABLE`

## Diagram

**A table.** A table describes one kind of thing. Its columns have names and data types.

```mermaid
erDiagram
  STUDENT {
    int id PK
    string name
    string email
    date joined_on
  }
```

## In the real world

_Real products are simplified here to show the idea._

### A table in SQL

Every table has columns with names and types.

```sql
CREATE TABLE student (
    id        INTEGER PRIMARY KEY,
    name      TEXT NOT NULL,
    email     TEXT UNIQUE,
    joined_on TEXT
);
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

### Tables everywhere

An online shop keeps tables for customers, products and orders. A bank keeps tables for accounts and transactions.

## Try it

Create a SQLite table for students with an id, name and email, and list its structure.

## Common mistakes

- One huge table for everything
- Choosing text for every column

## Check your understanding

1. What does a table describe?
2. Why give each column a data type?

## Learn more from official sources

- [CREATE TABLE (SQLite)](https://www.sqlite.org/lang_createtable.html)

## Explore further

**Popular relational databases**

| Database | Known for | Managed in the cloud as |
| --- | --- | --- |
| SQLite | A single file, no server; great for learning and apps | Not usually hosted; embedded in the app |
| PostgreSQL | Open source, feature-rich | Azure Database for PostgreSQL, Amazon RDS, Cloud SQL |
| SQL Server | Common with .NET in enterprises | Azure SQL Database, Amazon RDS |
| MySQL | Widely used for web apps | Azure Database for MySQL, Amazon RDS, Cloud SQL |

**Words to search for:** relational database, schema, column data type, DDL (data definition language), RDBMS, normalisation, migration.

**Further reading:**

- [What is a relational database? (Google Cloud)](https://cloud.google.com/learn/what-is-a-relational-database)
- [Datatypes in SQLite](https://www.sqlite.org/datatype3.html)
- [DB Browser for SQLite](https://sqlitebrowser.org/)

Next: the module lab, [First database](../exercises/exercise-relational-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/tables>
