<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Path 1 Syllabus: Foundations of Software Engineering

Start from zero and build your first real software projects.

Build strong software foundations before moving into advanced engineering and AI. You learn to program in C#, use Git from the first day, model data, build APIs and web front ends, and learn with AI assistants. Every module ends with a hands-on lab, and every milestone with a project a mentor reviews.

## At a glance

- **Who it's for:** School students, first-year learners and complete beginners
- **Entry:** Open to beginners. No prior coding required.
- **Pace:** Milestone-based. You move forward when your work is ready, not by calendar weeks.
- **Format:** Mentor-led beginner batches with hands-on labs and weekly reviews

## Before you start

- Basic computer skills and a laptop you can install software on
- No prior coding experience needed
- Commitment to practise and build every week

## How each module works

Work through the lessons, then finish the module lab. A lab is complete only when every task is done and every acceptance criterion is met, with evidence you can show your mentor. Each milestone ends with a project that a mentor reviews before you move on.

## Milestones

### Milestone 1: Think like a developer

**Goal:** Break down problems, write clear C# programs that solve them, and keep every change in Git.

#### Developer setup & Git

Lessons:

- Terminal basics
- VS Code and the .NET SDK
- Git basics: commits and history
- Pushing your work to GitHub

**Module lab: Set up your workbench**

Prepare the machine and repository you will use for the whole path, and prove the workflow works end to end.

Tasks:

1. Install the .NET SDK, VS Code and Git, and record each version from the terminal in SETUP.md.
2. Create a GitHub repository with a README and a .gitignore for .NET.
3. Create a console project with `dotnet new console`, run it, and commit it in small commits with clear messages.
4. Push to GitHub and check in the browser that every file you expect is there.

Done when:

- The repository is shared with your mentor and has at least three commits with descriptive messages.
- `dotnet run` works from a fresh clone by following only the README.
- No build output (`bin/`, `obj/`) is committed.

Submit: Code in your repository. Stretch: Add a GitHub profile README that links to this repository.

#### Programming foundations with C#

Lessons:

- How software works
- Variables, types and control flow
- Functions and reusable logic
- Collections: arrays, lists and dictionaries
- Debugging basics

**Module lab: Gradebook calculator**

Write a console program that reads marks for a class and reports results, using functions and collections instead of one long block of code.

Tasks:

1. Read student names and marks from the console until the user enters a blank line.
2. Store them in a list or dictionary and calculate the average, highest and lowest mark.
3. Put each calculation in its own function with a clear name.
4. Reject invalid input (not a number, or outside 0 to 100) with a helpful message instead of crashing.
5. Step through one calculation in the debugger and write down what you observed in NOTES.md.

Done when:

- The program handles empty input, invalid numbers and out-of-range marks without crashing.
- No function is longer than about 25 lines.
- Results are correct for the sample of five students listed in the README.

Submit: Code in your repository. Stretch: Load marks from a CSV file as well as from the console.

#### Learning with AI assistants

Lessons:

- Using AI to explain code
- AI-assisted debugging
- Checking AI answers
- Responsible and honest AI use

**Module lab: Debug with AI, then verify**

Use an AI assistant to understand and fix a broken program, and prove every fix yourself instead of trusting the answer.

Tasks:

1. Run the buggy program your mentor provides and reproduce each failure.
2. Ask an AI assistant to explain the code and suggest causes; record each prompt and answer in AI-LOG.md.
3. Fix each bug yourself, one commit per fix, and confirm the fix by running the program.
4. Mark each AI suggestion as correct, partly correct or wrong, with your reason.

Done when:

- Every bug is fixed and each fix is shown working with sample input.
- AI-LOG.md records at least one suggestion that was wrong or incomplete, and how you found out.
- You can explain every changed line to your mentor without the assistant.

Submit: Written notes. Stretch: Write a short guide for classmates: three prompts that help you learn rather than copy.

**Milestone project:**

- [Student workflow console app](projects/project-student-workflow-console-app.md): A console app in C# that solves a real student workflow problem, kept in Git from the first commit

### Milestone 2: Work with data

**Goal:** Model data in a relational database and expose it through a simple, tested API.

#### Data fundamentals

Lessons:

- Tables and records
- Data modelling basics
- SQL basics
- CRUD operations

**Module lab: Model a college library**

Design and query a small relational database for a college library.

Tasks:

1. Design tables for books, members and loans, with primary and foreign keys.
2. Write the CREATE TABLE script for SQLite and commit it.
3. Insert realistic sample data: at least 10 books, 5 members and 8 loans.
4. Write queries for overdue loans, books never borrowed and loans per member.

Done when:

- The script runs on an empty database without errors.
- Each query returns the expected rows for your sample data, shown in QUERIES.md.
- Foreign keys stop you creating a loan for a book that does not exist.

Submit: Code in your repository. Stretch: Add an index and explain which query it speeds up and why.

#### API basics

Lessons:

- HTTP methods
- JSON
- Building your first endpoint with ASP.NET Core minimal APIs
- Testing an API with an HTTP client

**Module lab: Notes API**

Build a small HTTP API for personal notes, and test every endpoint before anyone else uses it.

Tasks:

1. Create a minimal API with endpoints to list, create, read, update and delete notes.
2. Store notes in SQLite.
3. Return the right status code (200, 201, 400, 404) for each case.
4. Write a `.http` file that calls every endpoint, including the failure cases.

Done when:

- Every endpoint behaves as the README describes.
- Invalid input returns 400 with a clear message, and missing notes return 404.
- Data survives an API restart.

Submit: Code in your repository. Stretch: Add keyword search with a query string parameter.

**Milestone project:**

- [Task-tracker API](projects/project-task-tracker-api.md): A basic task-tracker API with data saved in a relational database

### Milestone 3: Build complete web features

**Goal:** Design a small web application, then connect its UI and API into a working whole.

#### Front-end essentials

Lessons:

- HTML and CSS
- JavaScript basics
- Calling your API from the browser
- Accessibility basics

**Module lab: Notes web page**

Build a web page for your Notes API that everyone can use, including keyboard and screen-reader users.

Tasks:

1. Build an HTML page that lists notes and has a form to add one.
2. Call your API with `fetch` and show loading and error states.
3. Style it with CSS so it works on a phone and on a laptop.
4. Check it using only the keyboard, and with an accessibility checker such as Lighthouse.

Done when:

- Creating, listing and deleting notes works end to end against your API.
- Every form field has a label and the page works without a mouse.
- The Lighthouse accessibility score is 90 or above, with a screenshot in the README.

Submit: Live demo. Stretch: Add edit-in-place for a note.

#### Teamwork on GitHub

Lessons:

- Branches and pull requests
- Code review etiquette
- Resolving simple merge conflicts

**Module lab: Review swap**

Work with a partner through branches and pull requests, the way a real team does.

Tasks:

1. Each of you opens a pull request with a small feature on the other person’s repository.
2. Review your partner’s pull request with at least three specific, kind comments.
3. Answer the review on your own pull request with follow-up commits.
4. Create a merge conflict on purpose, resolve it, and explain the resolution in the pull request.

Done when:

- Two merged pull requests, each with review comments and follow-up commits.
- No direct commits to `main` after the exercise starts.
- Both changes still work after the conflict is resolved.

Submit: Code in your repository. Stretch: Add a pull request template to the repository.

#### Designing a small app

Lessons:

- Sketching client, API and database
- Deciding what goes where
- Writing a simple design note

**Module lab: One-page design note**

Before you build the milestone project, write down how it will work.

Tasks:

1. Draw the browser, API and database and how a request flows between them.
2. List each screen and the API calls it needs.
3. Write the data model and one decision, with the alternative you rejected.
4. Get feedback from your mentor and update the note.

Done when:

- The note fits on one page and someone else could start building from it.
- Every screen maps to at least one API endpoint.
- It records at least one trade-off and why you chose it.

Submit: Written report. Stretch: Add a list of risks and how you would test each one.

**Milestone project:**

- [Task tracker web app](projects/project-task-tracker-web-app.md): A web app that creates, updates and tracks real tasks end to end

### Milestone 4: Ship your first capstone (capstone)

**Goal:** Plan and ship a complete beginner-friendly software product.

#### Capstone execution

Lessons:

- Planning
- Build and testing
- Demo and feedback

**Module lab: Capstone kick-off**

Turn your capstone idea into a plan your team can deliver.

Tasks:

1. Agree a problem statement and three must-have features as a team.
2. Break the work into GitHub issues with acceptance criteria and an owner for each.
3. Set up the shared repository with branch protection and a README.
4. Plan the demo: what you will show and how you will prove it works.

Done when:

- Every must-have feature has at least one issue with acceptance criteria.
- Each team member owns at least one issue.
- Your mentor approves the plan before the build starts.

Submit: Written report. Stretch: Write a test plan that says how each feature will be checked before the demo.

**Capstone project:**

[Beginner-to-builder product](capstone/capstone-beginner-to-builder-product.md): A complete beginner-to-builder capstone where your team ships a working software product with a front end, API, data model and version-controlled workflow.

## Outcomes

When you finish, you will be able to:

- Write clear, readable C# programs and debug them confidently
- Use Git, branches and pull requests in a team workflow from the first day
- Model data in a relational database and build basic APIs on it
- Build accessible front-end pages that work with real backend data
- Use AI assistants to learn and debug, and check their answers
- Plan, design and ship a complete beginner-level project as a team

## Skills you will build

- C# programming
- Git from day one
- SQL fundamentals
- API basics
- Web front end
- AI-assisted debugging
- AI for learning and code explanations
