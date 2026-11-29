<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Path 4 Syllabus: Internship in Product Lab

Work on real projects with mentors, delivery teams and real users.

Move from simulations to live delivery. In this internship path, you join Product Lab squads, contribute to real software projects, attend sprint ceremonies, ship production work and support live systems. Limited paid internship placements are available for selected learners, based on project demand, legal eligibility and performance.

## At a glance

- **Who it's for:** High-performing Path 3 graduates ready for client-grade delivery
- **Entry:** By selection after Path 3, based on capstone quality, technical interviews and teamwork readiness.
- **Pace:** Outcome-based, tied to project milestones and delivery quality.
- **Format:** Embedded squad experience with mentor oversight and client-style reviews

## Before you start

- Completed Path 3 with strong technical and review feedback
- Consistent quality in production simulations and incident handling
- Readiness for delivery accountability in a real team

## How each module works

Work through the lessons, then finish the module lab. A lab is complete only when every task is done and every acceptance criterion is met, with evidence you can show your mentor. Each milestone ends with a project that a mentor reviews before you move on.

## Milestones

### Milestone 1: Join a delivery squad

**Goal:** Understand the product, codebase and engineering workflow of a live team.

**Estimated effort:** about 8 h 35 min of lessons and labs, plus the milestone project.

#### Project onboarding and context (about 3 h 40 min)

Lessons:

- Domain understanding (40 min)
- Architecture walkthroughs (20 min)
- Issue triage and sprint planning (20 min)
- Definition of done (20 min)

**Module lab: Onboarding brief**

Show that you understand the product and codebase before you change them.

Tasks:

1. Write a one-page summary of the product, its users and its architecture.
2. Set up the project locally and run its tests.
3. Pick a first issue with your lead and restate its acceptance criteria in your own words.
4. List your open questions and get them answered.

Done when:

- Your lead confirms the summary is accurate.
- Local setup works, and any gaps you found are fixed in the docs.
- The issue is agreed with your lead before you start coding.

Estimated time: about 2 h. Submit: Written notes. Stretch: Improve the project’s onboarding docs with a pull request.

#### Engineering baseline in the squad (about 4 h 55 min)

Lessons:

- Branch strategy (25 min)
- Review expectations (20 min)
- Release workflow (20 min)
- Runbook usage (20 min)

**Module lab: First change to production**

Take one small change all the way through the squad’s real process.

Tasks:

1. Deliver a small fix following the squad’s branch, review and release process.
2. Respond to every review comment.
3. Follow the release and verify the change in production.
4. Write a short note on what you learned about the process.

Done when:

- The change is merged, released and verified in production.
- Every review comment is resolved, not ignored.
- The release followed the runbook.

Estimated time: about 3 h 30 min. Submit: Code in your repository. Stretch: Pair with a reviewer on someone else’s pull request.

**Milestone project:**

- [First production ticket](projects/project-first-production-ticket.md): A first production ticket delivered through full code review and release flow

### Milestone 2: Deliver customer-facing features

**Goal:** Ship features end-to-end with production-quality testing and observability.

**Estimated effort:** about 10 h of lessons and labs, plus the milestone project.

#### Feature engineering (about 5 h 15 min)

Lessons:

- Backend and API delivery (20 min)
- Front-end integration (50 min)
- Test automation in CI (40 min)
- Instrumentation and logging (40 min)

**Module lab: Feature slice**

Deliver a customer feature in thin, releasable slices.

Tasks:

1. Break a customer feature into thin slices with your lead.
2. Deliver the first slice with backend, front end and tests.
3. Instrument the feature’s success metric.
4. Demo the slice to the squad.

Done when:

- Each slice can be released on its own.
- Tests in CI cover the slice.
- The success metric is visible on a dashboard.

Estimated time: about 2 h 45 min. Submit: Code in your repository. Stretch: Write the user documentation for the feature.

#### Quality and release readiness (about 4 h 55 min)

Lessons:

- Regression strategy (40 min)
- Rollout checklists (50 min)
- Release notes (40 min)
- Post-release verification (30 min)

**Module lab: Release with confidence**

Release your feature safely and prove it works for real users.

Tasks:

1. Write a regression plan for the feature.
2. Prepare the rollout checklist and release notes.
3. Release behind a flag to a small group of users first.
4. Verify the release with metrics and logs afterwards.

Done when:

- Release notes make sense to people who are not engineers.
- The rollback plan has been tested.
- The post-release check is recorded with evidence.

Estimated time: about 2 h 15 min. Submit: Written report. Stretch: Automate one manual regression check.

**Milestone project:**

- [Customer-facing feature in production](projects/project-customer-facing-feature-in-production.md): A customer-facing feature delivered, monitored and validated in production

### Milestone 3: Operate and improve live systems

**Goal:** Handle incidents, reduce risk and improve reliability under real constraints.

**Estimated effort:** about 7 h 10 min of lessons and labs, plus the milestone project.

#### Production operations (about 3 h 20 min)

Lessons:

- On-call shadowing (20 min)
- Incident response playbooks (20 min)
- SLO-focused improvements (20 min)
- Root-cause analysis (20 min)

**Module lab: Shadow on-call**

Learn how a live system really behaves by working alongside on-call engineers.

Tasks:

1. Shadow an on-call shift and log every alert.
2. Investigate one alert or incident to its root cause.
3. Propose an improvement that protects an SLO.
4. Update a runbook with what you learned.

Done when:

- The alert log is complete.
- The on-call engineer reviews and agrees your root-cause analysis.
- Your runbook change is merged.

Estimated time: about 2 h. Submit: Written report. Stretch: Lead the next shift handover.

#### AI production quality (about 3 h 50 min)

Lessons:

- Prompt and retrieval quality checks (25 min)
- Guardrail validation (20 min)
- Evaluation reports (45 min)
- Cost and latency improvements (20 min)

**Module lab: AI quality report**

Measure how a live AI feature performs and ship one improvement.

Tasks:

1. Review a sample of real AI interactions, following the project’s privacy rules.
2. Measure retrieval and answer quality against the evaluation set.
3. Test the guardrails with adversarial inputs.
4. Propose and ship one improvement.

Done when:

- The report is based on data, not anecdotes.
- Every guardrail gap is logged as an issue.
- The improvement is measured before and after.

Estimated time: about 2 h. Submit: Written report. Stretch: Add your new test cases to the evaluation suite.

**Milestone project:**

- [Live reliability or AI-quality improvement](projects/project-live-reliability-or-ai-quality-improvement.md): A reliability or AI-quality improvement rolled out to a live system

### Milestone 4: Portfolio showcase capstone (capstone)

**Goal:** Present real delivery impact with engineering evidence and reflections.

**Estimated effort:** about 4 h 45 min of lessons and labs, plus the capstone project.

#### Professional portfolio and handover (about 4 h 45 min)

Lessons:

- Delivery case study (20 min)
- Architecture and trade-off notes (40 min)
- Operational outcomes (20 min)
- Career readiness review (40 min)

**Module lab: Case study and handover**

Turn your internship work into evidence an employer can check, and hand it over cleanly.

Tasks:

1. Write a case study: the problem, your contribution, your decisions and the results.
2. Link merged pull requests, dashboards and reviews as evidence.
3. Hand over your open work with notes.
4. Rehearse your showcase presentation with a mentor.

Done when:

- Every claim in the case study is backed by a link.
- Someone can continue your open work without asking you.
- Mentor feedback is reflected in the final version.

Estimated time: about 2 h 45 min. Submit: Presentation. Stretch: Publish a public version that respects client confidentiality.

**Capstone project:**

[Real-project showcase](capstone/capstone-real-project-showcase.md): A real-project showcase with merged pull requests, delivery outcomes, production reliability improvements and a mentor-reviewed engineering case study from live Product Lab work.

## Outcomes

When you finish, you will be able to:

- Deliver production tickets in a live project with full team workflow
- Collaborate with engineers, leads and product stakeholders in sprint cycles
- Ship and monitor real features with clear quality evidence
- Handle incidents and reliability improvements with ownership
- Build a portfolio based on real delivery impact and reviewed contributions

## Skills you will build

- Real project delivery
- Production support
- Client-style workflow
- Portfolio impact
- Live AI evaluation
- Guardrails in production
- RAG quality tuning
