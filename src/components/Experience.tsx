import { Award } from 'lucide-react';
import { profile } from '../data/profile';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <p className="eyebrow">Experience</p>
      <h2 className="h2">Where I've worked</h2>

      <ol className="relative mt-12 space-y-10 border-l border-slate-200 pl-6 dark:border-slate-800 sm:pl-8">
        {profile.experience.map((e) => (
          <li key={e.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-indigo-500 bg-white dark:border-cyan-400 dark:bg-slate-950 sm:-left-[39px]"
            />
            <div className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{e.role}</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {e.company}
                    {e.formerly && <span className="text-slate-500"> ({e.formerly})</span>}
                  </p>
                </div>
                <span className="badge">{e.period}</span>
              </div>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-amber-500/10 px-2 py-1 text-xs font-medium text-amber-700 dark:text-amber-400">
                <Award size={13} aria-hidden="true" /> {e.award}
              </span>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-slate-400">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
