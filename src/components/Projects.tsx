import { useState } from 'react';
import { ChevronDown, ExternalLink, Lock, Network } from 'lucide-react';
import { profile, projectCategories } from '../data/profile';
import type { Project, ProjectCategory } from '../data/profile';
import ArchitectureDiagram from './ArchitectureDiagram';

type Filter = 'All' | ProjectCategory;

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = `diagram-${project.name.replace(/\W+/g, '-').toLowerCase()}`;

  return (
    <article className="card flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="badge text-indigo-600 dark:text-cyan-400">{project.category}</span>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            aria-label={`${project.name} on GitHub (opens in new tab)`}
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{project.name}</h3>
      <p className="mt-2 text-sm leading-relaxed">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.name} tech stack`}>
        {project.stack.map((t) => (
          <li key={t} className="badge">
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        {project.context.includes('Private') && <Lock size={12} aria-hidden="true" />}
        {project.context}
      </p>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="mt-5 inline-flex items-center gap-2 self-start rounded-md text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-cyan-400 dark:hover:text-cyan-300"
      >
        <Network size={16} aria-hidden="true" />
        {open ? 'Hide architecture' : 'View architecture'}
        <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div id={panelId} className="mt-4 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950 sm:p-4">
          <ArchitectureDiagram stages={project.diagram.stages} caption={project.diagram.caption} />
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');

  const count = (f: Filter) =>
    f === 'All' ? profile.projects.length : profile.projects.filter((p) => p.category === f).length;
  const visible = filter === 'All' ? profile.projects : profile.projects.filter((p) => p.category === filter);
  const filters: Filter[] = ['All', ...projectCategories];

  return (
    <section id="projects" className="section">
      <p className="eyebrow">Projects</p>
      <h2 className="h2">Featured work</h2>
      <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
        Personal GenAI builds and anonymized enterprise architecture case studies. Expand any card to see its architecture.
      </p>

      <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                active
                  ? 'border-indigo-500 bg-indigo-600 text-white dark:border-cyan-400/60 dark:bg-indigo-500/20 dark:text-cyan-300'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {f} <span className="ml-1 font-mono text-xs opacity-70">{count(f)}</span>
            </button>
          );
        })}
      </div>

      <div key={filter} className="mt-8 grid animate-[fadeIn_.3s_ease-out] items-start gap-5 md:grid-cols-2">
        {visible.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </section>
  );
}
