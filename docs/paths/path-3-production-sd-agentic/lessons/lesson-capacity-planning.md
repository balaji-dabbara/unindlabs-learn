---
contentType: lesson
lessonId: lesson-capacity-planning
pathId: path-3
moduleId: module-reliability-engineering
title: Capacity planning
objectives:
  - Forecasting load from data and events
  - Headroom and limits of each component
  - Autoscaling and its limits
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Capacity planning

Module: [Reliability engineering](../modules/module-reliability-engineering.md)

Capacity planning makes sure you have enough resources for expected load, with headroom for peaks, without paying for far more than you need.

## Key concepts

- Forecasting load from data and events
- Headroom and limits of each component
- Autoscaling and its limits

## Try it

Using your load test results, write a capacity plan: current limits, expected peak, headroom and what to do as you approach each limit.

## Common mistakes

- Assuming autoscaling solves everything
- Forgetting limits in downstream services and databases

## Check your understanding

1. What is headroom?
2. Which components limit how far autoscaling helps?

## Learn more from official sources

- [Site Reliability Engineering book](https://sre.google/sre-book/table-of-contents/)

Next: the module lab, [SLOs and load testing](../exercises/exercise-reliability-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/capacity-planning>
