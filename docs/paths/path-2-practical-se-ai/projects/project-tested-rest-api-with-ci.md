---
contentType: project-brief
projectId: project-tested-rest-api-with-ci
pathId: path-2
title: Tested REST API with CI
problemStatement: 'A campus events team needs a reliable booking back end. Build a REST API backed by a relational database, with automated tests that run in CI on every pull request.'
deliverables:
  - An ASP.NET Core Web API with authentication and an OpenAPI document
  - An Entity Framework Core data model with migrations
  - 'Unit, integration and authorisation tests, including a concurrent booking test'
  - A GitHub Actions workflow that runs API tests on every pull request and blocks a failing merge
evaluationCriteria:
  - Booking rules hold under concurrent requests
  - The database builds from migrations alone and constraints reject invalid data
  - Tests distinguish 401 from 403 and prove one user cannot access another user's booking
  - CI blocks merging when a test fails
  - Errors use problem details and the right status codes
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Tested REST API with CI

Milestone project for [Build APIs and data](../milestones/milestone-apis-and-data.md), reviewed by a mentor before you move on.

## Problem

A campus events team needs a reliable booking back end. Build a REST API backed by a relational database, with automated tests that run in CI on every pull request.

## Deliverables

- An ASP.NET Core Web API with authentication and an OpenAPI document
- An Entity Framework Core data model with migrations
- Unit, integration and authorisation tests, including a concurrent booking test
- A GitHub Actions workflow that runs API tests on every pull request and blocks a failing merge

## How it is assessed

- Booking rules hold under concurrent requests
- The database builds from migrations alone and constraints reject invalid data
- Tests distinguish 401 from 403 and prove one user cannot access another user's booking
- CI blocks merging when a test fails
- Errors use problem details and the right status codes

## Modules that prepare you

- [Databases](../modules/module-databases.md), lab [Schema and migrations](../exercises/exercise-databases.md)
- [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md), lab [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md)
- [Testing & quality](../modules/module-testing-and-quality.md), lab [Test the API](../exercises/exercise-testing-and-quality.md)
- [Continuous integration](../modules/module-continuous-integration.md), lab [CI pipeline](../exercises/exercise-continuous-integration.md)
