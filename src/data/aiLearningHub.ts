export const resourceLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const;
export type ResourceLevel = (typeof resourceLevels)[number];

export const resourceCategories = [
  'AI Foundations',
  'Mathematics',
  'Statistics',
  'Data Science',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'Prompt Engineering',
  'LLM Fundamentals',
  'Retrieval Augmented Generation (RAG)',
  'AI Agents',
  'Agentic AI',
  'Multi-Agent Systems',
  'Computer Vision',
  'NLP',
  'Speech AI',
  'Reinforcement Learning',
  'MLOps',
  'LLMOps',
  'AI Security',
  'AI Security & Guardrails',
  'Responsible AI',
  'AI Certifications',
  'AI Interview Preparation',
  'System Design for AI Engineers',
  'AI Architecture Patterns',
  'AI Benchmarks',
  'MCP (Model Context Protocol)',
  'Vector Databases',
  'Observability & Monitoring',
  'Production AI Engineering',
  'AI Engineering Roadmaps',
  'Hands-on Labs',
  'Hackathons & Challenges',
  'Open Datasets',
  'Community Resources',
  'YouTube Channels',
  'Newsletters',
  'Podcasts',
  'Open Source Models',
  'Local AI',
  'Cloud AI',
  'Research Papers',
  'Project Ideas',
  'Coding Challenges',
] as const;

export const resourceTechnologies = [
  'Python',
  '.NET',
  'JavaScript',
  'TypeScript',
  'Azure AI',
  'OpenAI',
  'Anthropic',
  'Google Gemini',
  'Ollama',
  'Hugging Face',
  'LangChain',
  'LangGraph',
  'Semantic Kernel',
  'AutoGen',
  'CrewAI',
  'LlamaIndex',
  'MCP',
  'Chroma',
  'Qdrant',
  'Pinecone',
  'Weaviate',
  'pgvector',
  'TensorFlow',
  'PyTorch',
  'Scikit-Learn',
] as const;

export const resourceTypes = [
  'Course',
  'Video',
  'GitHub Repository',
  'Blog',
  'Documentation',
  'Research Paper',
  'Toolkit',
  'Open Source Project',
  'Dataset',
  'Project Guide',
  'Certification',
  'Hands-on Lab',
  'Hackathon',
  'Roadmap',
  'Benchmark',
  'YouTube Channel',
  'Newsletter',
  'Podcast',
  'Community',
] as const;
export type ResourceType = (typeof resourceTypes)[number];

export type HubResource = {
  id: string;
  title: string;
  description: string;
  category: (typeof resourceCategories)[number];
  level: ResourceLevel;
  technology: string[];
  resourceType: ResourceType;
  tags: string[];
  provider: string;
  duration: string | null;
  cost: string;
  url: string | null;
  githubUrl: string | null;
  thumbnail: string | null;
  rating: number | null;
  popularity: number | null;
  featured: boolean;
  /** Date this entry was added to the hub, not the upstream resource's release date. */
  lastUpdated: string;
  learningPath: string;
};

type ResourceInput = Omit<HubResource, 'duration' | 'featured' | 'githubUrl' | 'lastUpdated' | 'popularity' | 'rating' | 'thumbnail'> & {
  featured?: boolean;
  duration?: string | null;
  githubUrl?: string | null;
  popularity?: number | null;
  rating?: number | null;
};

const addedOn = '2026-11-29';
const resource = (input: ResourceInput): HubResource => ({
  duration: null,
  featured: false,
  githubUrl: null,
  lastUpdated: addedOn,
  popularity: null,
  rating: null,
  thumbnail: null,
  ...input,
});

export const learningPaths = [
  { id: 'ai-foundations', title: 'AI Foundations', summary: 'Build grounding in AI, machine learning and data science before specialising.', resourceIds: ['ai-for-beginners', 'ml-for-beginners', 'data-science-for-beginners'] },
  { id: 'generative-ai', title: 'Generative AI', summary: 'Understand generative AI concepts and practise building with current tools.', resourceIds: ['genai-for-beginners', 'microsoft-genai-series', 'genai-video-series'] },
  { id: 'llm-engineering', title: 'LLM Engineering', summary: 'Move from transformer concepts to training and adapting language models.', resourceIds: ['hugging-face-course', 'llms-from-scratch', 'nanogpt', 'neural-networks-zero-to-hero'] },
  { id: 'rag-engineering', title: 'RAG Engineering', summary: 'Learn retrieval, indexing and evaluation patterns for knowledge-grounded applications.', resourceIds: ['llm-zoomcamp', 'rag-from-scratch', 'llamaindex'] },
  { id: 'ai-agents', title: 'AI Agents', summary: 'Compare agent frameworks and learn to build tool-using workflows.', resourceIds: ['semantic-kernel', 'autogen', 'langgraph', 'crewai', 'learn-agentic-ai'] },
  { id: 'open-source-ai', title: 'Open Source AI', summary: 'Explore open models and tools for running AI locally and in your own environment.', resourceIds: ['hugging-face-models', 'ollama', 'open-webui', 'lm-studio', 'llama-cpp', 'anythingllm'] },
  { id: 'mlops-llmops', title: 'MLOps & LLMOps', summary: 'Explore experiment tracking, observability and operational practices for AI systems.', resourceIds: ['mlflow', 'weights-biases', 'opentelemetry', 'arize-phoenix', 'langsmith'] },
] as const;

export const resources: HubResource[] = [
  resource({ id: 'ai-for-beginners', title: 'AI For Beginners', description: 'A project-based introduction to artificial intelligence concepts and applications.', category: 'AI Foundations', level: 'Beginner', technology: ['Python'], resourceType: 'GitHub Repository', tags: ['curriculum', 'hands-on', 'foundations'], provider: 'Microsoft', cost: 'Free', url: 'https://github.com/microsoft/AI-For-Beginners', githubUrl: 'https://github.com/microsoft/AI-For-Beginners', featured: true, learningPath: 'ai-foundations' }),
  resource({ id: 'ml-for-beginners', title: 'ML For Beginners', description: 'A practical, project-led curriculum covering core machine-learning ideas.', category: 'Machine Learning', level: 'Beginner', technology: ['Python', 'Scikit-Learn'], resourceType: 'GitHub Repository', tags: ['curriculum', 'projects', 'foundations'], provider: 'Microsoft', cost: 'Free', url: 'https://github.com/microsoft/ML-For-Beginners', githubUrl: 'https://github.com/microsoft/ML-For-Beginners', featured: true, learningPath: 'ai-foundations' }),
  resource({ id: 'data-science-for-beginners', title: 'Data Science For Beginners', description: 'A beginner curriculum that introduces data science through guided projects.', category: 'Data Science', level: 'Beginner', technology: ['Python', 'Scikit-Learn'], resourceType: 'GitHub Repository', tags: ['curriculum', 'data', 'projects'], provider: 'Microsoft', cost: 'Free', url: 'https://github.com/microsoft/Data-Science-For-Beginners', githubUrl: 'https://github.com/microsoft/Data-Science-For-Beginners', featured: true, learningPath: 'ai-foundations' }),
  resource({ id: 'genai-for-beginners', title: 'Generative AI For Beginners', description: 'A hands-on course introducing generative AI concepts and application patterns.', category: 'Generative AI', level: 'Beginner', technology: ['Python', 'JavaScript', 'Azure AI', 'OpenAI'], resourceType: 'GitHub Repository', tags: ['course', 'hands-on', 'LLMs'], provider: 'Microsoft', cost: 'Free; model or cloud usage may incur charges', url: 'https://github.com/microsoft/generative-ai-for-beginners', githubUrl: 'https://github.com/microsoft/generative-ai-for-beginners', featured: true, learningPath: 'generative-ai' }),
  resource({ id: 'microsoft-genai-series', title: 'Microsoft Learn: Generative AI', description: 'Microsoft Learn modules and learning paths for generative AI topics.', category: 'Generative AI', level: 'Beginner', technology: ['Azure AI'], resourceType: 'Course', tags: ['Microsoft Learn', 'learning path'], provider: 'Microsoft Learn', cost: 'Free', url: 'https://microsoft.github.io/generative-ai-for-beginners/', featured: true, learningPath: 'generative-ai' }),
  resource({ id: 'genai-video-series', title: 'Generative AI For Beginners video series', description: 'Video lessons accompanying the Generative AI For Beginners curriculum.', category: 'Generative AI', level: 'Beginner', technology: ['Azure AI'], resourceType: 'Video', tags: ['video series', 'course'], provider: 'Microsoft Learn', cost: 'Free', url: 'https://learn.microsoft.com/en-us/shows/generative-ai-for-beginners/', learningPath: 'generative-ai' }),
  resource({ id: 'hugging-face-course', title: 'Hugging Face LLM Course', description: 'Learn about language models and the Hugging Face ecosystem with practical exercises.', category: 'LLM Fundamentals', level: 'Intermediate', technology: ['Python', 'Hugging Face', 'PyTorch'], resourceType: 'Course', tags: ['transformers', 'NLP', 'course'], provider: 'Hugging Face', cost: 'Free', url: 'https://huggingface.co/learn', featured: true, learningPath: 'llm-engineering' }),
  resource({ id: 'llms-from-scratch', title: 'LLMs From Scratch', description: 'An open, code-first guide to implementing a language model step by step.', category: 'LLM Fundamentals', level: 'Advanced', technology: ['Python', 'PyTorch'], resourceType: 'GitHub Repository', tags: ['implementation', 'transformers', 'book'], provider: 'Sebastian Raschka', cost: 'Free repository; book availability may vary', url: 'https://github.com/rasbt/LLMs-from-scratch', githubUrl: 'https://github.com/rasbt/LLMs-from-scratch', featured: true, learningPath: 'llm-engineering' }),
  resource({ id: 'nanogpt', title: 'nanoGPT', description: 'A compact repository for training and fine-tuning GPT-style models.', category: 'LLM Fundamentals', level: 'Advanced', technology: ['Python', 'PyTorch'], resourceType: 'GitHub Repository', tags: ['training', 'transformers', 'code'], provider: 'Andrej Karpathy', cost: 'Free; compute resources may incur charges', url: 'https://github.com/karpathy/nanoGPT', githubUrl: 'https://github.com/karpathy/nanoGPT', learningPath: 'llm-engineering' }),
  resource({ id: 'neural-networks-zero-to-hero', title: 'Neural Networks: Zero to Hero', description: 'A video course that builds neural-network understanding from first principles.', category: 'Deep Learning', level: 'Intermediate', technology: ['Python', 'PyTorch'], resourceType: 'Video', tags: ['neural networks', 'video course'], provider: 'Andrej Karpathy', cost: 'Free', url: 'https://github.com/karpathy/nn-zero-to-hero', githubUrl: 'https://github.com/karpathy/nn-zero-to-hero', learningPath: 'llm-engineering' }),
  resource({ id: 'llm-zoomcamp', title: 'LLM Zoomcamp', description: 'A practical course covering LLM application development, search and evaluation.', category: 'Retrieval Augmented Generation (RAG)', level: 'Intermediate', technology: ['Python', 'OpenAI'], resourceType: 'Course', tags: ['cohort course', 'search', 'evaluation'], provider: 'DataTalks.Club', cost: 'Free', url: 'https://github.com/DataTalksClub/llm-zoomcamp', githubUrl: 'https://github.com/DataTalksClub/llm-zoomcamp', featured: true, learningPath: 'rag-engineering' }),
  resource({ id: 'rag-from-scratch', title: 'RAG From Scratch', description: 'An illustrated, code-oriented exploration of retrieval augmented generation patterns.', category: 'Retrieval Augmented Generation (RAG)', level: 'Intermediate', technology: ['Python', 'LangChain'], resourceType: 'GitHub Repository', tags: ['retrieval', 'notebooks', 'RAG'], provider: 'LangChain', cost: 'Free', url: 'https://github.com/langchain-ai/rag-from-scratch', githubUrl: 'https://github.com/langchain-ai/rag-from-scratch', featured: true, learningPath: 'rag-engineering' }),
  resource({ id: 'llamaindex', title: 'LlamaIndex', description: 'Documentation and examples for connecting language models to private and public data.', category: 'Retrieval Augmented Generation (RAG)', level: 'Intermediate', technology: ['Python', 'LlamaIndex'], resourceType: 'Documentation', tags: ['data connectors', 'RAG', 'framework'], provider: 'LlamaIndex', cost: 'Free documentation; hosted services may have separate terms', url: 'https://www.llamaindex.ai', featured: true, learningPath: 'rag-engineering' }),
  resource({ id: 'semantic-kernel', title: 'Semantic Kernel', description: 'An open-source SDK for integrating AI services, plugins and application logic.', category: 'AI Agents', level: 'Intermediate', technology: ['.NET', 'Python', 'Java', 'Semantic Kernel'], resourceType: 'Open Source Project', tags: ['SDK', 'plugins', 'Microsoft'], provider: 'Microsoft', cost: 'Free; model or cloud usage may incur charges', url: 'https://github.com/microsoft/semantic-kernel', githubUrl: 'https://github.com/microsoft/semantic-kernel', featured: true, learningPath: 'ai-agents' }),
  resource({ id: 'autogen', title: 'AutoGen', description: 'An open-source programming framework for building multi-agent AI applications.', category: 'Multi-Agent Systems', level: 'Advanced', technology: ['Python', '.NET', 'AutoGen'], resourceType: 'Open Source Project', tags: ['agents', 'framework', 'Microsoft'], provider: 'Microsoft', cost: 'Free; model or cloud usage may incur charges', url: 'https://github.com/microsoft/autogen', githubUrl: 'https://github.com/microsoft/autogen', learningPath: 'ai-agents' }),
  resource({ id: 'langgraph', title: 'LangGraph', description: 'Documentation and code for building stateful, controllable agent workflows.', category: 'Agentic AI', level: 'Advanced', technology: ['Python', 'JavaScript', 'TypeScript', 'LangGraph'], resourceType: 'Open Source Project', tags: ['agents', 'graph workflows', 'LangChain'], provider: 'LangChain', cost: 'Free; hosted services may have separate terms', url: 'https://github.com/langchain-ai/langgraph', githubUrl: 'https://github.com/langchain-ai/langgraph', featured: true, learningPath: 'ai-agents' }),
  resource({ id: 'crewai', title: 'CrewAI', description: 'An open-source framework for orchestrating role-based agent teams and workflows.', category: 'Multi-Agent Systems', level: 'Intermediate', technology: ['Python', 'CrewAI'], resourceType: 'Open Source Project', tags: ['agents', 'orchestration', 'framework'], provider: 'CrewAI', cost: 'Free; model usage may incur charges', url: 'https://github.com/crewAIInc/crewAI', githubUrl: 'https://github.com/crewAIInc/crewAI', learningPath: 'ai-agents' }),
  resource({ id: 'learn-agentic-ai', title: 'Learn Agentic AI', description: 'An open learning repository about agentic AI concepts, patterns and projects.', category: 'Agentic AI', level: 'Intermediate', technology: ['Python'], resourceType: 'GitHub Repository', tags: ['roadmap', 'agents', 'projects'], provider: 'Panaversity', cost: 'Free', url: 'https://github.com/panaversity/learn-agentic-ai', githubUrl: 'https://github.com/panaversity/learn-agentic-ai', learningPath: 'ai-agents' }),
  resource({ id: 'hugging-face-models', title: 'Hugging Face Models', description: 'Browse open model cards, capabilities, licences and available downloads.', category: 'Open Source Models', level: 'Intermediate', technology: ['Hugging Face'], resourceType: 'Toolkit', tags: ['model hub', 'model cards', 'licences'], provider: 'Hugging Face', cost: 'Free to browse; hosting and compute options may incur charges', url: 'https://huggingface.co/models', featured: true, learningPath: 'open-source-ai' }),
  resource({ id: 'ollama', title: 'Ollama', description: 'Tools and documentation for running supported language models locally.', category: 'Local AI', level: 'Intermediate', technology: ['Ollama'], resourceType: 'Open Source Project', tags: ['local inference', 'models', 'runtime'], provider: 'Ollama', cost: 'Free software; hardware and model terms vary', url: 'https://ollama.com', featured: true, learningPath: 'open-source-ai' }),
  resource({ id: 'open-webui', title: 'Open WebUI', description: 'An open-source interface for working with locally hosted and supported AI models.', category: 'Local AI', level: 'Intermediate', technology: ['Ollama'], resourceType: 'Open Source Project', tags: ['local AI', 'interface', 'self-hosted'], provider: 'Open WebUI', cost: 'Free software; hosting and model usage may incur charges', url: 'https://github.com/open-webui/open-webui', githubUrl: 'https://github.com/open-webui/open-webui', learningPath: 'open-source-ai' }),
  resource({ id: 'lm-studio', title: 'LM Studio', description: 'A desktop tool for discovering and experimenting with locally run language models.', category: 'Local AI', level: 'Beginner', technology: ['Ollama'], resourceType: 'Toolkit', tags: ['desktop', 'local inference', 'models'], provider: 'LM Studio', cost: 'Check provider terms for current use', url: 'https://lmstudio.ai', learningPath: 'open-source-ai' }),
  resource({ id: 'llama-cpp', title: 'llama.cpp', description: 'A C/C++ implementation for running supported language models across varied hardware.', category: 'Local AI', level: 'Advanced', technology: ['Python'], resourceType: 'Open Source Project', tags: ['inference', 'quantisation', 'C++'], provider: 'ggerganov', cost: 'Free software; model licences vary', url: 'https://github.com/ggerganov/llama.cpp', githubUrl: 'https://github.com/ggerganov/llama.cpp', learningPath: 'open-source-ai' }),
  resource({ id: 'anythingllm', title: 'AnythingLLM', description: 'An application for exploring document-grounded AI workflows and local model integrations.', category: 'Local AI', level: 'Beginner', technology: ['Ollama'], resourceType: 'Open Source Project', tags: ['documents', 'RAG', 'local AI'], provider: 'Mintplex Labs', cost: 'Free software; model and hosting terms may vary', url: 'https://anythingllm.com', learningPath: 'open-source-ai' }),
  resource({ id: 'mlflow', title: 'MLflow', description: 'Open-source tools for tracking experiments and managing the machine-learning lifecycle.', category: 'MLOps', level: 'Intermediate', technology: ['Python'], resourceType: 'Open Source Project', tags: ['experiment tracking', 'model lifecycle', 'MLOps'], provider: 'MLflow', cost: 'Free software; hosted services may have separate terms', url: 'https://mlflow.org', featured: true, learningPath: 'mlops-llmops' }),
  resource({ id: 'weights-biases', title: 'Weights & Biases', description: 'Tools and learning material for experiment tracking, model evaluation and collaboration.', category: 'MLOps', level: 'Intermediate', technology: ['Python', 'PyTorch'], resourceType: 'Toolkit', tags: ['experiments', 'evaluation', 'tracking'], provider: 'Weights & Biases', cost: 'Free tier and paid options; check current provider terms', url: 'https://wandb.ai', learningPath: 'mlops-llmops' }),
  resource({ id: 'opentelemetry', title: 'OpenTelemetry', description: 'Vendor-neutral observability standards and instrumentation for traces, metrics and logs.', category: 'LLMOps', level: 'Advanced', technology: ['Python', '.NET', 'JavaScript', 'TypeScript'], resourceType: 'Documentation', tags: ['observability', 'telemetry', 'open standard'], provider: 'OpenTelemetry', cost: 'Free and open source', url: 'https://opentelemetry.io', learningPath: 'mlops-llmops' }),
  resource({ id: 'arize-phoenix', title: 'Arize Phoenix', description: 'Open-source observability and evaluation tooling for AI and LLM applications.', category: 'LLMOps', level: 'Advanced', technology: ['Python', 'OpenAI'], resourceType: 'Open Source Project', tags: ['tracing', 'evaluation', 'observability'], provider: 'Arize AI', cost: 'Free software; hosted offerings may have separate terms', url: 'https://phoenix.arize.com', learningPath: 'mlops-llmops' }),
  resource({ id: 'langsmith', title: 'LangSmith', description: 'Tools for tracing, evaluating and improving LLM application workflows.', category: 'LLMOps', level: 'Intermediate', technology: ['LangChain', 'LangGraph'], resourceType: 'Toolkit', tags: ['tracing', 'evaluation', 'observability'], provider: 'LangChain', cost: 'Free tier and paid options; check current provider terms', url: 'https://smith.langchain.com', learningPath: 'mlops-llmops' }),
  resource({ id: 'microsoft-learn-ai', title: 'Microsoft Learn: AI training', description: 'Browse free learning modules and paths covering AI and cloud topics.', category: 'Cloud AI', level: 'Beginner', technology: ['Azure AI'], resourceType: 'Course', tags: ['Microsoft Learning', 'Azure AI', 'learning paths'], provider: 'Microsoft Learn', cost: 'Free; cloud exercises may require an approved environment', url: 'https://learn.microsoft.com/en-us/training/browse/', featured: true, learningPath: 'generative-ai' }),
  resource({ id: 'openai-api-docs', title: 'OpenAI API documentation', description: 'Official API documentation, concepts and implementation references.', category: 'Generative AI', level: 'Intermediate', technology: ['OpenAI', 'Python', 'JavaScript'], resourceType: 'Documentation', tags: ['API', 'documentation', 'LLMs'], provider: 'OpenAI', cost: 'Docs are free; API use may incur charges', url: 'https://developers.openai.com/api/docs', learningPath: 'generative-ai' }),
  resource({ id: 'anthropic-academy', title: 'Claude Academy', description: 'Learning material for Claude workflows and effective AI use.', category: 'Prompt Engineering', level: 'Beginner', technology: ['Anthropic'], resourceType: 'Course', tags: ['Anthropic', 'prompting', 'learning'], provider: 'Anthropic', cost: 'Free learning material; product usage may incur charges', url: 'https://academy.claude.com/', learningPath: 'generative-ai' }),
  resource({ id: 'mermaid-live', title: 'Mermaid Live Editor', description: 'Create and preview text-based diagrams for architecture and technical notes.', category: 'AI Foundations', level: 'Beginner', technology: ['JavaScript'], resourceType: 'Toolkit', tags: ['diagrams', 'engineering tools'], provider: 'Mermaid', cost: 'Free', url: 'https://mermaid.live', learningPath: 'ai-foundations' }),

  ...([
    ['ai-chatbot', 'AI Chatbot', 'Build a conversational interface with clear input handling, safe responses and a small set of test prompts.', 'Beginner', ['chatbot', 'prompting', 'API']],
    ['resume-analyzer', 'Resume Analyzer', 'Extract structured information from a sample CV and explain each suggested match with evidence.', 'Beginner', ['structured output', 'evaluation', 'documents']],
    ['document-summariser', 'Document Summariser', 'Summarise a public-domain or self-authored document and compare the result against a short checklist.', 'Beginner', ['summarisation', 'documents', 'evaluation']],
    ['meeting-notes-generator', 'Meeting Notes Generator', 'Turn a supplied transcript into decisions, action items and open questions, then verify every item against the source.', 'Beginner', ['summarisation', 'speech', 'grounding']],
    ['sentiment-analyser', 'Sentiment Analyser', 'Create a small text classifier and report where its predictions are uncertain or biased.', 'Beginner', ['NLP', 'classification', 'evaluation']],
    ['rag-chatbot', 'RAG Chatbot', 'Build a question-answering assistant over a small, cited document collection.', 'Intermediate', ['RAG', 'retrieval', 'citations']],
    ['ai-search-engine', 'AI Search Engine', 'Combine keyword and semantic retrieval, then compare relevance on a labelled query set.', 'Intermediate', ['search', 'embeddings', 'retrieval']],
    ['ai-coding-assistant', 'AI Coding Assistant', 'Create a code helper that answers from a bounded repository context and links to source files.', 'Intermediate', ['coding agents', 'tools', 'grounding']],
    ['ai-tutor', 'AI Tutor', 'Design a tutor that offers hints before answers and checks learning with short, topic-aligned questions.', 'Intermediate', ['education', 'guardrails', 'evaluation']],
    ['knowledge-base-assistant', 'Knowledge Base Assistant', 'Build a source-grounded assistant with document updates, access boundaries and a small evaluation set.', 'Intermediate', ['RAG', 'security', 'evaluation']],
    ['multi-agent-research', 'Multi-Agent Research System', 'Prototype a reviewable research workflow with scoped tools, citations and human approval gates.', 'Advanced', ['multi-agent', 'research', 'human review']],
    ['autonomous-workflow-agent', 'Autonomous Workflow Agent', 'Orchestrate a bounded workflow with explicit permissions, retries, audit events and a human stop control.', 'Advanced', ['agents', 'workflow', 'safety']],
    ['ai-devops-assistant', 'AI DevOps Assistant', 'Build a read-only assistant for summarising CI failures and linking explanations to logs and documentation.', 'Advanced', ['DevOps', 'agents', 'observability']],
    ['enterprise-copilot', 'Enterprise Copilot', 'Design a permission-aware assistant over approved organisational content with access checks and auditability.', 'Advanced', ['enterprise', 'security', 'RAG']],
    ['production-rag-platform', 'Production RAG Platform', 'Plan a deployable retrieval service with ingestion checks, evaluation, monitoring and a rollback strategy.', 'Advanced', ['RAG', 'LLMOps', 'production']],
  ] as const).map(([id, title, description, level, tags]) => resource({
    id,
    title,
    description,
    category: 'Project Ideas',
    level,
    technology: ['Python', 'OpenAI'],
    resourceType: 'Project Guide',
    tags: [...tags],
    provider: 'AI Learning Hub project brief',
    cost: 'Free project idea; model or hosting use may incur charges',
    url: null,
    featured: ['rag-chatbot', 'ai-tutor', 'multi-agent-research'].includes(id),
    learningPath: level === 'Beginner' ? 'ai-foundations' : level === 'Intermediate' ? 'rag-engineering' : 'ai-agents',
  })),
];

export const featuredCollections = [
  { title: 'Microsoft Learning', provider: 'Microsoft', url: 'https://learn.microsoft.com/en-us/training/browse/', description: 'Official learning paths and modules.' },
  { title: 'Hugging Face Learning', provider: 'Hugging Face', url: 'https://huggingface.co/learn', description: 'Courses and practical model resources.' },
  { title: 'DeepLearning.AI', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/', description: 'Short courses and learning programmes; availability varies.' },
  { title: 'OpenAI Resources', provider: 'OpenAI', url: 'https://developers.openai.com/resources/', description: 'Developer documentation and learning resources.' },
  { title: 'Azure AI Learning', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/training/azure/ai-services', description: 'Azure AI learning and documentation.' },
  { title: 'LangChain Resources', provider: 'LangChain', url: 'https://python.langchain.com/docs/introduction/', description: 'Framework documentation, guides and examples.' },
  { title: 'Semantic Kernel Resources', provider: 'Microsoft', url: 'https://learn.microsoft.com/en-us/semantic-kernel/overview/', description: 'SDK documentation and learning guides.' },
] as const;

export const weeklyChallenges = [
  { id: 'cite-your-answers', title: 'Cite every answer', brief: 'Add source links to a small document assistant. Test one answerable and one unanswerable question.' },
  { id: 'compare-retrieval', title: 'Compare retrieval strategies', brief: 'Use a tiny labelled query set to compare keyword search with semantic retrieval. Record misses and false matches.' },
  { id: 'review-agent-tools', title: 'Review an agent tool boundary', brief: 'Define one read-only tool, list its allowed inputs and test how invalid inputs are rejected.' },
] as const;
