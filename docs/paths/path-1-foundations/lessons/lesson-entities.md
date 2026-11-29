---
contentType: lesson
lessonId: lesson-entities
pathId: path-1
moduleId: module-data-modelling
title: Entities
objectives:
  - Entities usually come from the nouns in the problem
  - Each entity becomes a table
  - 'Events, such as a loan, can be entities too'
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Entities

Module: [Data modelling](../modules/module-data-modelling.md)

_Where this fits: You can now build tables and relationships. Before building, good engineers design the model, which starts with finding the entities in a problem._

Entities are the things your application needs to remember, such as books, members and loans. Finding them is the first step in data modelling.

## Key concepts

- Entities usually come from the nouns in the problem
- Each entity becomes a table
- Events, such as a loan, can be entities too

## Diagram

**Entities in a college library.** Entities come from the nouns in the problem: books, members, and events such as loans.

```mermaid
erDiagram
  MEMBER ||--o{ LOAN : "borrows"
  BOOK ||--o{ LOAN : "is lent in"
  AUTHOR ||--o{ BOOK : "writes"
```

## In the real world

_Real products are simplified here to show the idea._

### Entities in a food delivery app

Reading “customers order dishes from restaurants and partners deliver them” gives the entities: customer, order, dish, restaurant and delivery partner. The order is an event, but it is still an entity.

## Try it

Read a short description of a college library and list every entity you can find. Check each one with a partner.

## Common mistakes

- Missing event entities such as loans or orders
- Turning attributes into entities

## Check your understanding

1. Where do entities usually come from?
2. Why is a loan an entity?

## Learn more from official sources

- [SQL tutorial (PostgreSQL documentation)](https://www.postgresql.org/docs/current/tutorial-sql.html)

## Explore further

**Entities in apps you know**

| App | Main entities |
| --- | --- |
| Food delivery | Customer, Restaurant, MenuItem, Order, Rider |
| Ride hailing | Rider, Driver, Vehicle, Trip, Payment |
| Online shop | Customer, Product, Cart, Order, Review |
| Learning platform | Learner, Path, Lesson, Lab, Submission |

**Words to search for:** entity–relationship (ER) diagram, domain model, noun analysis, entity vs attribute, conceptual vs logical model, Mermaid ER diagram.

**Further reading:**

- [Entity–relationship model (Wikipedia)](https://en.wikipedia.org/wiki/Entity%E2%80%93relationship_model)
- [Mermaid entity relationship diagrams](https://mermaid.js.org/syntax/entityRelationshipDiagram.html)
- [dbdiagram.io: draw database diagrams](https://dbdiagram.io/)

Next: the module lab, [Model a college library](../exercises/exercise-data-modelling.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/entities>
