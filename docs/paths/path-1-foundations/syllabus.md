<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Path 1 Syllabus: Foundations of Software Engineering & AI

Start from zero and deliver a complete software application.

Build software engineering fundamentals, learn modern development workflows, understand how software systems work, and deliver a complete end-to-end application using professional tools and AI assistance. Every module ends with a hands-on lab and every milestone with a mentor-reviewed project.

## At a glance

- **Who it's for:** School students, first-year learners and complete beginners
- **Entry:** Open to beginners. No prior coding required.
- **Pace:** Six milestones, designed for a six-week target cadence in a full-time batch. You still move forward when your work is ready, not by the calendar.
- **Format:** Mentor-led beginner batches with hands-on labs and weekly reviews

## Before you start

- Basic computer skills and a laptop you can install software on
- No prior coding experience needed
- Commitment to practise and build every week

## How each module works

Work through the lessons, then finish the module lab. A lab is complete only when every task is done and every acceptance criterion is met, with evidence you can show your mentor. Each milestone ends with a project that a mentor reviews before you move on.

## Milestones

### Milestone 1: Software engineering foundations

**Goal:** Explain how software is built, deployed and maintained, and set up a professional developer workstation.

**Estimated effort:** about 17 h of lessons and labs, plus the milestone project.

#### How software works (about 2 h 30 min)

Before you write code, it helps to know what you are building. Every app you use, from WhatsApp to IRCTC, is a set of programs working together: a frontend you see, a backend that applies the rules, a database that remembers, and APIs that connect them, usually running in the cloud. In this module you take that apart piece by piece, and in the lab you map how an app you use every day really works.

Lessons:

- Programs and applications (30 min)
- Frontend, backend and database (20 min)
- APIs and services (15 min)
- Cloud overview (25 min)

**Module lab: Map an app you use**

Take an app you use every day and explain how it works as a system of parts.

Tasks:

1. Choose an app you use daily, such as a food delivery or messaging app.
2. Draw its frontend, backend, database and the APIs between them, as a Mermaid flowchart.
3. List three things that happen on the server when you tap one button.
4. Mark which parts you think run in the cloud, and why.

Done when:

- The diagram shows at least a frontend, a backend, a database and one external service.
- Each arrow is labelled with what travels along it, such as a request or data.
- You can explain the diagram to your mentor without notes.

Estimated time: about 1 h. Submit: Written notes. Stretch: Compare your diagram with a classmate’s for a different app and list three differences.

#### Types of applications (about 3 h 25 min)

Software comes in different shapes: console tools, websites, mobile apps, APIs with no screen at all, background services and AI applications. Each shape suits different problems and users, and real products usually combine several. This module tours each type with examples you already use, so that you can choose the right shape for what you build, and in the lab you classify real software yourself.

Lessons:

- Console applications (25 min)
- Web applications (25 min)
- Mobile applications (15 min)
- APIs (35 min)
- Background services (15 min)
- AI applications (30 min)

**Module lab: Classify real software**

Sort real products into application types and explain what each type is good at.

Tasks:

1. List ten pieces of software you have used, from apps to websites to tools.
2. Classify each as console, web, mobile, API, background service or AI application; some may be more than one.
3. For three of them, explain why that type suits the problem.
4. Pick one type you would like to build first and say why.

Done when:

- All ten items are classified with a one-line reason each.
- At least one item combines two or more types, and you explain how.
- The three explanations name a real strength of the type, such as offline use or reach.

Estimated time: about 1 h. Submit: Written notes. Stretch: Find one product that started as one type and later added another, and explain why.

#### Software engineering workflow (about 2 h 45 min)

Professional software is not just written; it is planned, built, tested, deployed and operated, in a cycle that repeats for every feature. Knowing this workflow explains why teams use issues, pull requests, tests and monitoring, the habits you will practise for the rest of the path. In the lab you follow one feature through every stage of its life.

Lessons:

- Plan (25 min)
- Build (25 min)
- Test (15 min)
- Deploy (25 min)
- Operate (15 min)

**Module lab: Trace the lifecycle of a feature**

Follow one small feature through every stage of the software engineering workflow.

Tasks:

1. Pick a small feature, such as ‘reset my password’.
2. Write what happens to it at each stage: plan, build, test, deploy and operate.
3. Name one artefact produced at each stage, such as an issue, a commit or a log.
4. Note what goes wrong if a stage is skipped.

Done when:

- All five stages are covered with a concrete artefact each.
- The ‘skipped stage’ notes describe a realistic failure.
- The write-up fits on one page.

Estimated time: about 1 h. Submit: Written notes. Stretch: Turn your write-up into a Mermaid flowchart with the artefacts on the arrows.

#### Developer setup (about 5 h 35 min)

Every engineer works from a set of tools: a terminal, an editor, language toolkits and version control. In this module you install and learn the ones you will use for the whole path: VS Code, the .NET SDK for C#, Python, Git and GitHub, and the terminal commands that tie them together. By the end of the lab your first C# and Python programs are running and published on GitHub.

Lessons:

- Terminal basics (40 min)
- VS Code (30 min)
- .NET SDK (30 min)
- Python (35 min)
- Git (35 min)
- GitHub (30 min)

**Module lab: Set up your workbench**

Prepare the machine and accounts you will use for the whole path, and prove they work together.

Tasks:

1. Install VS Code, the .NET SDK, Python and Git, and record each version from the terminal in SETUP.md.
2. Create a GitHub account if you do not have one, and set your Git name and email.
3. Create a console project with `dotnet new console`, run it and commit it.
4. Add `hello.py` that prints a greeting, run it with `python hello.py` and commit it.
5. Push both to a new GitHub repository and check every file is there in the browser.

Done when:

- SETUP.md lists the tool versions and the commands you ran.
- `dotnet run` and `python hello.py` work from a fresh clone by following only the README.
- No build output or environments (`bin/`, `obj/`, `.venv/`) are committed.

Estimated time: about 2 h 15 min. Submit: Code in your repository. Stretch: Add a GitHub profile README that links to the repository.

#### Learning with AI (about 2 h 35 min)

AI assistants can make you learn and work much faster, or stop you learning at all, depending on how you use them. This module teaches you to use them as a tutor: try first, ask good prompts, check every answer against real code and official documentation, and stay honest about what you used. In the lab you learn a concept with AI and then prove you understood it.

Lessons:

- Using AI effectively (15 min)
- Prompting basics (20 min)
- Verifying AI output (35 min)
- Responsible AI usage (25 min)

**Module lab: Learn a concept with AI, then prove it**

Use an AI assistant to learn something new, and check every claim it makes.

Tasks:

1. Ask an AI assistant to explain one concept from this milestone, such as what an API is.
2. Improve your prompt twice by adding context and an example, and record all three answers in AI-LOG.md.
3. Check two claims from the answers against official documentation.
4. Write your own explanation in five sentences without the assistant.

Done when:

- AI-LOG.md shows three prompts and how the answers improved.
- At least one claim is confirmed and one is corrected or qualified, with a source link.
- Your own explanation is accurate and in your own words.

Estimated time: about 1 h. Submit: Written notes. Stretch: Write an AI usage note for your repository: tools you use, what you never share and how you check output.

**Milestone project:**

- [Developer workstation and first repository](projects/project-developer-workstation-and-first-repository.md): A complete developer workstation and your first published GitHub repository

### Milestone 2: Think like a developer

**Goal:** Break problems into steps and write, structure and debug C# programs that solve them.

**Estimated effort:** about 14 h of lessons and labs, plus the milestone project.

#### Problem solving (about 2 h 50 min)

Programming is mostly problem solving; the code comes last. In this module you learn to break a problem into small steps, describe it as input, process and output, and plan the logic with pseudocode and flowcharts before you type anything. These habits make every later module easier, and in the lab you plan a real solution entirely on paper.

Lessons:

- Breaking problems into steps (25 min)
- Input, process, output (30 min)
- Pseudocode (25 min)
- Flowcharts (15 min)

**Module lab: Plan before you code**

Solve a real problem on paper first, so that the code becomes the easy part.

Tasks:

1. Choose a problem, such as splitting a restaurant bill between friends.
2. Write its inputs, processing steps and outputs.
3. Write pseudocode for the solution, including what happens with bad input.
4. Draw a Mermaid flowchart of the same logic and walk through it with two test examples.

Done when:

- Inputs, processing and outputs are all listed.
- The pseudocode handles at least one invalid input.
- Both test examples give the expected result when traced through the flowchart.

Estimated time: about 1 h 15 min. Submit: Written notes. Stretch: Ask a classmate to follow your pseudocode by hand and fix any step they misread.

#### Programming fundamentals (about 4 h 35 min)

Variables, data types, conditions, loops and functions are the building blocks of every program, in every language. This module teaches them as ideas first, then shows each one side by side in C#, Java, Python and JavaScript, so you learn what carries across languages and what is only spelling. You write your own code in C#, with Python alongside. In the lab you build a grade calculator in C# that handles bad input without crashing, then port its logic to Python.

Lessons:

- How programming languages differ (30 min)
- Variables (30 min)
- Data types (20 min)
- Conditions (25 min)
- Loops (25 min)
- Functions (25 min)

**Module lab: Grade band calculator**

Turn your planning skills into a working C# program built from small functions, then prove the logic carries over by porting it to Python.

Tasks:

1. Read a mark from 0 to 100 and print a grade band from A to F.
2. Reject invalid input with `int.TryParse` and a helpful message.
3. Repeat until the user types `q`, then print how many marks were entered.
4. Put the grade logic in its own function and call it from the loop.
5. Write the same grade function in Python (`grade.py`), using `try`/`except ValueError` for bad input.

Done when:

- The program never crashes on bad input, in either language.
- Boundary marks (0, 39, 40, 100) give the same, correct bands in C# and in Python.
- No function is longer than about 25 lines.
- The README lists three differences you noticed between the C# and Python versions.

Estimated time: about 2 h. Submit: Code in your repository. Stretch: Add an option to show the average of all marks entered, in both versions.

#### Working with data (about 3 h)

Real programs handle many values at once: a class of students, a basket of items, a list of tasks. Collections such as arrays, lists and dictionaries hold them in every language, and choosing the right one keeps code simple and fast. In this module you learn when to use each and see how C#, Java, Python and JavaScript name and use them. In the lab you build a class marks register in C# that stores, sorts and looks up students.

Lessons:

- Arrays (25 min)
- Lists (25 min)
- Dictionaries (30 min)

**Module lab: Class marks register**

Store and query many values at once using the right collection for each job.

Tasks:

1. Store five students and their marks in a `Dictionary<string, int>`.
2. Keep a `List<string>` of students who need extra help (mark below 40).
3. Print every student sorted by mark, highest first.
4. Look up one student by name, handling a name that does not exist.
5. In the README, add a table naming the equivalent of each collection you used in Java, Python and JavaScript.

Done when:

- Each collection is used for a job it suits, explained in a comment.
- Looking up a missing name prints a clear message instead of crashing.
- Results are correct for the sample data in the README.

Estimated time: about 1 h 40 min. Submit: Code in your repository. Stretch: Load the students from a text file instead of hard-coding them.

#### Debugging fundamentals (about 3 h 25 min)

Every developer writes bugs; good developers find and fix them methodically. This module teaches you to read error messages, use the debugger to see inside a running program, and use AI assistants to suggest causes without trusting them blindly. In the lab you fix a deliberately broken program and explain the root cause of every bug.

Lessons:

- Reading errors (35 min)
- Debugger basics (25 min)
- AI-assisted debugging (25 min)

**Module lab: Fix a broken program**

Find and fix bugs methodically, with the debugger and an AI assistant, and prove each fix.

Tasks:

1. Run the buggy program your mentor provides and reproduce each failure.
2. Read each error message and write down the file, line and what it means.
3. Use breakpoints to find the cause of each bug, then fix it in its own commit.
4. Ask an AI assistant for causes of the hardest bug and record whether it was right.

Done when:

- Every bug is fixed, with one commit per fix.
- NOTES.md explains the root cause of each bug, not just the fix.
- You can explain every changed line without the assistant.

Estimated time: about 2 h. Submit: Code in your repository. Stretch: Write a short guide for classmates: your steps for debugging any program.

**Milestone project:**

- [Student utilities console application](projects/project-student-utilities-console-application.md): A student utilities console application, such as a grade calculator, expense tracker or study planner

### Milestone 3: Building software with data

**Goal:** Design a relational database, query it with SQL and expose it through a simple API.

**Estimated effort:** about 12 h of lessons and labs, plus the milestone project.

#### Relational databases (about 3 h 30 min)

Almost every application stores its important data in a relational database: students and courses, customers and orders, accounts and payments. In this module you learn how tables, rows, keys and relationships keep that data organised and consistent. In the lab you create your first database and see keys reject bad data.

Lessons:

- Tables (25 min)
- Rows (15 min)
- Keys (25 min)
- Relationships (25 min)

**Module lab: First database**

Create a small relational database and see how keys and relationships protect your data.

Tasks:

1. Create SQLite tables for students and courses, each with a primary key.
2. Add an enrolments table that links them with foreign keys.
3. Insert five students, three courses and eight enrolments.
4. Try to enrol a student in a course that does not exist and record what happens.

Done when:

- Every table has a primary key.
- The foreign keys reject the invalid enrolment.
- The script runs on an empty database without errors.

Estimated time: about 2 h. Submit: Code in your repository. Stretch: Draw your tables as a Mermaid ER diagram.

#### Data modelling (about 2 h 10 min)

Before you create tables, you decide what to store and how the pieces relate. That design, the data model, is hard to change once an app has users, so it is worth getting right. This module teaches you to find entities, choose their attributes and add constraints, and in the lab you model a college library on paper and as an ER diagram.

Lessons:

- Entities (15 min)
- Attributes (15 min)
- Constraints (25 min)

**Module lab: Model a college library**

Design the data model for a college library before you build it.

Tasks:

1. Identify the entities: books, members and loans, plus any others you need.
2. List the attributes of each entity with a data type.
3. Add constraints: required fields, unique values and sensible checks.
4. Draw the model as a Mermaid ER diagram and review it with a partner.

Done when:

- Each fact is stored in exactly one place.
- Every constraint has a reason written next to it.
- The ER diagram matches the attribute list.

Estimated time: about 1 h 15 min. Submit: Written report. Stretch: Add a reservations entity and explain how it changes the model.

#### SQL fundamentals (about 3 h 35 min)

SQL is the language for asking questions of a database and changing its data. A handful of statements, SELECT, INSERT, UPDATE and DELETE, cover most of what applications do, and they map directly to the create, read, update and delete operations you will build into APIs. In the lab you answer a librarian’s real questions with queries.

Lessons:

- SELECT (25 min)
- INSERT (15 min)
- UPDATE (15 min)
- DELETE (15 min)
- CRUD concepts (25 min)

**Module lab: Query the library**

Use SQL to answer real questions about the library and change its data safely.

Tasks:

1. Insert realistic sample data: at least 10 books, 5 members and 8 loans.
2. Write SELECT queries for overdue loans, books never borrowed and loans per member.
3. Write an UPDATE that returns a book and a DELETE that removes a cancelled member.
4. Map each statement to the CRUD operation it performs.

Done when:

- Each query returns the expected rows, shown in QUERIES.md.
- Every UPDATE and DELETE has a WHERE clause.
- The CRUD mapping is complete and correct.

Estimated time: about 2 h. Submit: Code in your repository. Stretch: Add an index and explain which query it speeds up.

#### Introduction to APIs (about 2 h 15 min)

APIs are how programs talk to each other, and HTTP is the language most of them speak. Before you build your own API, this module shows you what happens in a request and a response, what status codes mean and how data travels as JSON. In the lab you call a real public API and take its responses apart.

Lessons:

- HTTP (20 min)
- Requests and responses (30 min)
- JSON (25 min)

**Module lab: Inspect a real API**

See HTTP, requests, responses and JSON in action before you build your own API.

Tasks:

1. Call a public API, such as a public holidays API, from a `.http` file or the browser.
2. Record the method, URL, status code and two headers of the response.
3. Copy a JSON response and label each object, array and value type.
4. Make a request that fails and record its status code and body.

Done when:

- Every part of the request and response is labelled correctly.
- The JSON types are all identified.
- The failed request is explained in plain language.

Estimated time: about 1 h. Submit: Written notes. Stretch: Draw the request and response as a Mermaid sequence diagram.

**Milestone projects:**

- [College library database](projects/project-college-library-database.md): A college library database with realistic data and queries
- [Task tracker API with SQLite](projects/project-task-tracker-api-with-sqlite.md): A task tracker API with data saved in SQLite

### Milestone 4: Build web features

**Goal:** Build accessible web pages that send and receive data from your API, and debug them with browser tools.

**Estimated effort:** about 12 h of lessons and labs, plus the milestone project.

#### Front-end foundations (about 3 h 10 min)

The front end is the part of your application that people actually see and use. HTML gives a page its structure, CSS its look and layout, and JavaScript its behaviour. In this module you learn all three together by building a notes page, without any framework, so that you understand what frameworks do for you later.

Lessons:

- HTML (30 min)
- CSS (15 min)
- JavaScript (25 min)

**Module lab: Notes page layout**

Build the structure, style and behaviour of a notes page without any framework.

Tasks:

1. Build a page with a header, a list of notes and a form, using semantic HTML.
2. Style it with CSS so it works on a phone and a laptop.
3. Use JavaScript to add a note to the list without reloading the page.
4. Show how many notes there are, updating as notes are added.

Done when:

- The HTML uses semantic elements and headings in order.
- The layout works at phone and laptop widths.
- Adding notes works without a page reload.

Estimated time: about 2 h. Submit: Code in your repository. Stretch: Let users delete a note, with a confirmation step.

#### Browser developer tools (about 2 h 30 min)

Every browser comes with built-in tools that show you what a page is really doing: its HTML and CSS, every network request and every JavaScript error. Web developers use them all day to find bugs and slow requests. In this module you learn the Elements, Network and Console panels, and in the lab you track down a bug using only these tools.

Lessons:

- Developer tools (20 min)
- Network tab (30 min)
- Console (25 min)

**Module lab: Debug a web page with developer tools**

Use the browser’s own tools to find out why a page is slow or broken.

Tasks:

1. Open developer tools on your notes page and inspect an element’s CSS.
2. Use the Network tab to record every request the page makes, with status and time.
3. Use the Console to run a line of JavaScript against the page.
4. Find and fix one bug your mentor adds to the page, using only developer tools.

Done when:

- Your notes list each request with method, status and time.
- The bug is found with developer tools and fixed in a commit.
- You can explain what the Network tab shows for a failed request.

Estimated time: about 1 h 15 min. Submit: Written notes. Stretch: Throttle the network to a slow 3G profile and note what changes.

#### API integration (about 3 h 5 min)

A web page becomes an application when it loads and saves real data. In this module you connect your page to an API: fetching data when the page opens, sending data from a form, and handling slow and failed requests in a way users understand. In the lab your notes page talks to a real API end to end.

Lessons:

- Fetching data (25 min)
- Sending data (25 min)
- Error handling (30 min)

**Module lab: Connect the page to an API**

Make your page load and save data through a real API, and behave well when it fails.

Tasks:

1. Load notes from your API with `fetch` when the page opens.
2. Send new notes to the API with a POST request from the form.
3. Show a loading state, an empty state and a clear error message.
4. Stop the API and check the page shows the error instead of breaking.

Done when:

- Notes load from and save to the API end to end.
- Every response is checked with `response.ok`.
- Loading, empty and error states are all visible when they happen.

Estimated time: about 1 h 45 min. Submit: Code in your repository. Stretch: Retry a failed request once before showing the error.

#### Accessibility fundamentals (about 2 h 45 min)

Many people use the web with a keyboard, a screen reader or magnification, and many countries require public websites to be accessible. Building accessibility in from the start is far easier than fixing it later. This module covers labels and semantic HTML, keyboard access and colour contrast, and in the lab you test and fix your own page.

Lessons:

- Semantic HTML and labels (25 min)
- Keyboard access (25 min)
- Colour contrast and testing (25 min)

**Module lab: Make the notes page accessible**

Check that everyone can use your page, including keyboard and screen-reader users.

Tasks:

1. Give every form field a label and every button meaningful text.
2. Use the page with only the keyboard and fix anything you cannot reach.
3. Check colour contrast and fix any text that fails.
4. Run Lighthouse’s accessibility check and fix every issue it reports.

Done when:

- The whole page works without a mouse, with visible focus.
- All text meets contrast requirements.
- The Lighthouse accessibility score is 90 or above, with before and after screenshots.

Estimated time: about 1 h 30 min. Submit: Written report. Stretch: Try the page with a screen reader and fix one thing that sounded confusing.

**Milestone projects:**

- [Notes application](projects/project-notes-application.md): A notes application with a web front end and an API
- [Task tracker web interface](projects/project-task-tracker-web-interface.md): A web interface connected to your task tracker API

### Milestone 5: Team software development

**Goal:** Work on shared code through branches, pull requests and reviews, and test and document what you build.

**Estimated effort:** about 12 h of lessons and labs, plus the milestone project.

#### GitHub workflow (about 2 h 55 min)

Professional teams rarely change code alone. They work on branches, propose changes through pull requests and review each other’s work before it reaches the main branch. In this module you learn that workflow on GitHub, and in the lab you swap reviews with a partner, including resolving a merge conflict.

Lessons:

- Branches (30 min)
- Pull requests (20 min)
- Reviews (20 min)

**Module lab: Review swap**

Work with a partner through branches and pull requests, the way a real team does.

Tasks:

1. Each of you opens a pull request with a small feature on the other’s repository.
2. Review your partner’s pull request with at least three specific, kind comments.
3. Answer the review on your own pull request with follow-up commits.
4. Create a merge conflict on purpose, resolve it and explain the resolution in the pull request.

Done when:

- Two merged pull requests, each with review comments and follow-up commits.
- No direct commits to `main` after the exercise starts.
- Both changes still work after the conflict is resolved.

Estimated time: about 1 h 45 min. Submit: Code in your repository. Stretch: Add a pull request template to the repository.

#### Professional engineering (about 2 h 35 min)

Good engineers make their work easy for others to use and continue. That means a README a newcomer can follow, design notes that record decisions, and issues that say clearly what needs doing. In this module you practise all three, and in the lab you make your Task Tracker ready for a new teammate to join.

Lessons:

- Writing READMEs (15 min)
- Design notes (25 min)
- Issue tracking (25 min)

**Module lab: Make your project professional**

Document and organise your Task Tracker so that a new teammate could join tomorrow.

Tasks:

1. Rewrite the README with purpose, setup, usage and how to contribute.
2. Write a one-page design note with a diagram and one decision with its alternative.
3. Create at least five GitHub issues with acceptance criteria for the next improvements.
4. Ask a classmate to set up the project from your README and fix anything that confused them.

Done when:

- A classmate sets up the project from the README alone.
- The design note includes a diagram and a recorded trade-off.
- Every issue has acceptance criteria and a label.

Estimated time: about 1 h 30 min. Submit: Written report. Stretch: Add a CONTRIBUTING.md describing your branch and review rules.

#### AI-assisted development (about 2 h 50 min)

Beyond learning, AI assistants are now part of everyday development: drafting tests, writing documentation and suggesting refactorings. Used well they save time; used carelessly they add bugs. In this module you use them for real engineering tasks while staying responsible for the result, and in the lab you improve your own code with an assistant and record what it got wrong.

Lessons:

- Generating tests with AI (25 min)
- Documentation with AI (15 min)
- Refactoring with AI (25 min)

**Module lab: Improve code with an AI assistant**

Use an AI assistant to test, document and refactor code, and stay responsible for the result.

Tasks:

1. Ask an assistant to suggest unit tests for one function, then fix or remove any that are wrong.
2. Ask it to draft documentation for one module, then correct it against the real code.
3. Ask it to refactor one long method, and check the tests still pass afterwards.
4. Record in the pull request what the assistant got right, wrong and what you changed.

Done when:

- Every generated test passes and checks real behaviour.
- The documentation matches the code exactly.
- The refactored code passes the same tests as before.

Estimated time: about 1 h 45 min. Submit: Code in your repository. Stretch: Compare two assistants on the same refactoring and note the differences.

#### Testing fundamentals (about 3 h 35 min)

Testing is how you prove software works and keep it working as it changes. In this module you learn to write test cases from acceptance criteria, run them by hand, and automate the important ones as unit tests with xUnit. In the lab you test your Task Tracker and add a test for every bug you find.

Lessons:

- Test cases (25 min)
- Manual testing (25 min)
- Basic unit testing (30 min)

**Module lab: Test the task tracker**

Prove your task tracker works, and keeps working, with planned tests.

Tasks:

1. Write test cases for creating, completing and deleting tasks, including invalid input.
2. Run them manually against the API and record the results in a table.
3. Write xUnit tests for at least three business rules.
4. Fix any bug the tests reveal and add a test that would have caught it.

Done when:

- Test cases cover success and failure for each feature.
- The unit tests pass with `dotnet test`.
- Every bug found has a matching test.

Estimated time: about 2 h 15 min. Submit: Code in your repository. Stretch: Run your unit tests automatically on every push with a simple GitHub Actions workflow.

**Milestone projects:**

- [Partner code review exercise](projects/project-partner-code-review-exercise.md): A partner code review exercise on real pull requests
- [Task tracker with a team workflow](projects/project-task-tracker-with-a-team-workflow.md): The task tracker enhanced with a team collaboration workflow

### Milestone 6: Ship software (capstone)

**Goal:** Make your application secure, deployable and observable, then deliver and demo a complete product as a team.

**Estimated effort:** about 11 h of lessons and labs, plus the capstone project.

#### Security awareness (about 3 h 20 min)

Security mistakes in small apps become serious problems in real ones: data leaks, hijacked accounts and stolen keys. This module covers the basics every developer must know: the difference between authentication and authorisation, validating every input on the server, and keeping secrets out of code. In the lab you find and fix these mistakes in your own app.

Lessons:

- Authentication vs authorisation (30 min)
- Input validation (25 min)
- Secrets (25 min)

**Module lab: Secure the task tracker**

Find and fix the most common security mistakes in your own application.

Tasks:

1. Write down who should be able to do what in your app, separating authentication from authorisation.
2. Validate every input on the server and return clear 400 errors.
3. Move every secret, such as a connection string, out of the code into configuration or user secrets.
4. Search your Git history for secrets and record what you found.

Done when:

- Invalid input is rejected on the server, not only in the browser.
- No secrets are in the code or the repository.
- Your notes explain authentication and authorisation with an example from your app.

Estimated time: about 2 h. Submit: Code in your repository. Stretch: Add a simple sign-in so that only signed-in users can delete tasks.

#### Deployment concepts (about 2 h 10 min)

Software is only useful when people can reach it. In this module you learn where applications are hosted, on clouds such as Azure, AWS and Google Cloud, and how CI/CD pipelines build, test and deploy every change automatically. In the lab you plan a deployment and set up a pipeline that tests every push.

Lessons:

- Hosting basics (15 min)
- CI/CD overview (25 min)

**Module lab: Plan a deployment**

Understand where your app would run and how changes would reach it automatically.

Tasks:

1. Compare two ways to host your app, such as a cloud app service and a container, in a short table.
2. Draw the path from a Git push to a running app as a Mermaid flowchart.
3. Write a GitHub Actions workflow that builds and tests the app on every push.
4. List what would need to change for the app to run in the cloud.

Done when:

- The hosting comparison covers cost, effort and scaling.
- The workflow runs and shows a passing check.
- The deployment diagram includes build, test and deploy steps.

Estimated time: about 1 h 30 min. Submit: Written report. Stretch: Deploy the app to a free hosting tier and share the link.

#### Monitoring basics (about 3 h 20 min)

Once software is live, you need to know when something goes wrong before your users tell you. Logs record what happened, good error handling keeps users informed while engineers get the details, and health checks let platforms restart a broken app. In this module you make your app observable, and in the lab you break it on purpose and watch what it reports.

Lessons:

- Logs (30 min)
- Errors (25 min)
- Health checks (25 min)

**Module lab: Make the app observable**

Make your app tell you when something is wrong.

Tasks:

1. Add structured logging for each API request and every error.
2. Return friendly error responses while logging the details.
3. Add a `/health` endpoint that checks the database connection.
4. Break the database connection on purpose and show what the logs and health check report.

Done when:

- Every request and error appears in the logs with useful detail.
- No internal error details are returned to the user.
- The health check fails when the database is unavailable.

Estimated time: about 2 h. Submit: Code in your repository. Stretch: Count errors per endpoint and print a summary when the app stops.

#### Product delivery (about 2 h 10 min)

Delivering software means showing it working, listening to feedback and improving it in small steps. In this module you prepare a demo around real user journeys, collect feedback without defending your work, and turn it into the next iteration. In the lab you rehearse, gather feedback and ship one improvement, ready for your capstone.

Lessons:

- Demo preparation (25 min)
- Feedback (15 min)
- Iteration (15 min)

**Module lab: Rehearse, gather feedback, improve**

Practise delivering your product the way teams do: demo, listen and improve.

Tasks:

1. Plan a short demo around two user journeys, including one error case.
2. Rehearse it with another team and collect their feedback.
3. Turn each feedback point into a GitHub issue and prioritise them.
4. Deliver the top improvement and show it in a second, shorter demo.

Done when:

- The demo shows working software, not slides.
- Every feedback point has an issue.
- The improvement is merged and shown working.

Estimated time: about 1 h 15 min. Submit: Presentation. Stretch: Record the demo so that absent teammates can watch it.

**Capstone project:**

[End-to-end team application](capstone/capstone-end-to-end-team-application.md): A complete application built by your team, with a frontend, an API, a database, a GitHub repository, documentation, evidence of AI-assisted development and a team collaboration workflow.

## Outcomes

When you finish, you will be able to:

- Explain how modern software systems work
- Use Git and GitHub in a professional workflow
- Use AI responsibly to learn and develop software
- Write and debug C# applications
- Design simple relational databases
- Build REST APIs
- Create web interfaces using HTML, CSS and JavaScript
- Work with pull requests and code reviews
- Test, document and present software
- Deliver a complete end-to-end application

## Skills you will build

- How software works
- C# programming
- Git & GitHub
- SQL & databases
- REST APIs
- Web front end
- Testing & code review
- Learning with AI
- AI-assisted debugging
- AI-generated tests & docs
