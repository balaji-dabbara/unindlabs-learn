---
contentType: exercise
exerciseId: exercise-web-and-apis-with-asp-net-core
pathId: path-2
moduleId: module-web-and-apis-with-asp-net-core
title: Event booking API
task: Build an API for events and bookings that stays correct when many users act at once.
acceptanceCriteria:
  - The OpenAPI document describes every endpoint.
  - Booking without signing in returns 401.
  - 'An event cannot be overbooked, even when two clients book at the same moment.'
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Event booking API

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

Build an API for events and bookings that stays correct when many users act at once.

## Tasks

1. Build REST endpoints for events and bookings, with input validation.
2. Return problem details and the right status code for every error.
3. Add authentication so that only signed-in users can book.
4. Push live seat counts to clients with SignalR.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The OpenAPI document describes every endpoint.
- Booking without signing in returns 401.
- An event cannot be overbooked, even when two clients book at the same moment.

## Estimated time

About 3 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add rate limiting to the booking endpoint.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/web-and-apis-with-asp-net-core>
