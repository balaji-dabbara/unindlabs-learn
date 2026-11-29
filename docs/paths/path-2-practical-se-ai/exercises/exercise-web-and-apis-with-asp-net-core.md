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
  - 'A signed-in user without the required role receives 403, and a user cannot read or change another user''s booking.'
  - An event cannot be overbooked under concurrent requests; a test proves the invariant and conflicting requests return a documented response.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Event booking API

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

Build an API for events and bookings that stays correct when many users act at once.

## Tasks

1. Build REST endpoints for events and bookings, with input validation.
2. Return problem details and the right status code for every error.
3. Add authentication and authorisation so users can book for themselves while only organisers can manage events.
4. Use the database model and concurrency-safe booking operation from the preceding module.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The OpenAPI document describes every endpoint.
- Booking without signing in returns 401.
- A signed-in user without the required role receives 403, and a user cannot read or change another user's booking.
- An event cannot be overbooked under concurrent requests; a test proves the invariant and conflicting requests return a documented response.

## Estimated time

About 3 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add SignalR updates for live seat counts, then verify reconnecting clients receive the current state.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/web-and-apis-with-asp-net-core>
