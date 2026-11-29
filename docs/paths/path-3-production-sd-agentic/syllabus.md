<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Path 3 Syllabus: Production Engineering, System Design & Agentic AI

Design, ship and operate systems and AI agents that real users depend on.

Learn what happens after the code is written. You design systems, build AI agents, automate delivery, run services in the cloud and keep them healthy under real-world conditions, from the first alert to the postmortem. It all comes together in a capstone project: a production-grade system your team takes from design to live operation.

## At a glance

- **Who it's for:** Path 2 graduates and developers with project experience
- **Entry:** Completed Path 2, or shown equivalent skills through our assessment and a review of your work.
- **Pace:** Milestone-based, built around large projects and production simulations.
- **Format:** Mentor-led batches, architecture reviews and simulated on-call rotations

## Before you start

- Completed Path 2, or passed our skills assessment
- Comfortable building and testing a web API with a database
- Working knowledge of Git, pull requests and code review

## How each module works

Work through the lessons, then finish the module lab. A lab is complete only when every task is done and every acceptance criterion is met, with evidence you can show your mentor. Each milestone ends with a project that a mentor reviews before you move on.

## Milestones

### Milestone 1: Design systems

**Goal:** Turn requirements into a secure architecture and defend the trade-offs in a review.

**Estimated effort:** about 14 h of lessons and labs, plus the milestone project.

#### System design & architecture (about 6 h 15 min)

This module builds practical confidence in system design & architecture through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Architecture review", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Requirements & trade-offs (40 min)
- Service boundaries (50 min)
- Data & caching (45 min)
- Events & messaging (45 min)
- Design docs (45 min)

**Module lab: Architecture review**

Design a multi-service system from requirements and defend it in front of reviewers.

Tasks:

1. Write requirements, including load, latency and availability targets.
2. Propose an architecture with service boundaries, data stores, caching and messaging.
3. Record two decisions as architecture decision records (ADRs) with the alternatives.
4. Present to a peer reviewer and update the design after the review.

Done when:

- Every requirement maps to a part of the design.
- Each ADR states the context, the decision and its consequences.
- Every reviewer question is answered in the document.

Estimated time: about 2 h 30 min. Submit: Written report. Stretch: Estimate the monthly Azure cost of the design.

#### Security in production (about 7 h 35 min)

This module builds practical confidence in security in production through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Threat model and secrets", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Microsoft Entra ID & access control (40 min)
- Secrets with Azure Key Vault (40 min)
- Dependency hygiene (45 min)
- Secure defaults (45 min)

**Module lab: Threat model and secrets**

Find the main threats to your system and close them before go-live.

Tasks:

1. Draw a data-flow diagram and run a STRIDE threat model.
2. Move every secret to Azure Key Vault and use managed identity.
3. Add Microsoft Entra ID sign-in with role-based access.
4. Scan dependencies and fix every high-severity issue.

Done when:

- No secrets in code, configuration files or pipeline logs.
- A user without the right role gets 403.
- The threat model lists a mitigation for each of the top five threats.

Estimated time: about 4 h 45 min. Submit: Code in your repository. Stretch: Add secret scanning to CI.

**Milestone project:**

- [Multi-service system design review](projects/project-multi-service-system-design-review.md): A design document and architecture review for a multi-service system

### Milestone 2: Automate delivery on Azure

**Goal:** Provision infrastructure as code and ship every change through a safe pipeline.

**Estimated effort:** about 20 h of lessons and labs, plus the milestone project.

#### Cloud infrastructure on Azure (about 5 h 45 min)

This module builds practical confidence in cloud infrastructure on azure through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Infrastructure as code", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Networking (20 min)
- Compute & storage (30 min)
- Infrastructure as code with Bicep (45 min)
- Cost awareness (25 min)

**Module lab: Infrastructure as code**

Describe your whole environment in code so it can be rebuilt at any time.

Tasks:

1. Describe the network, compute and storage for your service in Bicep.
2. Deploy a development environment from scratch.
3. Parameterise it for development and production.
4. Tag every resource and set a budget alert.

Done when:

- The environment can be deleted and recreated with one command.
- No manual changes are made in the Azure portal.
- A cost estimate and a budget alert are in place.

Estimated time: about 3 h 45 min. Submit: Code in your repository. Stretch: Show what-if previews of infrastructure changes on pull requests.

#### Containers & orchestration (about 7 h 35 min)

This module builds practical confidence in containers & orchestration through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Containerise and run", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Docker (40 min)
- Azure Container Apps (45 min)
- AKS basics (45 min)
- Environments (40 min)

**Module lab: Containerise and run**

Package your service as a container and run it so that it heals and scales itself.

Tasks:

1. Write a multi-stage Dockerfile that produces a small image running as a non-root user.
2. Run the service and its dependencies locally with Docker Compose.
3. Deploy to Azure Container Apps with health probes.
4. Scale on HTTP load and capture the evidence.

Done when:

- The image builds reproducibly and runs as non-root.
- Unhealthy containers are restarted automatically.
- Scaling out and back in is shown with evidence.

Estimated time: about 4 h 45 min. Submit: Code in your repository. Stretch: Deploy the same image to AKS.

#### CI/CD pipelines (about 6 h 15 min)

This module builds practical confidence in ci/cd pipelines through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Safe release pipeline", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- GitHub Actions & Azure DevOps Pipelines (45 min)
- Release strategies (45 min)
- Rollbacks (25 min)
- Feature flags (20 min)

**Module lab: Safe release pipeline**

Build a pipeline that ships safely and can undo a bad release.

Tasks:

1. Build a pipeline: build, test, scan, deploy to staging, approve, deploy to production.
2. Release a change behind a feature flag.
3. Run a blue-green or canary release.
4. Roll back a bad release on purpose.

Done when:

- A failing test or security scan stops the pipeline.
- Rollback restores the previous version without manual server changes.
- Every production change traces back to a commit and an approval.

Estimated time: about 4 h. Submit: Code in your repository. Stretch: Roll back automatically when health checks fail after a release.

**Milestone project:**

- [Containerised service with a safe pipeline](projects/project-containerised-service-with-a-safe-pipeline.md): A containerised service with a CI/CD pipeline that tests and deploys automatically

### Milestone 3: Operate in production

**Goal:** Keep a live service healthy under load, and respond calmly when something breaks.

**Estimated effort:** about 19 h of lessons and labs, plus the milestone project.

#### Observability (about 7 h 35 min)

This module builds practical confidence in observability through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Instrument the service", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Azure Monitor & Application Insights (40 min)
- Structured logging & KQL (40 min)
- Tracing with OpenTelemetry (45 min)
- Alerting (45 min)

**Module lab: Instrument the service**

Make your service explain itself when something goes wrong.

Tasks:

1. Add structured logs, metrics and OpenTelemetry traces.
2. Build a dashboard for the four golden signals: latency, traffic, errors and saturation.
3. Write KQL queries that find the slowest endpoints and the most common errors.
4. Create alerts on user-facing symptoms, not internal causes.

Done when:

- One request can be followed across services by its trace id.
- The dashboard shows at a glance whether the service is healthy.
- Every alert links to a runbook.

Estimated time: about 4 h 45 min. Submit: Code in your repository. Stretch: Add synthetic availability tests.

#### Reliability engineering (about 6 h 15 min)

This module builds practical confidence in reliability engineering through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "SLOs and load testing", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- SLIs & SLOs (25 min)
- Error budgets (40 min)
- Load testing with Azure Load Testing (45 min)
- Capacity planning (45 min)
- Scalability (40 min)

**Module lab: SLOs and load testing**

Define what reliable means for your users, then find out where your service breaks.

Tasks:

1. Define SLIs and SLOs for two user journeys.
2. Run a load test with Azure Load Testing to find the breaking point.
3. Fix one bottleneck and test again.
4. Calculate the error budget and agree a release policy for when it runs out.

Done when:

- SLOs are measured from your own telemetry.
- Load test results before and after the fix are recorded.
- The capacity plan states the limits and what to do when you reach them.

Estimated time: about 3 h. Submit: Written report. Stretch: Test what happens when a dependency fails, with a chaos experiment.

#### Incident management (about 5 h 20 min)

This module builds practical confidence in incident management through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Incident drill", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- On-call practice (40 min)
- Runbooks (40 min)
- Troubleshooting (20 min)
- Blameless postmortems (40 min)

**Module lab: Incident drill**

Restore a broken service under pressure, then learn from it without blame.

Tasks:

1. Write runbooks for your top three alerts.
2. Take part in a drill where a mentor breaks the system without warning.
3. Post regular status updates while you troubleshoot.
4. Write a blameless postmortem with follow-up actions.

Done when:

- The service is restored using your runbooks.
- The timeline and impact are recorded accurately.
- Every postmortem action has an owner.

Estimated time: about 3 h. Submit: Written report. Stretch: Run the next drill as incident commander.

**Milestone projects:**

- [Observability for a live service](projects/project-observability-for-a-live-service.md): Dashboards, alerts and runbooks for a service running in the cloud
- [Production simulations](projects/project-production-simulations.md): Production simulations: live incident drills, troubleshooting and on-call handovers

### Milestone 4: Build agentic AI

**Goal:** Build, secure, evaluate and operate AI agents and RAG systems that are safe to run.

**Estimated effort:** about 27 h of lessons and labs, plus the milestone project.

#### Agentic AI systems (about 7 h 5 min)

This module builds practical confidence in agentic ai systems through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Build a bounded agent", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Agent architectures (30 min)
- Microsoft Agent Framework (40 min)
- Tool use & planning (20 min)
- Multi-agent workflows (45 min)
- Human-in-the-loop (50 min)

**Module lab: Build a bounded agent**

Build an agent that gets real work done but cannot act beyond its limits.

Tasks:

1. Build an agent with Microsoft Agent Framework that plans and uses at least two tools.
2. Add a human approval step before any action that changes data.
3. Log every step, tool call and decision.
4. Define stop conditions so it cannot loop forever.

Done when:

- The agent completes the scenario end to end.
- No write action happens without approval.
- The logs explain every decision the agent made.

Estimated time: about 4 h. Submit: Code in your repository. Stretch: Split the work across two cooperating agents.

#### MCP & AI integrations (about 7 h 10 min)

This module builds practical confidence in mcp & ai integrations through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Ship an MCP server", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Model Context Protocol (MCP) (20 min)
- Building MCP servers (40 min)
- Connecting agents to tools & data (40 min)
- Permissions & guardrails (45 min)

**Module lab: Ship an MCP server**

Expose your own API to agents through MCP, safely.

Tasks:

1. Build an MCP server that exposes tools over your own API.
2. Scope permissions per tool and validate every input.
3. Connect it to your agent and to a coding assistant.
4. Write contract tests for each tool.

Done when:

- Tools reject invalid or out-of-scope input.
- Read and write tools have separate permissions.
- The tests run in CI.

Estimated time: about 4 h 45 min. Submit: Code in your repository. Stretch: Add OAuth so each user only reaches their own data.

#### AI security (about 6 h 25 min)

This module builds practical confidence in ai security through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Red-team your agent", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Prompt injection & jailbreaks (50 min)
- Tool permissions & least privilege (45 min)
- Data leakage & exfiltration (40 min)
- Red-teaming agents (40 min)

**Module lab: Red-team your agent**

Attack your own agent the way an adversary would, then close the gaps.

Tasks:

1. Write at least ten attacks: direct and indirect prompt injection, jailbreaks and data-exfiltration attempts.
2. Run them against your agent and record the results.
3. Add defences: isolate untrusted input, allow-list tools, filter output and require approvals.
4. Run the attacks again and add them to your evaluation suite.

Done when:

- Every attack and its result is documented.
- After the fixes, no attack triggers an unapproved write or leaks a secret.
- The attacks run automatically with your evaluations.

Estimated time: about 3 h 30 min. Submit: Written report. Stretch: Swap attack sets with another team and test each other’s agents.

#### Production RAG & LLMOps (about 6 h 20 min)

This module builds practical confidence in production rag & llmops through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Evaluate and monitor RAG", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Retrieval with Azure AI Search (25 min)
- Evaluations (45 min)
- LLM observability (50 min)
- Cost, latency & safety (20 min)

**Module lab: Evaluate and monitor RAG**

Measure the quality of a RAG system continuously and stop regressions reaching users.

Tasks:

1. Build an evaluation set with expected answers and sources.
2. Measure retrieval quality, groundedness and answer quality.
3. Track cost and latency for every request.
4. Add a quality gate to CI that fails on a regression.

Done when:

- Metrics are tracked over time, not measured once.
- A prompt or model change that lowers quality is blocked.
- The cost per request is known.

Estimated time: about 4 h. Submit: Code in your repository. Stretch: A/B test two retrieval settings.

**Milestone projects:**

- [Secure agent with MCP tools](projects/project-secure-agent-with-mcp-tools.md): An AI agent that uses tools through MCP servers, with guardrails, red-team tests and evaluations
- [Monitored production RAG service](projects/project-monitored-production-rag-service.md): A production RAG service with retrieval-quality, cost and latency monitoring

### Milestone 5: Ship agents on platforms

**Goal:** Publish agents and plugins where people already work.

**Estimated effort:** about 5 h 35 min of lessons and labs, plus the milestone project.

#### Agents & apps on platforms (about 5 h 35 min)

This module builds practical confidence in agents & apps on platforms through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Publish an agent", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Microsoft Teams agents (20 min)
- ChatGPT apps & Claude connectors (25 min)
- GitHub Apps & Actions (40 min)
- Publishing, store review & distribution (25 min)

**Module lab: Publish an agent**

Take your agent to real users on a platform they already use.

Tasks:

1. Package your agent for one platform: Microsoft Teams, ChatGPT, Claude or GitHub.
2. Follow the platform’s review guidelines for permissions, privacy and content.
3. Test with real users and fix the top issues.
4. Submit for review or publish to a test audience.

Done when:

- Your mentor can install it from your instructions.
- A privacy note states what data is used and stored.
- User feedback and your fixes are documented.

Estimated time: about 3 h 45 min. Submit: Live demo. Stretch: Ship the agent to a second platform.

**Milestone project:**

- [Agent published on a platform](projects/project-agent-published-on-a-platform.md): An agent or plugin published to a platform such as Microsoft Teams, ChatGPT, Claude or GitHub

### Milestone 6: Run it live: capstone (capstone)

**Goal:** Take a production-grade system from design to live operation as a team.

**Estimated effort:** about 6 h 5 min of lessons and labs, plus the capstone project.

#### Capstone delivery (about 6 h 5 min)

This module builds practical confidence in capstone delivery through focused lessons and hands-on implementation. You will connect the core ideas to production decisions, learn to communicate your reasoning clearly, and practise with realistic scenarios that mirror modern engineering teams. By the end, you will complete the module lab, "Go-live readiness review", as evidence that you can apply these concepts with discipline and consistency.

Lessons:

- Design review (20 min)
- Build & release (20 min)
- Go-live checklist (20 min)
- Incident drill (50 min)
- Postmortem & demo (45 min)

**Module lab: Go-live readiness review**

Prove your capstone is ready for real users before it goes live.

Tasks:

1. Complete a go-live checklist: SLOs, alerts, runbooks, rollback, security and evaluations.
2. Run a load test and an incident drill on the capstone.
3. Fix every blocking finding.
4. Present the readiness review to your mentors.

Done when:

- Every checklist item has evidence.
- No blocking findings are open at go-live.
- Mentors sign off the review.

Estimated time: about 3 h 30 min. Submit: Presentation. Stretch: Invite a reviewer from outside your team.

**Capstone project:**

[Production system with an agentic AI component](capstone/capstone-production-system-with-an-agentic-ai-component.md): A production-grade system with an agentic AI component, taken from design to live operation, with automated delivery, observability, evaluations, an on-call runbook and a postmortem from a simulated incident.

## Outcomes

When you finish, you will be able to:

- Design systems and defend the architecture trade-offs
- Build pipelines that test, release and roll back safely
- Run services in the cloud with monitoring, logging, alerting and load testing
- Respond to incidents calmly and lead a blameless postmortem
- Build, evaluate and operate AI agents and RAG systems safely
- Defend AI agents against prompt injection, data leakage and tool misuse
- Connect agents to real tools and data with MCP
- Ship agents and plugins on platforms like Microsoft Teams, ChatGPT, Claude and GitHub
- Join a client project and support a live system from day one

## Skills you will build

- System design
- Azure
- CI/CD
- Observability
- Incident response
- Agentic AI
- MCP
- AI security
- Teams & chat agents
- Production RAG
- LLM evaluations
