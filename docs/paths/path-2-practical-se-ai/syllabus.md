<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Path 2 Syllabus: Practical Software Engineering & AI

From core software skills to production-ready AI-powered applications.

Learn to build software the way professional teams do, with AI in your toolkit from day one. You strengthen practical engineering depth across C# and .NET, Git, APIs, databases, tests and CI, React with TypeScript, Azure, AI coding assistants and coding agents, LLM features and MCP. Every module ends with a hands-on lab, and you finish as a confident contributor to a real codebase, ready for technical interviews.

## At a glance

- **Who it's for:** Learners who completed Foundations or have equivalent core coding skills
- **Entry:** For learners who have completed Path 1, or can demonstrate equivalent coding fundamentals.
- **Pace:** Milestone-based. You move forward when your work is ready, not when the calendar says so.
- **Format:** Mentor-led batches with weekly code reviews and team sprints

## Before you start

- Completed Path 1, or passed our fundamentals check
- Comfortable writing and debugging basic programs
- Commitment to build and push code every week

## How each module works

Work through the lessons, then finish the module lab. A lab is complete only when every task is done and every acceptance criterion is met, with evidence you can show your mentor. Each milestone ends with a project that a mentor reviews before you move on.

## Milestones

### Milestone 1: Code like a professional

**Goal:** Write well-structured C#, work in Git like a team engineer, and use AI assistants critically from the first day.

**Estimated effort:** about 22 h of lessons and labs, plus the milestone project.

#### Professional C# and .NET (about 5 h 35 min)

This module builds practical confidence in professional c# and .net through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Library domain model", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Object-oriented design (40 min)
- Collections & LINQ (40 min)
- Async & error handling (40 min)
- Data structures & problem solving (20 min)
- Clean, readable code (30 min)

**Module lab: Library domain model**

Model a small domain in idiomatic C# and prove its rules with tests.

Tasks:

1. Model books, members and loans as classes with clear responsibilities.
2. Use LINQ to answer three questions, such as overdue loans, most borrowed books and members with fines.
3. Handle errors consistently, with exceptions or result types.
4. Write unit tests for the rules: loan limits, fines and returns.

Done when:

- Every business rule is covered by a passing test.
- No duplicated logic, and no method longer than about 30 lines.
- The code passes `dotnet format` and builds with no warnings.

Estimated time: about 2 h 45 min. Submit: Code in your repository. Stretch: Load the data asynchronously from a JSON file.

#### Developer tooling (about 5 h 45 min)

This module builds practical confidence in developer tooling through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Script your setup", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Terminal & PowerShell (40 min)
- Visual Studio & VS Code debugging (35 min)
- NuGet & npm (40 min)
- Environment setup & configuration (35 min)

**Module lab: Script your setup**

Make your project easy for a new teammate to run, and debug a real failure.

Tasks:

1. Write a PowerShell script that checks the required tools and versions.
2. Add a NuGet package and use it in the code.
3. Read configuration from `appsettings` and environment variables instead of hard-coded values.
4. Debug a failing test with breakpoints and write down the root cause.

Done when:

- A new teammate can run the script and build the solution using only the README.
- No secrets or machine-specific paths are in the repository.
- The root-cause note explains the bug in two or three sentences.

Estimated time: about 3 h 15 min. Submit: Code in your repository. Stretch: Add a dev container definition so the project opens ready to run.

#### Git & collaboration (about 4 h 45 min)

This module builds practical confidence in git & collaboration through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Team feature branches", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Branching strategies (35 min)
- Pull requests on GitHub (25 min)
- Code review (20 min)
- Resolving conflicts (40 min)

**Module lab: Team feature branches**

Deliver three features in parallel as a team without breaking `main`.

Tasks:

1. In a team of three, each build one feature on a branch and open a pull request.
2. Review two pull requests with actionable comments.
3. Resolve conflicts by rebasing or merging, and keep the history readable.
4. Protect `main` so every change needs a review.

Done when:

- Each pull request has a description, a linked issue and at least one approval.
- `main` builds and passes tests after every merge.
- The history tells the story of each change.

Estimated time: about 2 h 45 min. Submit: Code in your repository. Stretch: Add a CODEOWNERS file.

#### AI-assisted development (about 5 h 55 min)

This module builds practical confidence in ai-assisted development through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Pair with an assistant", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- AI coding assistants in the editor (40 min)
- Prompting and planning tasks (40 min)
- Reviewing AI-generated code (40 min)
- Responsible AI use (40 min)

**Module lab: Pair with an assistant**

Build a feature with an AI assistant and take full responsibility for what you merge.

Tasks:

1. Write a short plan for a small feature from an issue before you prompt.
2. Use an AI assistant in the editor to implement it from your plan.
3. Review the generated code line by line, write tests for it, and fix what is wrong.
4. Record in the pull request what the assistant got right, what it got wrong and what you changed.

Done when:

- The feature is merged with tests that you wrote or checked.
- The pull request names at least one defect you caught in the AI output.
- You can explain all merged code without the assistant.

Estimated time: about 3 h 15 min. Submit: Code in your repository. Stretch: Compare two assistants on the same task and record the differences.

**Milestone project:**

- [Developer command-line tool](projects/project-developer-command-line-tool.md): A command-line tool, version-controlled and reviewed from the first commit

### Milestone 2: Build APIs and data

**Goal:** Design a database and expose it through a well-tested ASP.NET Core API that CI checks on every change.

**Estimated effort:** about 23 h of lessons and labs, plus the milestone project.

#### Databases (about 6 h 45 min)

Start with relational data because API behaviour depends on sound entities, constraints and queries. You will model the booking domain, understand how EF Core maps it, and protect invariants when updates overlap. The schema and migration lab produces the durable foundation for the API module that follows.

Lessons:

- SQL & Azure SQL (35 min)
- Data modelling (40 min)
- Entity Framework Core (35 min)
- Migrations (40 min)
- Transactions & concurrency control (45 min)

**Module lab: Schema and migrations**

Turn your data model into a database that builds itself, protects its data and safely handles simultaneous updates.

Tasks:

1. Design the schema with keys, constraints and indexes.
2. Implement it with Entity Framework Core and migrations.
3. Seed realistic sample data and compare one raw SQL query with its LINQ version.
4. Use a transaction or atomic database operation to prevent concurrent bookings from exceeding available capacity; write a test that reproduces the race.

Done when:

- The database builds from migrations alone and constraints reject invalid data.
- The main list query has no N+1 queries, demonstrated with SQL logs.
- A concurrent booking test proves capacity is never exceeded and losing requests receive a clear conflict response.

Estimated time: about 3 h 30 min. Submit: Code in your repository. Stretch: Write a migration that changes a column without losing data and document its deployment order.

#### Web & APIs with ASP.NET Core (about 5 h 5 min)

This module builds practical confidence in web & apis with asp.net core through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Event booking API", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- How the web works (25 min)
- HTTP & REST (20 min)
- ASP.NET Core Web APIs (45 min)
- Authentication basics (35 min)

**Module lab: Event booking API**

Build an API for events and bookings that stays correct when many users act at once.

Tasks:

1. Build REST endpoints for events and bookings, with input validation.
2. Return problem details and the right status code for every error.
3. Add authentication and authorisation so users can book for themselves while only organisers can manage events.
4. Use the database model and concurrency-safe booking operation from the preceding module.

Done when:

- The OpenAPI document describes every endpoint.
- Booking without signing in returns 401.
- A signed-in user without the required role receives 403, and a user cannot read or change another user's booking.
- An event cannot be overbooked under concurrent requests; a test proves the invariant and conflicting requests return a documented response.

Estimated time: about 3 h. Submit: Code in your repository. Stretch: Add SignalR updates for live seat counts, then verify reconnecting clients receive the current state.

#### Testing & quality (about 6 h 5 min)

This module builds practical confidence in testing & quality through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Test the API", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Unit & integration tests with xUnit (35 min)
- Linting & formatting (40 min)
- Test-driven habits (35 min)
- Front-end and end-to-end testing (45 min)

**Module lab: Test the API**

Prove your API works, and keeps working, with automated tests.

Tasks:

1. Write unit tests for the business rules.
2. Write integration tests that run against a real test database.
3. Build one feature test-first and show the red and green commits.
4. Turn on code analysers and fix every warning.
5. Write React component tests for booking form validation, loading/error states and accessible user interactions.
6. Write an end-to-end test for a user booking an event, plus a negative case, and run both from one documented command.

Done when:

- Tests cover success and failure for every endpoint.
- API, component and end-to-end tests run with documented commands and isolated test data.
- The end-to-end test proves one successful booking and one rejected or unauthorised journey.
- Zero analyser warnings.

Estimated time: about 3 h 30 min. Submit: Code in your repository. Stretch: Measure coverage and add tests for the weakest area.

#### Continuous integration (about 4 h 45 min)

This module builds practical confidence in continuous integration through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "CI pipeline", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- GitHub Actions basics (40 min)
- Running tests on every pull request (45 min)
- Branch protection & required checks (20 min)

**Module lab: CI pipeline**

Make it impossible to merge code that breaks the build or the tests.

Tasks:

1. Add a GitHub Actions workflow that builds and tests the .NET API and React client on every pull request.
2. Run the browser end-to-end booking journey against an isolated test environment in CI.
3. Make the check required before merging.
4. Break a test on purpose in a pull request and show CI blocking it.
5. Cache dependencies to speed up the run.

Done when:

- Every pull request shows a passing or failing check.
- A pull request with a failing test cannot be merged.
- API, client and browser journey results are visible as required checks before merge.
- The workflow file is readable and commented.

Estimated time: about 3 h. Submit: Code in your repository. Stretch: Publish test results as a summary on the pull request.

**Milestone project:**

- [Tested REST API with CI](projects/project-tested-rest-api-with-ci.md): A REST API backed by a relational database, with automated tests that run in CI on every pull request

### Milestone 3: Ship a full-stack app to Azure

**Goal:** Build a React front end for your API and deploy the whole app to Azure through a pipeline.

**Estimated effort:** about 13 h of lessons and labs, plus the milestone project.

#### React with TypeScript (about 5 h 25 min)

This module builds practical confidence in react with typescript through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Booking front end", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- TypeScript essentials (20 min)
- Components, props & state (40 min)
- Calling APIs & handling errors (45 min)
- Accessibility in practice (40 min)

**Module lab: Booking front end**

Build a typed, accessible React front end for your booking API.

Tasks:

1. Build typed components for the event list, event detail and booking form.
2. Call your API and show loading, empty and error states.
3. Validate the form in the browser and show errors returned by the server.
4. Test the app with the keyboard only and check screen-reader labels.
5. Add component tests for successful booking, client and server validation, and loading/error states.

Done when:

- Strict TypeScript with no `any`.
- Every API state has a visible UI.
- Component tests cover the main booking form states and run in CI.
- The Lighthouse accessibility score is 90 or above.

Estimated time: about 3 h. Submit: Code in your repository. Stretch: Add keyboard-driven browser tests for focus order and screen-reader announcements.

#### Cloud basics on Azure (about 7 h 5 min)

This module builds practical confidence in cloud basics on azure through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Deploy through a pipeline", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Deploying to Azure App Service (35 min)
- Environments & configuration (40 min)
- Deploying from GitHub Actions (35 min)
- Logs & Application Insights (40 min)
- Release health checks and rollback (35 min)

**Module lab: Deploy through a pipeline**

Ship your app to staging and production without any manual steps.

Tasks:

1. Create staging and production environments on Azure App Service.
2. Extend your workflow to deploy to staging on merge and to production after approval.
3. Keep connection strings in app settings, not in code.
4. Use short-lived federated identity where supported; keep cloud credentials out of workflow files and logs.
5. Run a post-deploy health check and smoke test against staging before production approval.
6. Trace one request across the API and a database or AI dependency, and configure and test one actionable failure alert.
7. Rehearse a rollback to the last known healthy release and verify the health check and smoke journey after recovery.

Done when:

- A merge to `main` reaches staging with no manual steps.
- A production deploy needs an approval.
- A failed health or smoke check prevents promotion to production.
- A trace shows the request and a dependency, with sensitive values redacted.
- A tested alert identifies the failed health signal and has a documented response or mentor-sandbox simulation.
- The team demonstrates or simulates a rollback, records the trigger and verifies the recovered release.

Estimated time: about 4 h. Submit: Live demo. Stretch: Add a health-check endpoint and an alert when it fails.

**Milestone project:**

- [Full-stack app on Azure](projects/project-full-stack-app-on-azure.md): A full-stack web application deployed to Azure through a CI/CD pipeline

### Milestone 4: Engineer with AI

**Goal:** Delegate work to coding agents safely, add LLM and RAG features to an app, and connect agents to tools with MCP.

**Estimated effort:** about 13 h of lessons and labs, plus the milestone project.

#### Coding agents (about 3 h 55 min)

This module builds practical confidence in coding agents through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Agent sprint", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Coding agents: GitHub Copilot, Claude Code, OpenAI Codex & Cursor (35 min)
- Delegating a ticket to an agent (20 min)
- Agent instruction files & context (40 min)
- Reviewing agent pull requests (20 min)

**Module lab: Agent sprint**

Delegate real issues to a coding agent and hold its work to the same standard as a teammate’s.

Tasks:

1. Write an AGENTS.md for your repository with build, test and style rules.
2. Delegate two well-scoped issues to a coding agent.
3. Review its pull requests as strictly as a human’s and request changes where needed.
4. Compare quality and defects against one issue you completed yourself.

Done when:

- Agent pull requests are merged only after tests and review pass.
- Review comments show at least one real defect you caught.
- The comparison is backed by evidence from the pull requests, not opinion.

Estimated time: about 2 h. Submit: Written report. Stretch: Give the same issue to a second agent and compare the results.

#### Building with LLMs (about 5 h 10 min)

This module builds practical confidence in building with llms through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Ask your documents", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- How LLMs work (20 min)
- Azure OpenAI APIs & tool calling (35 min)
- Embeddings & Azure AI Search (20 min)
- Intro to RAG (40 min)

**Module lab: Ask your documents**

Build a question-answering feature over your own documents, and measure how good it really is.

Tasks:

1. Index a set of documents with embeddings in Azure AI Search.
2. Build an endpoint that answers questions and cites its sources.
3. Add one tool call, such as looking up a record in your database.
4. Build a test set of 20 questions with expected answers and score your system.
5. Test an unsupported question and a document containing hostile instructions; require abstention or safe handling rather than following retrieved instructions.
6. Apply document access filters before returning retrieval results, and ensure logs exclude prompts, personal data and secrets.

Done when:

- Every answer cites its sources.
- The score on your test set is recorded, and each failure is analysed.
- Unsupported questions are refused and hostile retrieved text cannot trigger an unauthorised tool action.
- A test proves one user's document cannot be retrieved by another user; logs contain no secrets or sensitive prompt text.
- No keys are stored in source code.

Estimated time: about 3 h 15 min. Submit: Code in your repository. Stretch: Compare two chunking strategies on your test set.

#### Intro to MCP (about 3 h 45 min)

This module builds practical confidence in intro to mcp through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Connect an MCP server", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- What MCP is (45 min)
- Connecting an agent to MCP servers (35 min)
- Using MCP tools safely (40 min)

**Module lab: Connect an MCP server**

Give an agent a real tool through MCP, with no more access than it needs.

Tasks:

1. Connect a coding agent to an existing MCP server, such as GitHub or a database.
2. Use it to complete a real task and save the transcript.
3. Review the permissions the server asks for and remove any it does not need.
4. Write down what could go wrong if the agent misused the tool.

Done when:

- The task is completed through MCP, with the transcript as evidence.
- Permissions are least-privilege and documented.
- At least two risks are listed, each with a mitigation.

Estimated time: about 1 h 45 min. Submit: Written notes. Stretch: Write a small MCP server with one read-only tool.

**Milestone project:**

- [RAG assistant over your own documents](projects/project-rag-assistant-over-your-own-documents.md): A RAG assistant that answers questions over your own documents using Azure OpenAI

### Milestone 5: Explore platforms

**Goal:** Understand how mobile apps, extensions and AI apps are built, and ship a first build on the platform track you choose.

**Estimated effort:** about 5 h 20 min of lessons and labs, plus the milestone project.

#### Introduction to platforms (about 5 h 20 min)

This module builds practical confidence in introduction to platforms through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "First build on your track", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Track A: Android with Kotlin & Jetpack Compose (40 min)
- Track B: iOS with Swift & SwiftUI (needs a Mac) (40 min)
- Track C: Browser & VS Code extensions (35 min)
- A first look at ChatGPT, Claude & Teams apps (40 min)

**Module lab: First build on your track**

Choose one platform track and ship a small build that uses your own API.

Tasks:

1. Choose one track and set up its tools.
2. Build a small app or extension that calls your own API.
3. Handle offline and error states.
4. Package it so your mentor can install and try it.

Done when:

- Your mentor installs and uses it from your instructions alone.
- Errors are handled with clear messages.
- The README explains how the platform differs from the web app you built.

Estimated time: about 2 h 45 min. Submit: Live demo. Stretch: Publish to a test channel, such as internal testing, TestFlight or an unlisted store listing.

**Milestone project:**

- [First build on your platform track](projects/project-first-build-on-your-platform-track.md): A first build on your chosen track: a browser or VS Code extension, or a simple Android or iOS app

### Milestone 6: Deliver as a team: capstone (capstone)

**Goal:** Plan, build and demo a real product with your team, and get ready to explain your work in interviews.

**Estimated effort:** about 8 h 40 min of lessons and labs, plus the capstone project.

#### Project execution (about 4 h 35 min)

This module builds practical confidence in project execution through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Sprint zero", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Agile sprints (40 min)
- Issue tracking (30 min)
- Estimation (35 min)
- Demos & retrospectives (35 min)

**Module lab: Sprint zero**

Set your team up to deliver the capstone in sprints, the way client teams work.

Tasks:

1. Write the product brief and a prioritised backlog with acceptance criteria.
2. Estimate the first sprint and assign an owner to each item.
3. Set up the repository, CI, environments and a definition of done.
4. Run sprint planning and record the decisions.

Done when:

- Every backlog item is small enough to finish in one sprint.
- The definition of done includes tests, review and deployment.
- Your mentor approves the sprint plan.

Estimated time: about 2 h 15 min. Submit: Written report. Stretch: Set up a project board with automation for issue status.

#### Interview readiness (about 4 h 5 min)

This module builds practical confidence in interview readiness through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Mock interview loop", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Data structures & algorithms practice (20 min)
- Complexity analysis (Big O) (20 min)
- System design basics for interviews (20 min)
- Explaining your projects (30 min)
- Mock technical interviews (35 min)

**Module lab: Mock interview loop**

Practise the technical interview the way employers run it, and act on the feedback.

Tasks:

1. Solve five problems on arrays, hash maps, trees or graphs, stating the time and space complexity of each.
2. Explain a design for a small system, such as a URL shortener, on a whiteboard.
3. Prepare a short walkthrough of your capstone, including one trade-off you made.
4. Take a mock interview with a mentor and act on the feedback.

Done when:

- Solutions are correct, tested and state their complexity.
- Mock interview feedback is recorded with an action for each point.
- Your walkthrough is short, clear and names your own contribution.

Estimated time: about 2 h. Submit: Presentation. Stretch: Do a second mock interview with a different mentor.

**Capstone project:**

[Deployed full-stack product with an AI feature](capstone/capstone-deployed-full-stack-product-with-an-ai-feature.md): A scoped, deployed and tested full-stack application with one evaluated AI feature, built by your team from a mentor-approved brief and demonstrated with evidence.

## Outcomes

When you finish, you will be able to:

- Write, debug and structure C# programs with confidence
- Use Git, pull requests and code review as part of a team
- Design a database and expose it through a well-tested API
- Run automated tests in CI on every change
- Deploy a working application to the cloud through a pipeline
- Use AI coding assistants and coding agents such as GitHub Copilot, Claude Code, OpenAI Codex and Cursor productively, and review their output critically
- Add LLM and RAG features to an application and connect agents to tools with MCP
- Explain how mobile apps, extensions and AI plugins are built, and ship a first one
- Solve technical interview problems and explain your own projects clearly

## Skills you will build

- C# & .NET
- Git & code review
- APIs & databases
- Testing & CI
- React & TypeScript
- Azure deployment
- Android & iOS intro
- Extensions
- Interview readiness
- Coding agents
- AI coding assistants
- Azure OpenAI
- RAG
- MCP basics
