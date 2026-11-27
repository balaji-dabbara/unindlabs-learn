export type Lesson = {
  id: string;
  title: string;
  summary: string;
  duration: string;
};

export type Module = {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
};

export type Path = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  level: string;
  cadence: string;
  accent: string;
  outcomes: string[];
  modules: Module[];
};

export const paths: Path[] = [
  {
    id: 'foundations',
    number: '01',
    title: 'Foundations of Software Engineering',
    shortTitle: 'Foundations',
    description: 'Build reliable engineering habits through JavaScript, TypeScript, Python, React, APIs, databases and full-stack delivery.',
    level: 'Beginner',
    cadence: '2-month target',
    accent: '#2563eb',
    outcomes: ['Write in JavaScript, TypeScript and Python', 'Build a frontend, API and database', 'Use Git and code review workflows', 'Ship and demonstrate a full-stack project'],
    modules: [
      { id: 'engineering-workflow', title: 'Engineering workflow', summary: 'Developer tools, source control, environments and delivery basics.', lessons: [
        { id: 'developer-workflow', title: 'Developer workflow', summary: 'Understand the journey from local code to deployed software.', duration: 'Target: 1 milestone' },
        { id: 'architecture-sketch', title: 'Architecture sketch', summary: 'Sketch the client, API, database and cloud boundaries of a web app.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'javascript-typescript', title: 'JavaScript and TypeScript', summary: 'Core language features, debugging and type-safe application code.', lessons: [
        { id: 'language-foundations', title: 'Language foundations', summary: 'Practise variables, control flow, functions and collections.', duration: 'Target: 1 milestone' },
        { id: 'typescript-basics', title: 'TypeScript basics', summary: 'Add types, interfaces and safer error handling to JavaScript code.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'python-fundamentals', title: 'Python fundamentals', summary: 'Syntax, collections, modules, files, exceptions and scripting.', lessons: [
        { id: 'python-cli-tools', title: 'Python CLI tools', summary: 'Create two small command-line utilities with clear output and validation.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'full-stack-integration', title: 'Full-stack integration', summary: 'React, APIs, databases, testing and deployment readiness.', lessons: [
        { id: 'react-interface', title: 'React interface', summary: 'Build a reusable three-screen interface with routing and state.', duration: 'Target: 1 milestone' },
        { id: 'api-and-database', title: 'API and database', summary: 'Create integrated backend and persistence flows with tests.', duration: 'Target: 1 milestone' },
        { id: 'foundation-capstone', title: 'Foundation capstone', summary: 'Deliver a working full-stack beginner product and demo.', duration: 'Target: 1 milestone' }
      ] }
    ]
  },
  {
    id: 'practical-ai',
    number: '02',
    title: 'Practical Software Engineering & AI',
    shortTitle: 'Practical AI',
    description: 'Deliver production-style features using React, TypeScript, .NET, Python and responsible AI integration.',
    level: 'Intermediate',
    cadence: '2-month target',
    accent: '#7c3aed',
    outcomes: ['Build .NET and Python services', 'Integrate AI features safely', 'Apply testing and reliability practices', 'Deliver in team-based project sprints'],
    modules: [
      { id: 'frontend-depth', title: 'Frontend depth', summary: 'Advanced TypeScript, component architecture and resilient state patterns.', lessons: [
        { id: 'component-architecture', title: 'Component architecture', summary: 'Design a maintainable feature module with clear boundaries.', duration: 'Target: 1 milestone' },
        { id: 'api-feature-module', title: 'API feature module', summary: 'Implement loading, error and success states for a service-backed feature.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'backend-services', title: '.NET and Python services', summary: 'Routing, dependency injection, validation, contracts and authentication basics.', lessons: [
        { id: 'dotnet-api', title: 'ASP.NET Core API', summary: 'Build a documented and validated .NET service.', duration: 'Target: 1 milestone' },
        { id: 'python-microservice', title: 'Python microservice', summary: 'Implement a companion service with a clear API contract.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'ai-feature-engineering', title: 'AI feature engineering', summary: 'LLM integrations, prompts, guardrails, structured outputs and evaluation.', lessons: [
        { id: 'prompt-contract', title: 'Prompt contracts', summary: 'Create constrained prompts and expected response structures.', duration: 'Target: 1 milestone' },
        { id: 'ai-feature-evaluation', title: 'AI feature evaluation', summary: 'Test quality, failure modes and safe fallback behaviour.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'project-sprints', title: 'Team project sprints', summary: 'Plan, build, harden and release a medium-to-large product.', lessons: [
        { id: 'sprint-planning', title: 'Planning and setup', summary: 'Create the charter, backlog, architecture and Definition of Done.', duration: 'Target: 1 milestone' },
        { id: 'alpha-build', title: 'Core build', summary: 'Deliver the primary product journeys and service integration.', duration: 'Target: 1 milestone' },
        { id: 'release-hardening', title: 'Release and handover', summary: 'Improve quality, perform failure checks and prepare the demo.', duration: 'Target: 1 milestone' }
      ] }
    ]
  },
  {
    id: 'production-agentic',
    number: '03',
    title: 'Production Engineering, System Design & Agentic AI',
    shortTitle: 'Production & Agentic AI',
    description: 'Design, operate and govern reliable systems, from architecture and CI/CD to observability and agentic workflows.',
    level: 'Advanced',
    cadence: '3-month target',
    accent: '#0f766e',
    outcomes: ['Create trade-off-led system designs', 'Operate services with SRE discipline', 'Build safe agentic workflows', 'Lead a production readiness gate'],
    modules: [
      { id: 'system-design', title: 'System design foundations', summary: 'Requirements, scale, consistency, resilience and API-first thinking.', lessons: [
        { id: 'requirements-to-architecture', title: 'Requirements to architecture', summary: 'Translate constraints into a justified system design.', duration: 'Target: 1 milestone' },
        { id: 'failure-mode-mapping', title: 'Failure-mode mapping', summary: 'Identify weak points and design response strategies.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'platform-delivery', title: 'Cloud and platform delivery', summary: 'Cloud architecture, CI/CD, release strategy and secrets management.', lessons: [
        { id: 'cloud-reference-model', title: 'Cloud reference model', summary: 'Compare compute, storage and network choices across environments.', duration: 'Target: 1 milestone' },
        { id: 'cicd-blueprint', title: 'CI/CD blueprint', summary: 'Design pipeline gates, artefact strategy and rollback controls.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'operations', title: 'Observability and operations', summary: 'SLOs, alerting, incident response, postmortems and reliability checks.', lessons: [
        { id: 'observability-plan', title: 'Observability plan', summary: 'Specify useful logs, metrics, traces and dashboard signals.', duration: 'Target: 1 milestone' },
        { id: 'incident-readiness', title: 'Incident readiness', summary: 'Create an incident runbook and execute a simulated response.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'agentic-systems', title: 'Agentic AI systems', summary: 'Tool use, planning loops, memory, governance and human oversight.', lessons: [
        { id: 'agent-workflow', title: 'Agent workflow design', summary: 'Build bounded agent workflows with auditability and overrides.', duration: 'Target: 1 milestone' },
        { id: 'ai-evaluation-governance', title: 'Evaluation and governance', summary: 'Define eval sets, versioning, policy controls and review gates.', duration: 'Target: 1 milestone' },
        { id: 'production-project', title: 'Production capstone', summary: 'Deliver an operationally ready system with runbooks and metrics.', duration: 'Target: 1 milestone' }
      ] }
    ]
  },
  {
    id: 'internship',
    number: '04',
    title: 'Internship',
    shortTitle: 'Internship',
    description: 'Convert practical engineering ability into workplace readiness through delivery routines, feedback and portfolio evidence.',
    level: 'Career readiness',
    cadence: 'Milestone-based',
    accent: '#d97706',
    outcomes: ['Communicate progress and blockers', 'Use worklogs and sprint routines', 'Turn feedback into improvements', 'Present a credible portfolio'],
    modules: [
      { id: 'professional-practice', title: 'Professional practice', summary: 'Worklogs, status updates, feedback loops and team communication.', lessons: [
        { id: 'status-updates', title: 'Worklogs and status updates', summary: 'Write concise, evidence-led progress updates.', duration: 'Target: 1 milestone' },
        { id: 'feedback-loop', title: 'Feedback improvement loop', summary: 'Turn mentor feedback into measurable actions.', duration: 'Target: 1 milestone' }
      ] },
      { id: 'internship-simulation', title: 'Internship simulation', summary: 'Practice mock sprint delivery and stakeholder communication.', lessons: [
        { id: 'mock-sprint', title: 'Mock sprint delivery', summary: 'Plan, execute, demonstrate and retrospect on a small sprint.', duration: 'Target: 1 milestone' },
        { id: 'portfolio-dossier', title: 'Portfolio dossier', summary: 'Present authentic project evidence, reflection and growth.', duration: 'Target: 1 milestone' }
      ] }
    ]
  }
];
