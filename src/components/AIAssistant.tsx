import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Bot, CheckCircle2, Send, Sparkles, XCircle } from 'lucide-react';
import { analyzeJobFit, askProfile, suggestedQuestions } from '../lib/assistant';
import type { Answer, FitResult } from '../lib/assistant';

type Tab = 'ask' | 'fit';

interface Message {
  role: 'user' | 'assistant';
  question?: string;
  answers?: Answer[];
}

const NO_ANSWER =
  "I can only answer from the information on this portfolio — experience, projects, skills, education, awards, and contact. Try rephrasing, or pick one of the suggestions.";

function AskTab() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const logRef = useRef<HTMLDivElement>(null);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q) return;
    const answers = askProfile(q);
    setMessages((m) => [...m, { role: 'user', question: q }, { role: 'assistant', answers }]);
    setInput('');
    requestAnimationFrame(() => logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div>
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Conversation"
        className="max-h-96 min-h-[10rem] space-y-4 overflow-y-auto rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"
      >
        {messages.length === 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ask anything about Surya's experience, projects, or skills. Answers are retrieved from this site's data.
          </p>
        )}
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <p key={i} className="ml-auto w-fit max-w-[85%] rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white">
              {m.question}
            </p>
          ) : (
            <div key={i} className="max-w-[95%] space-y-2">
              {m.answers && m.answers.length > 0 ? (
                m.answers.map((a, j) => (
                  <div key={j} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed dark:border-slate-800 dark:bg-slate-900">
                    <p>{a.text}</p>
                    <a href={`#${a.anchor}`} className="mt-2 inline-block font-mono text-xs text-indigo-600 hover:underline dark:text-cyan-400">
                      Source: {a.source} ↗
                    </a>
                  </div>
                ))
              ) : (
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-800 dark:bg-slate-900">{NO_ANSWER}</p>
              )}
            </div>
          ),
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => ask(q)}
            className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {q}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="mt-4 flex gap-2">
        <label htmlFor="ask-input" className="sr-only">
          Ask a question about Surya
        </label>
        <input
          id="ask-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Which projects use pgvector?"
          maxLength={200}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
        <button type="submit" className="btn-primary" disabled={!input.trim()}>
          <Send size={16} aria-hidden="true" /> <span className="hidden sm:inline">Ask</span>
          <span className="sr-only sm:hidden">Ask</span>
        </button>
      </form>
    </div>
  );
}

function FitTab() {
  const [jd, setJd] = useState('');
  const [result, setResult] = useState<FitResult | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setResult(analyzeJobFit(jd));
    setSubmitted(true);
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <label htmlFor="jd-input" className="text-sm font-medium text-slate-800 dark:text-slate-200">
          Paste a job description
        </label>
        <textarea
          id="jd-input"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          rows={6}
          maxLength={8000}
          placeholder="Paste the role requirements here to see how they map to Surya's skills and projects…"
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
        />
        <div className="mt-3 flex items-center gap-3">
          <button type="submit" className="btn-primary" disabled={jd.trim().length < 10}>
            <Sparkles size={16} aria-hidden="true" /> Analyze fit
          </button>
          <p className="text-xs text-slate-500 dark:text-slate-400">Runs entirely in your browser. Nothing is sent anywhere.</p>
        </div>
      </form>

      <div aria-live="polite" className="mt-6">
        {submitted && !result && (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No recognizable technologies found in that text. Try pasting the full requirements section.
          </p>
        )}
        {result && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <p className="font-mono text-4xl font-bold text-indigo-600 dark:text-cyan-400">{result.score}%</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                keyword coverage — {result.matched.length} of {result.required.length} detected requirements appear in this portfolio.
                A keyword overlap, not a hiring judgement.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Matched</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {result.matched.length === 0 && <li className="text-sm text-slate-500">None</li>}
                  {result.matched.map((m) => (
                    <li key={m} className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-1 text-xs text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 size={12} aria-hidden="true" /> {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Not listed on this portfolio</h4>
                <ul className="flex flex-wrap gap-1.5">
                  {result.gaps.length === 0 && <li className="text-sm text-slate-500">None</li>}
                  {result.gaps.map((g) => (
                    <li key={g} className="inline-flex items-center gap-1 rounded-md bg-slate-500/10 px-2 py-1 text-xs text-slate-600 dark:text-slate-400">
                      <XCircle size={12} aria-hidden="true" /> {g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {result.projects.length > 0 && (
              <div>
                <h4 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Most relevant projects</h4>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {result.projects.map((p) => (
                    <li key={p.name}>
                      <a href="#projects" className="text-indigo-600 hover:underline dark:text-cyan-400">
                        {p.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AIAssistant() {
  const [tab, setTab] = useState<Tab>('ask');
  const tabs: { id: Tab; label: string }[] = [
    { id: 'ask', label: 'Ask about Surya' },
    { id: 'fit', label: 'Job fit analyzer' },
  ];

  return (
    <section id="ask-ai" className="section">
      <p className="eyebrow">AI features</p>
      <h2 className="h2 flex items-center gap-3">
        <Bot className="text-indigo-600 dark:text-cyan-400" aria-hidden="true" /> Ask Surya's portfolio
      </h2>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        A small retrieval-based assistant over this site's own data. It runs client-side with zero backend and no API cost, and only answers from
        what's published here.
      </p>

      <div className="card mt-8 p-4 sm:p-6">
        <div role="tablist" aria-label="AI features" className="mb-5 flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                tab === t.id
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500/20 dark:text-cyan-300'
                  : 'text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'ask' ? <AskTab /> : <FitTab />}
        </div>
      </div>
    </section>
  );
}
