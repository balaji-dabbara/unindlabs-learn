---
contentType: lesson
lessonId: lesson-hosting-basics
pathId: path-1
moduleId: module-deployment-concepts
title: Hosting basics
objectives:
  - Your app runs on a server with a public address
  - 'Options include app services, containers and serverless functions'
  - 'Configuration and secrets are set on the host, not in code'
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Hosting basics

Module: [Deployment concepts](../modules/module-deployment-concepts.md)

_Where this fits: With the basics of security covered, your app is ready to leave your laptop. Hosting is where it will run for real users._

Hosting means running your application on a server that users can reach over the internet. Cloud services make this possible without managing hardware.

## Key concepts

- Your app runs on a server with a public address
- Options include app services, containers and serverless functions
- Configuration and secrets are set on the host, not in code

## Diagram

**Where a hosted app runs.** A host runs your app on a server with a public address and gives it its configuration and secrets.

```mermaid
flowchart LR
  users(["Users"])
  dns["yourapp.example.com"]
  host["Host<br/>App Service or container"]
  config[("Configuration<br/>and secrets")]
  db[("Database")]
  users --> dns --> host
  config --> host
  host --> db
  class users user
  class dns external
  class host service
  class config,db data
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

### Where apps are hosted

The same app could run on Azure App Service, AWS Elastic Beanstalk or Google Cloud Run. All three give it a public address, HTTPS and scaling, and differ in pricing and tooling.

### Deploying with the Azure CLI

One command can create and deploy a web app.

```bash
az webapp up --name task-tracker-demo --sku F1
```

**Try it yourself:**

1. Install the Azure CLI and sign in with `az login` (you need an Azure account; students can use Azure for Students).
2. From your web project folder, run the command. It creates the app and deploys your code.
3. Open the URL it prints. Delete the resources afterwards with `az group delete` if you do not need them.

## Try it

Compare Azure App Service and running a container for your task tracker, covering cost, effort and scaling.

## Common mistakes

- Assuming it works in the cloud because it works on your laptop
- Hard-coding local paths and settings

## Check your understanding

1. What does hosting give you?
2. Where should configuration live on a host?

## Learn more from official sources

- [Azure App Service documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/app-service/)

## Explore further

**Where to host what**

| What you built | Azure | AWS | Google Cloud | Others |
| --- | --- | --- | --- | --- |
| Static site | Static Web Apps | S3 with CloudFront, or Amplify | Firebase Hosting | GitHub Pages, Cloudflare Pages |
| Web API | App Service | Elastic Beanstalk or App Runner | Cloud Run | Render, Railway |
| Container | Container Apps | ECS or App Runner | Cloud Run | Fly.io |

**Words to search for:** hosting, domain name, DNS, TLS certificate, static hosting, container, platform as a service (PaaS), free tier.

**Further reading:**

- [What is a domain name? (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)
- [Publishing your website (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website)
- [Azure for students](https://azure.microsoft.com/en-us/free/students)
- [Cloud Run quickstarts (Google Cloud)](https://docs.cloud.google.com/run/docs/quickstarts)

Next: the module lab, [Plan a deployment](../exercises/exercise-deployment-concepts.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/hosting-basics>
