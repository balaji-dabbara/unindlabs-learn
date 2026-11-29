---
contentType: lesson
lessonId: lesson-frontend-backend-and-database
pathId: path-1
moduleId: module-how-software-works
title: 'Frontend, backend and database'
objectives:
  - The frontend runs on the user’s device and shows the interface
  - The backend runs on servers and enforces business rules
  - The database stores data so it survives restarts and is shared by many users
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Frontend, backend and database

Module: [How software works](../modules/module-how-software-works.md)

_Where this fits: You have seen that an application is several programs working together. The most common way to split those programs is into three layers, and this lesson introduces them._

Most applications have three layers: the frontend people see, the backend that holds the rules, and the database that stores data. Every feature you build touches at least one of them.

## Key concepts

- The frontend runs on the user’s device and shows the interface
- The backend runs on servers and enforces business rules
- The database stores data so it survives restarts and is shared by many users

## Diagram

**The three layers of an application.** The frontend shows the interface, the backend enforces the rules and the database keeps the data. A request passes through all three and back.

```mermaid
flowchart LR
  user(["User"])
  fe["Frontend<br/>browser or phone"]
  be["Backend<br/>rules and logic"]
  db[("Database<br/>stored data")]
  user -->|"tap Order"| fe
  fe -->|"request"| be
  be -->|"save order"| db
  be -.->|"response"| fe
  class user user
  class fe client
  class be service
  class db data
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

### Ordering on Swiggy or Zomato

The frontend is the app showing restaurants and your basket. When you tap Place order, the backend checks prices, the restaurant’s hours and your address, then the database saves the order so the restaurant, the delivery partner and you all see the same thing.

### Amazon product page

The product page you see is the frontend. Prices, stock and delivery dates come from backend services, which read them from databases. If the backend did not check the price, anyone could edit the page in their browser and pay less.

## Try it

For a food delivery app, list what happens in the frontend, the backend and the database when you place an order.

## Common mistakes

- Putting important rules only in the frontend, where users can bypass them
- Assuming the database is just a file

## Check your understanding

1. Which layer should check that an order total is correct?
2. Why do apps need a database instead of keeping data in memory?

## Learn more from official sources

- [Architecture styles (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/)

## Explore further

**Common tech stacks and what each layer uses**

| Stack | Front end | Back end | Database |
| --- | --- | --- | --- |
| .NET (this path) | HTML, CSS, JavaScript or Blazor | C# with ASP.NET Core | SQL Server, PostgreSQL or SQLite |
| MERN | React | Node.js with Express | MongoDB |
| Python web | HTML templates or React | Python with Django or FastAPI | PostgreSQL |
| Java enterprise | Angular or React | Java with Spring Boot | Oracle or PostgreSQL |
| Serverless on a cloud | A static site | Functions (Azure Functions, AWS Lambda) | A managed database (Cosmos DB, DynamoDB) |

**Words to search for:** client–server model, tech stack, full-stack developer, server-side rendering, single-page application, ORM, SQL vs NoSQL, three-tier architecture.

**Further reading:**

- [Client–server overview (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)
- [N-tier architecture style (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier)
- [What is a database? (AWS)](https://aws.amazon.com/what-is/database/)
- [Developer roadmaps: frontend and backend (roadmap.sh)](https://roadmap.sh/)

Next: the module lab, [Map an app you use](../exercises/exercise-how-software-works.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/frontend-backend-and-database>
