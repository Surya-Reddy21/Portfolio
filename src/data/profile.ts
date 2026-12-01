export type ProjectCategory = 'GenAI / RAG' | 'Cloud & Backend' | 'Observability';

export interface DiagramStage {
  title: string;
  nodes: string[];
}

export interface Project {
  name: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  context: string;
  link?: string;
  diagram: { caption: string; stages: DiagramStage[] };
}

export interface Experience {
  company: string;
  formerly?: string;
  role: string;
  period: string;
  award: string;
  points: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface SkillGroup {
  group: string;
  skills: string[];
}

export interface Award {
  title: string;
  org: string;
  context: string;
}

export interface TopicCard {
  tag: string;
  title: string;
  blurb: string;
}

export interface Profile {
  name: string;
  headline: string;
  valueProp: string;
  location: string;
  experienceBadge: string;
  email: string;
  siteUrl: string;
  resumeFile: string;
  social: { github: string; linkedin: string; instagram: string };
  learningBrand: string;
  awards: Award[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  skills: SkillGroup[];
  learningHub: { blurb: string; topics: TopicCard[] };
}

export const projectCategories: ProjectCategory[] = ['GenAI / RAG', 'Cloud & Backend', 'Observability'];

// Phone number is intentionally never stored or displayed.
export const profile: Profile = {
  name: 'Surya Reddy',
  headline: 'Full-Stack & AI Engineer',
  valueProp:
    'I build cloud-native, full-stack platforms and production GenAI systems — from RAG pipelines and agentic workflows to GitOps delivery and observability.',
  location: 'Andhra Pradesh, India (Open to Remote)',
  experienceBadge: '3+ Years Experience',
  email: 'suryareddym18@gmail.com',
  siteUrl: 'https://surya-reddy21.github.io',
  resumeFile: 'resume.pdf',
  social: {
    github: 'https://github.com/Surya-Reddy21',
    // TODO: replace with the real LinkedIn handle before deploying.
    linkedin: 'https://linkedin.com/in/YOUR-LINKEDIN-HANDLE',
    // TODO: confirm the exact Instagram handle for SuryaReddy.AI.
    instagram: 'https://www.instagram.com/suryareddy.ai/',
  },
  learningBrand: 'SuryaReddy.AI',

  awards: [
    {
      title: 'Best Employee / Excellence Award',
      org: 'Sonata Software',
      context: 'High-impact delivery and technical leadership.',
    },
    {
      title: 'Bravo Award',
      org: 'NuSummit Technologies',
      context: 'Consistent engineering excellence and cross-team delivery.',
    },
  ],

  experience: [
    {
      company: 'Sonata Software',
      role: 'Senior Digital Engineer',
      period: 'April 2025 – Present',
      award: 'Best Employee / Excellence Award',
      points: [
        'Architecting and delivering full-stack, cloud-native, and Generative AI engineering solutions across modern backend services and React frontends.',
        'Engineering production observability pipelines, automated GitOps deployments, and AI-assisted operational workflows.',
        'Recognized with the Best Employee / Excellence Award for high-impact delivery and technical leadership.',
      ],
    },
    {
      company: 'NuSummit Technologies',
      formerly: 'formerly NSEIT',
      role: 'Associate System Analyst',
      period: 'August 2023 – February 2025',
      award: 'Bravo Award',
      points: [
        'Engineered and maintained multi-service workflow applications, SSO authentication flows, and backend APIs in containerized cloud environments.',
        'Streamlined CI/CD release automation and observability dashboards across production services.',
        'Awarded the Bravo Award for consistent engineering excellence and cross-team delivery.',
      ],
    },
  ],

  education: [
    {
      degree: 'M.Tech',
      institution: 'JNTUA College of Engineering, Ananthapuramu',
      period: '2021 – 2023',
    },
    {
      degree: 'B.Tech',
      institution: 'JNTUA College of Engineering, Ananthapuramu',
      period: '2016 – 2020',
    },
  ],

  projects: [
    {
      name: 'docMind',
      category: 'GenAI / RAG',
      summary:
        'Production-grade Retrieval-Augmented Generation (RAG) & Agentic AI application engineered with structured retrieval pipelines and tool-augmented workflows.',
      stack: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL (pgvector)', 'RAG', 'Agentic Workflows'],
      context: 'Personal production-grade GenAI project',
      diagram: {
        caption: 'RAG ingestion → pgvector retrieval → agent orchestration',
        stages: [
          { title: 'Ingestion', nodes: ['Documents', 'Chunk & Embed'] },
          { title: 'Retrieval', nodes: ['PostgreSQL (pgvector)', 'Structured Retrieval'] },
          { title: 'Orchestration', nodes: ['LangChain Agent', 'Tool Calls'] },
          { title: 'Serving', nodes: ['FastAPI', 'Grounded Answer'] },
        ],
      },
    },
    {
      name: 'EchoDoc',
      category: 'GenAI / RAG',
      summary:
        'Zero-API-cost personal RAG application powered by local open-weight LLMs for private document intelligence and retrieval.',
      stack: ['Local Open-Weight LLMs', 'RAG', 'Python', 'Vector Search'],
      context: 'Personal project on GitHub',
      link: 'https://github.com/Surya-Reddy21',
      diagram: {
        caption: 'Fully local RAG: no external API calls',
        stages: [
          { title: 'Ingestion', nodes: ['Private Documents', 'Chunk & Embed'] },
          { title: 'Retrieval', nodes: ['Vector Search', 'Top-k Context'] },
          { title: 'Generation', nodes: ['Local Open-Weight LLM', 'Answer'] },
        ],
      },
    },
    {
      name: 'Agentic AI Job Automation',
      category: 'GenAI / RAG',
      summary:
        'Local LLM-powered agentic workflow for semantic resume matching, role scoring, and automated job application pipelines.',
      stack: ['Local LLMs', 'MCP', 'Agentic Workflows', 'Python', 'Automation'],
      context: 'Personal Agentic AI automation system',
      diagram: {
        caption: 'Semantic matching and scoring driven by a local agent',
        stages: [
          { title: 'Inputs', nodes: ['Resume', 'Job Listings'] },
          { title: 'Matching', nodes: ['Semantic Matching', 'Role Scoring'] },
          { title: 'Agent', nodes: ['Local LLM', 'MCP Tools'] },
          { title: 'Output', nodes: ['Application Pipeline'] },
        ],
      },
    },
    {
      name: 'Enterprise Microservices & GitOps Platform',
      category: 'Cloud & Backend',
      summary:
        'Multi-service enterprise workflow platform spanning Web UI, Core Workflow API, SSO Authentication, and Document Services deployed via Docker, GitHub Actions, ArgoCD, Helm, and AWS EFS.',
      stack: ['Node.js', 'React.js', 'Docker', 'Kubernetes', 'ArgoCD', 'Helm', 'AWS EFS', 'SSO'],
      context: 'Enterprise Architecture Case Study (Private)',
      diagram: {
        caption: 'GitHub Actions → ArgoCD → Helm → Kubernetes + AWS EFS',
        stages: [
          { title: 'Build', nodes: ['GitHub Actions', 'Docker Image'] },
          { title: 'Deliver', nodes: ['Helm Chart', 'ArgoCD'] },
          { title: 'Runtime', nodes: ['Kubernetes', 'AWS EFS'] },
          { title: 'Services', nodes: ['Web UI', 'Workflow API', 'SSO Auth', 'Document Services'] },
        ],
      },
    },
    {
      name: 'Observability & AI Support Platform',
      category: 'Observability',
      summary:
        'End-to-end telemetry pipelines and Grafana dashboards (Prometheus, Loki, Grafana) paired with an AI-driven ticket triage & support platform.',
      stack: ['Prometheus', 'Loki', 'Grafana', 'Python', 'GenAI', 'Observability'],
      context: 'Enterprise Architecture Case Study (Private)',
      diagram: {
        caption: 'Services → Prometheus / Loki → Grafana + AI triage',
        stages: [
          { title: 'Services', nodes: ['Application Services'] },
          { title: 'Collect', nodes: ['Prometheus', 'Loki'] },
          { title: 'Visualize', nodes: ['Grafana Dashboards'] },
          { title: 'AI Triage', nodes: ['Ticket Triage', 'Support Platform'] },
        ],
      },
    },
  ],

  skills: [
    {
      group: 'Backend & Frontend',
      skills: ['Node.js', 'TypeScript', 'Python', 'FastAPI', 'React.js'],
    },
    {
      group: 'GenAI & Data',
      skills: [
        'RAG',
        'LangChain',
        'Model Context Protocol (MCP)',
        'Local Open-Weight LLMs',
        'Agentic Workflows',
        'PostgreSQL (pgvector)',
      ],
    },
    {
      group: 'Cloud & DevOps',
      skills: ['Docker', 'Kubernetes', 'ArgoCD', 'Helm', 'AWS EFS', 'Azure', 'GitHub Actions', 'SSO'],
    },
    {
      group: 'Observability',
      skills: ['Prometheus', 'Loki', 'Grafana'],
    },
  ],

  learningHub: {
    blurb:
      'An Instagram technical learning page documenting daily Full-Stack, System Design, and GenAI revision notes.',
    topics: [
      {
        tag: 'GenAI',
        title: 'RAG Chunking & pgvector',
        blurb: 'How chunk size and overlap shape retrieval quality, and storing embeddings in PostgreSQL.',
      },
      {
        tag: 'Agents',
        title: 'MCP Tool Architecture',
        blurb: 'Exposing tools to LLM agents through the Model Context Protocol.',
      },
      {
        tag: 'DevOps',
        title: 'Kubernetes GitOps with ArgoCD',
        blurb: 'Git as the source of truth: declarative deploys, sync, and rollbacks with Helm.',
      },
      {
        tag: 'System Design',
        title: 'Designing Multi-Service Workflows',
        blurb: 'Service boundaries, SSO, and shared storage across Web UI and API layers.',
      },
    ],
  },
};
