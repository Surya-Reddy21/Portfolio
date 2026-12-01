import { Award, Trophy } from 'lucide-react';
import { profile } from '../data/profile';

export default function Awards() {
  const icons = [Trophy, Award];
  return (
    <section id="awards" aria-label="Awards and recognition" className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:px-6 md:grid-cols-2 lg:px-8">
        {profile.awards.map((a, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={a.title} className="flex items-start gap-4">
              <span className="rounded-lg border border-slate-200 bg-white p-2.5 text-amber-500 dark:border-slate-800 dark:bg-slate-950 dark:text-amber-400">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{a.title}</p>
                <p className="font-mono text-xs text-indigo-600 dark:text-cyan-400">{a.org}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{a.context}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
