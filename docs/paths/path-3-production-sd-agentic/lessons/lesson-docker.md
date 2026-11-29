---
contentType: lesson
lessonId: lesson-docker
pathId: path-3
moduleId: module-containers-and-orchestration
title: Docker
objectives:
  - 'Images, containers and layers'
  - Multi-stage builds and small images
  - Running as a non-root user
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Docker

Module: [Containers & orchestration](../modules/module-containers-and-orchestration.md)

Containers package an app with everything it needs to run, so it behaves the same everywhere. Docker is the standard tool for building them.

## Key concepts

- Images, containers and layers
- Multi-stage builds and small images
- Running as a non-root user

## Try it

Write a multi-stage Dockerfile for your API that produces a small image running as non-root, and run it with Docker Compose alongside its database.

## Common mistakes

- Huge images full of build tools
- Containers running as root

## Check your understanding

1. Why use a multi-stage build?
2. What is the risk of running as root?

## Learn more from official sources

- [Docker get started](https://docs.docker.com/get-started/)

Next: the module lab, [Containerise and run](../exercises/exercise-containers-and-orchestration.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/docker>
