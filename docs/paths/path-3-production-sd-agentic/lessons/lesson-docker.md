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
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Docker

Module: [Containers & orchestration](../modules/module-containers-and-orchestration.md)

_Where this fits: This module begins with docker, setting the foundation for everything that follows in containers & orchestration. Focus on understanding the reasoning first, then map each idea to your project work._

Containers package an app with everything it needs to run, so it behaves the same everywhere. Docker is the standard tool for building them.

## Key concepts

- Images, containers and layers
- Multi-stage builds and small images
- Running as a non-root user

## Diagram

**Docker.** Images, containers and layers; Multi-stage builds and small images

```mermaid
flowchart LR
source[Application source] --> build[Build stage with SDK]
build --> publish[Publish self-contained app files]
publish --> runtime[Small runtime image]
runtime --> image[Immutable container image]
image --> container[Running container]
base[Minimal trusted base image] --> runtime
user[Non-root runtime user] --> container
secret[Secret at runtime] -. never baked into .-> image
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

### Real-world example: Docker

In containers & orchestration, teams use docker to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** docker, containers & orchestration, docker best practices, docker design patterns, docker trade-offs, docker implementation checklist.

**Further reading:**

- [Docker Docs](https://docs.docker.com/)
- [Kubernetes documentation](https://kubernetes.io/docs/home/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [Containerise and run](../exercises/exercise-containers-and-orchestration.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/docker>
