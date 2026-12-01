import { profile } from '../data/profile';

export interface KnowledgeEntry {
  id: string;
  source: string;
  anchor: string;
  text: string;
}

export interface Answer {
  text: string;
  source: string;
  anchor: string;
}

const STOPWORDS = new Set(
  'a an and are as at be by can did do does for from has have he her his how i in is it its me of on or she so that the their them there they this to was what when where which who why will with you your about tell use uses using know '.split(
    ' ',
  ),
);

const SYNONYMS: Record<string, string[]> = {
  job: ['experience', 'role', 'work', 'company'],
  work: ['experience', 'company', 'role'],
  employer: ['company', 'experience'],
  company: ['experience'],
  worked: ['experience', 'company'],
  study: ['education'],
  studied: ['education'],
  degree: ['education'],
  college: ['education'],
  university: ['education'],
  award: ['recognition'],
  prize: ['award'],
  contact: ['email', 'reach'],
  hire: ['contact', 'email', 'remote'],
  reach: ['contact', 'email'],
  built: ['project'],
  build: ['project'],
  tech: ['skill', 'stack'],
  technology: ['skill', 'stack'],
  technologies: ['skill', 'stack'],
  tools: ['skill', 'stack'],
  ai: ['genai', 'llm', 'rag', 'agentic'],
  llm: ['genai', 'local', 'open-weight'],
  devops: ['docker', 'kubernetes', 'argocd', 'helm'],
  monitoring: ['observability', 'prometheus', 'grafana'],
  based: ['location'],
  live: ['location'],
  located: ['location'],
  resume: ['resume', 'download'],
  cv: ['resume', 'download'],
  instagram: ['learning', 'suryareddy.ai'],
  learn: ['learning'],
};

export function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9.+#\- ]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.\-]+|[.\-]+$/g, ''))
    .filter((t) => t.length > 1 && !STOPWORDS.has(t))
    .map(stem);
}

function stem(token: string): string {
  if (token.length > 4 && token.endsWith('ies')) return token.slice(0, -3) + 'y';
  if (token.length > 3 && token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);
  return token;
}

function buildKnowledge(): KnowledgeEntry[] {
  const p = profile;
  const entries: KnowledgeEntry[] = [
    {
      id: 'overview',
      source: 'About',
      anchor: 'home',
      text: `${p.name} is a ${p.headline} with ${p.experienceBadge.toLowerCase()}. ${p.valueProp}`,
    },
    {
      id: 'location',
      source: 'About',
      anchor: 'home',
      text: `${p.name} is based in ${p.location}.`,
    },
    {
      id: 'contact',
      source: 'Contact',
      anchor: 'contact',
      text: `You can contact ${p.name} by email at ${p.email}, on GitHub (${p.social.github}), or via the ${p.learningBrand} Instagram page.`,
    },
    {
      id: 'resume',
      source: 'Resume',
      anchor: 'home',
      text: 'The resume is available as a PDF through the Download Resume button in the navigation bar and hero section.',
    },
  ];

  p.experience.forEach((e, i) => {
    entries.push({
      id: `exp-${i}`,
      source: 'Experience',
      anchor: 'experience',
      text: `${p.name} worked at ${e.company}${e.formerly ? ` (${e.formerly})` : ''} as ${e.role} (${e.period}). ${e.points.join(' ')}`,
    });
  });

  p.education.forEach((e, i) => {
    entries.push({
      id: `edu-${i}`,
      source: 'Education',
      anchor: 'education',
      text: `${e.degree} education at ${e.institution} (${e.period}).`,
    });
  });

  p.awards.forEach((a, i) => {
    entries.push({
      id: `award-${i}`,
      source: 'Awards',
      anchor: 'awards',
      text: `Award: ${a.title} (${a.org}) — ${a.context}`,
    });
  });

  p.projects.forEach((pr, i) => {
    entries.push({
      id: `proj-${i}`,
      source: 'Projects',
      anchor: 'projects',
      text: `Project ${pr.name} (${pr.category}): ${pr.summary} Tech stack: ${pr.stack.join(', ')}. ${pr.context}.`,
    });
  });

  p.skills.forEach((s, i) => {
    entries.push({
      id: `skill-${i}`,
      source: 'Skills',
      anchor: 'skills',
      text: `Skills — ${s.group}: ${s.skills.join(', ')}.`,
    });
  });

  entries.push({
    id: 'learning',
    source: 'Learning Hub',
    anchor: 'learning',
    text: `${p.learningBrand}: ${p.learningHub.blurb} Topics include ${p.learningHub.topics.map((t) => t.title).join('; ')}.`,
  });

  return entries;
}

// Words that signal a question is about a given kind of entry, used to boost it.
const TOPIC_KEYWORDS: Record<string, string> = {
  Experience: 'experience work worked job company employer role career',
  Education: 'education study studied degree college university school',
  Awards: 'award awards recognition prize won',
  Projects: 'project projects built build',
  Skills: 'skill skills tech technology tools stack',
  Contact: 'contact email reach hire',
  Resume: 'resume cv download',
  'Learning Hub': 'learning learn instagram',
};

const knowledge = buildKnowledge();
const indexed = knowledge.map((entry) => ({
  entry,
  tokens: new Set(tokenize(entry.text)),
  topics: new Set(tokenize(TOPIC_KEYWORDS[entry.source] ?? '')),
}));

const docFreq = new Map<string, number>();
indexed.forEach(({ tokens }) => tokens.forEach((t) => docFreq.set(t, (docFreq.get(t) ?? 0) + 1)));

function idf(token: string): number {
  return Math.log(1 + indexed.length / (1 + (docFreq.get(token) ?? 0)));
}

function expandQuery(question: string): string[] {
  const base = tokenize(question);
  const expanded = new Set(base);
  base.forEach((t) => SYNONYMS[t]?.forEach((s) => expanded.add(stem(s))));
  return [...expanded];
}

export function askProfile(question: string, limit = 2): Answer[] {
  const query = expandQuery(question).filter((t) => t !== 'surya' && t !== 'reddy');
  if (query.length === 0) {
    const overview = indexed.find((i) => i.entry.id === 'overview')!.entry;
    return /\w/.test(question) ? [{ text: overview.text, source: overview.source, anchor: overview.anchor }] : [];
  }

  const scored = indexed
    .map(({ entry, tokens, topics }) => {
      let score = 0;
      query.forEach((t) => {
        if (tokens.has(t)) score += idf(t);
        if (topics.has(t)) score += 1.5 * idf(t);
      });
      // Mild length normalization so long entries don't win on volume alone.
      return { entry, score: score / Math.pow(tokens.size, 0.2) };
    })
    .filter((s) => s.score > 0.9)
    .sort((a, b) => b.score - a.score);

  // Drop weak runners-up so secondary answers stay relevant.
  return scored
    .filter((s) => s.score >= scored[0].score * 0.75)
    .slice(0, limit)
    .map(({ entry }) => ({ text: entry.text, source: entry.source, anchor: entry.anchor }));
}

export const suggestedQuestions = [
  'What does Surya do?',
  'Which projects use RAG?',
  'Where has he worked?',
  'What cloud and DevOps tools does he use?',
  'What awards has he won?',
  'How can I contact him?',
];

// Vocabulary used to detect what a job description asks for.
const JD_VOCABULARY: Record<string, string[]> = {
  'Node.js': ['node.js', 'nodejs', 'node'],
  TypeScript: ['typescript'],
  JavaScript: ['javascript'],
  Python: ['python'],
  FastAPI: ['fastapi'],
  React: ['react', 'react.js', 'reactjs'],
  Angular: ['angular'],
  'Java': ['java'],
  '.NET': ['.net', 'dotnet', 'c#'],
  SQL: ['sql'],
  RAG: ['rag', 'retrieval-augmented', 'retrieval augmented'],
  LangChain: ['langchain'],
  MCP: ['mcp', 'model context protocol'],
  'LLMs': ['llm', 'llms', 'large language model'],
  'Generative AI': ['generative ai', 'genai', 'gen ai'],
  'AI Agents': ['agentic', 'ai agent', 'ai agents', 'agents'],
  'pgvector / Vector DB': ['pgvector', 'vector database', 'vector search', 'embeddings'],
  PostgreSQL: ['postgresql', 'postgres'],
  Docker: ['docker', 'container'],
  Kubernetes: ['kubernetes', 'k8s'],
  ArgoCD: ['argocd', 'argo cd'],
  Helm: ['helm'],
  'GitHub Actions': ['github actions'],
  'CI/CD': ['ci/cd', 'cicd', 'ci cd'],
  GitOps: ['gitops'],
  AWS: ['aws'],
  Azure: ['azure'],
  SSO: ['sso', 'single sign-on'],
  Prometheus: ['prometheus'],
  Grafana: ['grafana'],
  Loki: ['loki'],
  Observability: ['observability'],
  'REST APIs': ['rest api', 'restful', 'apis'],
  Microservices: ['microservice'],
  Testing: ['automated testing', 'unit test', 'e2e'],
  Terraform: ['terraform'],
  'Spring Boot': ['spring boot'],
};

// Which vocabulary entries the profile genuinely covers.
const PROFILE_COVERAGE = new Set([
  'Node.js',
  'TypeScript',
  'Python',
  'FastAPI',
  'React',
  'RAG',
  'LangChain',
  'MCP',
  'LLMs',
  'Generative AI',
  'AI Agents',
  'pgvector / Vector DB',
  'PostgreSQL',
  'Docker',
  'Kubernetes',
  'ArgoCD',
  'Helm',
  'GitHub Actions',
  'CI/CD',
  'GitOps',
  'AWS',
  'Azure',
  'SSO',
  'Prometheus',
  'Grafana',
  'Loki',
  'Observability',
  'Microservices',
]);

export interface FitResult {
  required: string[];
  matched: string[];
  gaps: string[];
  score: number;
  projects: { name: string; hits: number }[];
}

function mentions(text: string, term: string): boolean {
  const escaped = term.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, 'i').test(text);
}

export function analyzeJobFit(jobDescription: string): FitResult | null {
  const text = jobDescription.toLowerCase();
  const required = Object.entries(JD_VOCABULARY)
    .filter(([, terms]) => terms.some((t) => mentions(text, t)))
    .map(([label]) => label);

  if (required.length === 0) return null;

  const matched = required.filter((r) => PROFILE_COVERAGE.has(r));
  const gaps = required.filter((r) => !PROFILE_COVERAGE.has(r));

  const jdTokens = new Set(tokenize(jobDescription));
  const projects = profile.projects
    .map((pr) => {
      const tokens = tokenize(`${pr.summary} ${pr.stack.join(' ')} ${pr.category}`);
      return { name: pr.name, hits: new Set(tokens.filter((t) => jdTokens.has(t))).size };
    })
    .filter((p) => p.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 3);

  return {
    required,
    matched,
    gaps,
    score: Math.round((matched.length / required.length) * 100),
    projects,
  };
}
