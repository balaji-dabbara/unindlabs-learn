export type SpecialisationModule = {
  id: string;
  title: string;
  focus: string;
  practice: string;
  evidence: string;
};

export type Specialisation = {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  audience: string;
  prerequisites: string[];
  outcomes: string[];
  modules: SpecialisationModule[];
  references: { title: string; url: string }[];
};

/** Optional deep-dive tracks; these are separate from the four canonical academy paths. */
export const specialisations: Specialisation[] = [
  {
    id: 'azure-architecture',
    title: 'Azure Architecture & Solutions',
    eyebrow: 'Cloud architecture specialisation',
    summary: 'Design secure, resilient and operable Azure solutions by connecting requirements to service choices, architecture decisions and delivery practices.',
    audience: 'Learners comfortable with application development and cloud fundamentals who want to deepen their Azure solution-design skills.',
    prerequisites: ['Familiarity with web applications, APIs and data stores.', 'Basic cloud concepts such as identity, networking and deployment.'],
    outcomes: [
      'Translate functional and quality requirements into a reviewable Azure architecture.',
      'Apply identity, network, data-protection and governance boundaries in solution designs.',
      'Explain service choices and resilience trade-offs using concise architecture decisions.',
      'Create an operational handover with monitoring, recovery and deployment considerations.',
    ],
    modules: [
      {
        id: 'azure-design-foundations',
        title: 'Architecture foundations and Azure design areas',
        focus: 'Requirements, quality attributes, Azure regions, subscriptions, resource organisation and the Well-Architected pillars.',
        practice: 'Turn a fictional product brief into a context diagram, quality-attribute list and initial set of architecture questions.',
        evidence: 'Context diagram, prioritised requirements and a short decision log.',
      },
      {
        id: 'azure-identity-boundaries',
        title: 'Identity, network and data boundaries',
        focus: 'Microsoft Entra identity concepts, least-privilege role assignment, managed identities, network isolation, secrets and data-protection choices.',
        practice: 'Model identities and trust boundaries for a sample application; identify where access should be granted, denied or reviewed.',
        evidence: 'Identity-and-access matrix, trust-boundary diagram and secrets-handling checklist.',
      },
      {
        id: 'azure-solution-resilience',
        title: 'Solution design, resilience and recovery',
        focus: 'Selecting compute, storage, messaging and integration services; scaling approaches; availability; backup; recovery objectives and failure trade-offs.',
        practice: 'Compare two Azure solution options against a fictional workload’s availability, data and operational requirements.',
        evidence: 'Annotated solution diagram and architecture decision records that explain the selected trade-offs.',
      },
      {
        id: 'azure-governance-operations',
        title: 'Governance, delivery and operations',
        focus: 'Infrastructure as code, policy and resource organisation, deployment environments, observability, incident readiness and cost-aware design.',
        practice: 'Review a sample deployment plan and add governance checks, health signals, recovery steps and an operational handover.',
        evidence: 'Deployment checklist, monitoring plan, recovery runbook and governance review notes.',
      },
      {
        id: 'azure-architecture-capstone',
        title: 'Specialist capstone: Azure solution blueprint',
        focus: 'A complete, reviewable design for a fictional service, from requirements and identity boundaries to deployment and operations.',
        practice: 'Produce and present an architecture pack; respond to a design review by recording changes and unresolved risks.',
        evidence: 'Requirements map, architecture diagram, decision records, security review, deployment outline and operational runbook.',
      },
    ],
    references: [
      { title: 'Azure Architecture Center', url: 'https://learn.microsoft.com/azure/architecture/' },
      { title: 'Azure Well-Architected Framework', url: 'https://learn.microsoft.com/azure/well-architected/' },
      { title: 'Cloud Adoption Framework: landing zones', url: 'https://learn.microsoft.com/azure/cloud-adoption-framework/ready/landing-zone/' },
    ],
  },
  {
    id: 'ai-agent-security',
    title: 'AI & Agent Security',
    eyebrow: 'Defensive AI security specialisation',
    summary: 'Build a security-minded approach to AI applications and agent workflows, with emphasis on trust boundaries, least privilege, evaluation and operational safeguards.',
    audience: 'Learners who understand application development and want to design, review or operate AI-enabled systems more safely.',
    prerequisites: ['Familiarity with APIs, authentication and application data flows.', 'Basic understanding of LLM applications, retrieval or tool-using agents.'],
    outcomes: [
      'Create a threat model that identifies assets, trust boundaries, misuse cases and mitigations.',
      'Design access-aware retrieval and least-privilege agent tools with human approval where appropriate.',
      'Plan safe, controlled validation using synthetic fixtures and systems you are authorised to assess.',
      'Define evaluation, monitoring, audit and response evidence for an AI application.',
    ],
    modules: [
      {
        id: 'ai-security-risk-models',
        title: 'AI system boundaries and threat modelling',
        focus: 'AI system assets, data flows, trust boundaries, misuse cases, third-party dependencies and risk treatment.',
        practice: 'Threat-model a fictional assistant using a supplied architecture and synthetic data; prioritise mitigations by impact and likelihood.',
        evidence: 'Data-flow diagram, threat register and mitigation rationale.',
      },
      {
        id: 'ai-security-data-retrieval',
        title: 'Secure data, retrieval and context handling',
        focus: 'Data minimisation, access-aware retrieval, source provenance, tenant separation, retention and handling of untrusted content.',
        practice: 'Review a mock knowledge assistant design and document checks that preserve user permissions and trace answers to approved sources.',
        evidence: 'Retrieval security checklist, access-boundary tests using synthetic fixtures and source-trace examples.',
      },
      {
        id: 'ai-security-agent-tools',
        title: 'Agent permissions and tool boundaries',
        focus: 'Least privilege, narrow tool interfaces, input validation, approval gates, safe failure behaviour and human control.',
        practice: 'Design a bounded agent workflow for a fictional task, specifying permitted actions, denied actions, approval points and stop conditions.',
        evidence: 'Tool permission matrix, workflow diagram and tests against a local mock tool with non-sensitive sample data.',
      },
      {
        id: 'ai-security-evaluation-operations',
        title: 'Security evaluation and operational safeguards',
        focus: 'Controlled security evaluations, regression checks, audit events, monitoring, incident triage and change management.',
        practice: 'Create a small, approved evaluation set of benign adversarial-style inputs and expected safe outcomes; define how failures are recorded and corrected.',
        evidence: 'Evaluation plan, test results, monitoring signals and a response checklist.',
      },
      {
        id: 'ai-agent-security-capstone',
        title: 'Specialist capstone: secure AI solution review',
        focus: 'A defensive design and assurance review for a fictional retrieval assistant or agent workflow.',
        practice: 'Present a threat model, security controls and controlled validation evidence; revise the design against review feedback.',
        evidence: 'Architecture and data-flow diagrams, threat register, permission model, evaluation summary and operational safeguards.',
      },
    ],
    references: [
      { title: 'OWASP Top 10 for LLM Applications', url: 'https://genai.owasp.org/llm-top-10/' },
      { title: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { title: 'MITRE ATLAS', url: 'https://atlas.mitre.org/' },
    ],
  },
];
