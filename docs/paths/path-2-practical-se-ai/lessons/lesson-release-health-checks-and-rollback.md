---
contentType: lesson
lessonId: lesson-release-health-checks-and-rollback
pathId: path-2
moduleId: module-cloud-basics-on-azure
title: Release health checks and rollback
objectives:
  - Readiness and health checks answer different operational questions
  - Use post-deploy smoke checks and user-impact signals to decide whether to promote or roll back
  - App Service deployment slots and backward-compatible database changes reduce recovery risk
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Release health checks and rollback

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

_Where this fits: After tracing requests in Application Insights, use health signals to decide whether a release is safe to promote and how to recover if it is not._

A deployment is not successful just because the pipeline completed. Health signals, smoke tests, a defined rollback trigger and a tested recovery path limit the impact of a faulty release.

## Key concepts

- Readiness and health checks answer different operational questions
- Use post-deploy smoke checks and user-impact signals to decide whether to promote or roll back
- App Service deployment slots and backward-compatible database changes reduce recovery risk

## Diagram

**Release Health Checks and Rollback.** A failing staging smoke check blocks promotion; rollback is verified against user health signals

```mermaid
stateDiagram-v2
[*] --> Candidate
Candidate --> Staging: Deploy version
Staging --> Validating: Run health and booking smoke checks
Validating --> Approved: Signals pass
Validating --> Blocked: Health or journey fails
Approved --> Production: Human approval and promote
Production --> Monitoring: Check user-impact signals
Monitoring --> Healthy: Signals remain within target
Monitoring --> Rollback: Regression crosses trigger
Rollback --> Previous: Restore last known healthy version
Previous --> Verified: Repeat health and smoke checks
Blocked --> Previous: Keep production unchanged
Verified --> [*]
Healthy --> [*]
```

## In the real world

_Real products are simplified here to show the idea._

### A failed staging health check

A new events API release returns successful HTTP responses but its booking smoke test cannot reserve a seat. The pipeline blocks promotion, switches traffic back to the last known healthy slot and verifies a fresh booking before the team investigates the defect.

## Try it

Deploy a known-good version to staging, then introduce a deliberate safe failure in a test deployment. Make the health or smoke check fail, block production promotion, roll back to the known-good version and verify the booking journey and telemetry recover.

## Common mistakes

- Treating a green deployment command as proof that users can complete the main journey
- Rolling back application code while assuming a destructive database migration can also be reversed safely

## Check your understanding

1. What evidence should trigger a rollback rather than continued promotion?
2. Why should database changes be backward-compatible across an application rollback?

## Learn more from official sources

- [Use deployment slots (Azure App Service)](https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots)
- [Reliability design principles (Azure Well-Architected Framework)](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)

## Explore further

**Words to search for:** Azure App Service deployment slots, readiness and liveness probes, smoke testing deployment, backward-compatible database migrations, release health indicators, rollback decision thresholds.

**Further reading:**

- [Azure deployment slots best practices](https://learn.microsoft.com/en-us/azure/app-service/deploy-best-practices)
- [Safe deployment practices (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/framework/devops/safe-deployments)
- [Health checks in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks)

Next: the module lab, [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/release-health-checks-and-rollback>
