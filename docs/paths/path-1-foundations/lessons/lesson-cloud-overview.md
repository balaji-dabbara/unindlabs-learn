---
contentType: lesson
lessonId: lesson-cloud-overview
pathId: path-1
moduleId: module-how-software-works
title: Cloud overview
objectives:
  - 'Cloud providers rent compute, storage and databases on demand'
  - You can scale up for busy times and down when it is quiet
  - Managed services take over work such as backups and patching
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Cloud overview

Module: [How software works](../modules/module-how-software-works.md)

_Where this fits: Backends, databases and services all need computers to run on. Today those computers are usually in the cloud, which is where this lesson takes you._

The cloud means running software on computers in someone else’s data centre, paying for what you use. Most modern applications are hosted in the cloud rather than on servers a company owns.

## Key concepts

- Cloud providers rent compute, storage and databases on demand
- You can scale up for busy times and down when it is quiet
- Managed services take over work such as backups and patching

## Diagram

**Your app in the cloud.** Users reach your app over the internet. The cloud provider runs the servers, storage and database, and scales them when demand grows.

```mermaid
flowchart LR
  users(["Users"])
  internet["Internet"]
  subgraph cloud["Cloud provider data centre"]
    app["App servers<br/>scale up or down"]
    db[("Managed database<br/>automatic backups")]
    files[("File storage")]
  end
  users --> internet --> app
  app --> db
  app --> files
  class users user
  class internet external
  class app service
  class db,files data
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

### The three big clouds

Microsoft Azure, Amazon Web Services (AWS) and Google Cloud all rent the same building blocks: virtual machines, app hosting, databases, storage and AI services. Azure App Service, AWS Elastic Beanstalk and Google App Engine all host web apps without you managing servers.

### Results day on a college portal

A results website is quiet all year and then overloaded for a day. On a cloud platform it can scale out to many servers for results day and back down afterwards, so the college pays for the busy day only.

## Try it

Find three services Microsoft Azure offers and write in one sentence what each would do for a student app.

## Common mistakes

- Assuming the cloud is free or always cheaper
- Thinking cloud servers never fail

## Check your understanding

1. What does ‘paying for what you use’ mean for a small app?
2. Name one job a managed database does for you.

## Learn more from official sources

- [What is cloud computing? (Microsoft Azure)](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-cloud-computing)

## Explore further

**The same building blocks on the three largest clouds**

| Need | Microsoft Azure | Amazon Web Services | Google Cloud |
| --- | --- | --- | --- |
| Run a web app without managing servers | App Service | Elastic Beanstalk or App Runner | Cloud Run or App Engine |
| Run code on an event | Azure Functions | AWS Lambda | Cloud Run functions |
| Virtual machines | Virtual Machines | EC2 | Compute Engine |
| Store files | Blob Storage | S3 | Cloud Storage |
| Managed SQL database | Azure SQL Database | RDS | Cloud SQL |

**Words to search for:** IaaS, PaaS, SaaS, serverless, region and availability zone, scalability, pay-as-you-go, shared responsibility model.

**Further reading:**

- [What is cloud computing? (AWS)](https://aws.amazon.com/what-is-cloud-computing/)
- [What is cloud computing? (Google Cloud)](https://cloud.google.com/learn/what-is-cloud-computing)
- [Types of cloud computing: IaaS, PaaS, SaaS (Azure)](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-iaas)
- [Shared responsibility in the cloud (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility)

Next: the module lab, [Map an app you use](../exercises/exercise-how-software-works.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/cloud-overview>
