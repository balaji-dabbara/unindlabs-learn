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

#### Professional C# and .NET

Lessons:

- Object-oriented design
- Collections & LINQ
- Async & error handling
- Data structures & problem solving
- Clean, readable code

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

Submit: Code in your repository. Stretch: Load the data asynchronously from a JSON file.

#### Developer tooling

Lessons:

- Terminal & PowerShell
- Visual Studio & VS Code debugging
- NuGet & npm
- Environment setup & configuration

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

Submit: Code in your repository. Stretch: Add a dev container definition so the project opens ready to run.

#### Git & collaboration

Lessons:

- Branching strategies
- Pull requests on GitHub
- Code review
- Resolving conflicts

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

Submit: Code in your repository. Stretch: Add a CODEOWNERS file.

#### AI-assisted development

Lessons:

- AI coding assistants in the editor
- Prompting and planning tasks
- Reviewing AI-generated code
- Responsible AI use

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

Submit: Code in your repository. Stretch: Compare two assistants on the same task and record the differences.

**Milestone project:**

- [Developer command-line tool](projects/project-developer-command-line-tool.md): A command-line tool, version-controlled and reviewed from the first commit

### Milestone 2: Build APIs and data

**Goal:** Design a database and expose it through a well-tested ASP.NET Core API that CI checks on every change.

#### Web & APIs with ASP.NET Core

Lessons:

- How the web works
- HTTP & REST
- ASP.NET Core Web APIs
- Real-time with SignalR
- Authentication basics

**Module lab: Event booking API**

Build an API for events and bookings that stays correct when many users act at once.

Tasks:

1. Build REST endpoints for events and bookings, with input validation.
2. Return problem details and the right status code for every error.
3. Add authentication so that only signed-in users can book.
4. Push live seat counts to clients with SignalR.

Done when:

- The OpenAPI document describes every endpoint.
- Booking without signing in returns 401.
- An event cannot be overbooked, even when two clients book at the same moment.

Submit: Code in your repository. Stretch: Add rate limiting to the booking endpoint.

#### Databases

Lessons:

- SQL & Azure SQL
- Data modelling
- Entity Framework Core
- Migrations

**Module lab: Schema and migrations**

Turn your data model into a database that builds itself and protects its own data.

Tasks:

1. Design the schema with keys, constraints and indexes.
2. Implement it with Entity Framework Core and migrations.
3. Seed realistic sample data.
4. Write one query in raw SQL and compare it with the LINQ version.

Done when:

- The database builds from migrations alone.
- Constraints reject invalid data.
- The main list endpoint has no N+1 queries, shown in the logs.

Submit: Code in your repository. Stretch: Write a migration that changes a column without losing data.

#### Testing & quality

Lessons:

- Unit & integration tests with xUnit
- Linting & formatting
- Test-driven habits

**Module lab: Test the API**

Prove your API works, and keeps working, with automated tests.

Tasks:

1. Write unit tests for the business rules.
2. Write integration tests that run against a real test database.
3. Build one feature test-first and show the red and green commits.
4. Turn on code analysers and fix every warning.

Done when:

- Tests cover success and failure for every endpoint.
- All tests run with one command and need no manual setup.
- Zero analyser warnings.

Submit: Code in your repository. Stretch: Measure coverage and add tests for the weakest area.

#### Continuous integration

Lessons:

- GitHub Actions basics
- Running tests on every pull request
- Branch protection & required checks

**Module lab: CI pipeline**

Make it impossible to merge code that breaks the build or the tests.

Tasks:

1. Add a GitHub Actions workflow that builds, checks formatting and runs tests on every pull request.
2. Make the check required before merging.
3. Break a test on purpose in a pull request and show CI blocking it.
4. Cache dependencies to speed up the run.

Done when:

- Every pull request shows a passing or failing check.
- A pull request with a failing test cannot be merged.
- The workflow file is readable and commented.

Submit: Code in your repository. Stretch: Publish test results as a summary on the pull request.

**Milestone project:**

- [Tested REST API with CI](projects/project-tested-rest-api-with-ci.md): A REST API backed by a relational database, with automated tests that run in CI on every pull request

### Milestone 3: Ship a full-stack app to Azure

**Goal:** Build a React front end for your API and deploy the whole app to Azure through a pipeline.

#### React with TypeScript

Lessons:

- TypeScript essentials
- Components, props & state
- Calling APIs & handling errors
- Accessibility in practice

**Module lab: Booking front end**

Build a typed, accessible React front end for your booking API.

Tasks:

1. Build typed components for the event list, event detail and booking form.
2. Call your API and show loading, empty and error states.
3. Validate the form in the browser and show errors returned by the server.
4. Test the app with the keyboard only and check screen-reader labels.

Done when:

- Strict TypeScript with no `any`.
- Every API state has a visible UI.
- The Lighthouse accessibility score is 90 or above.

Submit: Code in your repository. Stretch: Add component tests for the booking form.

#### Cloud basics on Azure

Lessons:

- Deploying to Azure App Service
- Environments & configuration
- Deploying from GitHub Actions
- Logs & Application Insights

**Module lab: Deploy through a pipeline**

Ship your app to staging and production without any manual steps.

Tasks:

1. Create staging and production environments on Azure App Service.
2. Extend your workflow to deploy to staging on merge and to production after approval.
3. Keep connection strings in app settings, not in code.
4. Send logs and requests to Application Insights and find one real request.

Done when:

- A merge to `main` reaches staging with no manual steps.
- A production deploy needs an approval.
- You can show a request trace in Application Insights.

Submit: Live demo. Stretch: Add a health-check endpoint and an alert when it fails.

**Milestone project:**

- [Full-stack app on Azure](projects/project-full-stack-app-on-azure.md): A full-stack web application deployed to Azure through a CI/CD pipeline

### Milestone 4: Engineer with AI

**Goal:** Delegate work to coding agents safely, add LLM and RAG features to an app, and connect agents to tools with MCP.

#### Coding agents

Lessons:

- Coding agents: GitHub Copilot, Claude Code, OpenAI Codex & Cursor
- Delegating a ticket to an agent
- Agent instruction files & context
- Reviewing agent pull requests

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

Submit: Written report. Stretch: Give the same issue to a second agent and compare the results.

#### Building with LLMs

Lessons:

- How LLMs work
- Azure OpenAI APIs & tool calling
- Embeddings & Azure AI Search
- Intro to RAG

**Module lab: Ask your documents**

Build a question-answering feature over your own documents, and measure how good it really is.

Tasks:

1. Index a set of documents with embeddings in Azure AI Search.
2. Build an endpoint that answers questions and cites its sources.
3. Add one tool call, such as looking up a record in your database.
4. Build a test set of 20 questions with expected answers and score your system.

Done when:

- Every answer cites its sources.
- The score on your test set is recorded, and each failure is analysed.
- No prompts with secrets and no keys are in source code.

Submit: Code in your repository. Stretch: Compare two chunking strategies on your test set.

#### Intro to MCP

Lessons:

- What MCP is
- Connecting an agent to MCP servers
- Using MCP tools safely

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

Submit: Written notes. Stretch: Write a small MCP server with one read-only tool.

**Milestone project:**

- [RAG assistant over your own documents](projects/project-rag-assistant-over-your-own-documents.md): A RAG assistant that answers questions over your own documents using Azure OpenAI

### Milestone 5: Explore platforms

**Goal:** Understand how mobile apps, extensions and AI apps are built, and ship a first build on the platform track you choose.

#### Introduction to platforms

Lessons:

- Track A: Android with Kotlin & Jetpack Compose
- Track B: iOS with Swift & SwiftUI (needs a Mac)
- Track C: Browser & VS Code extensions
- A first look at ChatGPT, Claude & Teams apps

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

Submit: Live demo. Stretch: Publish to a test channel, such as internal testing, TestFlight or an unlisted store listing.

**Milestone project:**

- [First build on your platform track](projects/project-first-build-on-your-platform-track.md): A first build on your chosen track: a browser or VS Code extension, or a simple Android or iOS app

### Milestone 6: Deliver as a team: capstone (capstone)

**Goal:** Plan, build and demo a real product with your team, and get ready to explain your work in interviews.

#### Project execution

Lessons:

- Agile sprints
- Issue tracking
- Estimation
- Demos & retrospectives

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

Submit: Written report. Stretch: Set up a project board with automation for issue status.

#### Interview readiness

Lessons:

- Data structures & algorithms practice
- Complexity analysis (Big O)
- System design basics for interviews
- Explaining your projects
- Mock technical interviews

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

Submit: Presentation. Stretch: Do a second mock interview with a different mentor.

**Capstone project:**

[Deployed full-stack product with an AI feature](capstone/capstone-deployed-full-stack-product-with-an-ai-feature.md): A deployed, tested full-stack application with an AI-powered feature, built by your team from a real brief: planned in sprints, reviewed through pull requests and demonstrated to mentors.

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
