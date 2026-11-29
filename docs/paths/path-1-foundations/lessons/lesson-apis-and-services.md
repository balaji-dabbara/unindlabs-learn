---
contentType: lesson
lessonId: lesson-apis-and-services
pathId: path-1
moduleId: module-how-software-works
title: APIs and services
objectives:
  - An API defines requests a client can make and the responses it gets back
  - A service is a running program that offers an API
  - 'Apps often call external services, such as maps, payments or email'
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: APIs and services

Module: [How software works](../modules/module-how-software-works.md)

_Where this fits: The frontend, backend and database have to talk to each other, and to other companies’ systems too. That conversation happens through APIs, the glue between every layer you just met._

An API is a contract that lets one program ask another for data or actions. Services are programs that offer APIs. They are how frontends, backends and other companies’ systems talk to each other.

## Key concepts

- An API defines requests a client can make and the responses it gets back
- A service is a running program that offers an API
- Apps often call external services, such as maps, payments or email

## Diagram

**Services talking through APIs.** Each service offers an API. The backend calls other services, including external ones, through their APIs.

```mermaid
flowchart LR
  app["Ride-hailing app"]
  api["Backend API"]
  maps["Maps service"]
  pay["Payments service"]
  sms["SMS service"]
  app -->|"book a ride"| api
  api -->|"route and fare"| maps
  api -->|"charge card"| pay
  api -->|"send OTP"| sms
  class app client
  class api service
  class maps,pay,sms external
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

### Paying with UPI in a shopping app

A shopping app does not move money itself. It calls a payment service’s API, the payment service talks to UPI and your bank, and the app gets back a result such as success or failed.

### Calling an API from C#

Programs call APIs over HTTP. This call asks a public API for India’s public holidays and prints the JSON it returns.

```csharp
using var http = new HttpClient();
string json = await http.GetStringAsync(
    "https://date.nager.at/api/v3/PublicHolidays/2026/IN");
Console.WriteLine(json);
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

List three external services a ride-hailing app probably uses, and what it asks each one for.

## Common mistakes

- Thinking APIs are only for the web
- Forgetting that external services can be slow or fail

## Check your understanding

1. What does an API contract describe?
2. Why might an app call an external payments service instead of building its own?

## Learn more from official sources

- [HTTP (MDN Web Docs)](https://developer.mozilla.org/en-US/docs/Web/HTTP)

## Explore further

**Ways services talk to each other**

| Style | How it works | Seen in |
| --- | --- | --- |
| REST over HTTP | Resources at URLs, read and changed with GET, POST, PUT and DELETE | Most public APIs, such as GitHub and payment gateways |
| GraphQL | The client asks for exactly the fields it needs in one query | GitHub’s second API, Shopify |
| gRPC | Fast binary calls between services, defined in a schema | Internal service-to-service calls |
| Webhooks | A service calls your URL when something happens | Payment confirmations, GitHub push events |

**Words to search for:** REST, endpoint, HTTP methods, status codes, JSON, API key, microservice, GraphQL, gRPC, webhook.

**Further reading:**

- [What is an API? (AWS)](https://aws.amazon.com/what-is/api/)
- [Introduction to web APIs (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction)
- [RESTful web API design (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)
- [GraphQL: introduction](https://graphql.org/learn/)

Next: the module lab, [Map an app you use](../exercises/exercise-how-software-works.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/apis-and-services>
