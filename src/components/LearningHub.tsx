import { BookOpen, Instagram } from 'lucide-react';
import { profile } from '../data/profile';

export default function LearningHub() {
  return (
    <section id="learning" className="border-y border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/30">
      <div className="section">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Learning hub</p>
            <h2 className="h2">{profile.learningBrand}</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-400">{profile.learningHub.blurb}</p>
          </div>
          <a href={profile.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Instagram size={16} aria-hidden="true" /> Follow on Instagram
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.learningHub.topics.map((t) => (
            <article key={t.title} className="card p-5">
              <BookOpen size={18} className="text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
              <p className="mt-3 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">{t.tag}</p>
              <h3 className="mt-1 font-semibold text-slate-900 dark:text-white">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{t.blurb}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
