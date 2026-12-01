import { GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="section">
      <p className="eyebrow">Education</p>
      <h2 className="h2">Academic background</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {profile.education.map((e) => (
          <div key={e.degree} className="card flex items-start gap-4 p-5">
            <span className="rounded-lg border border-slate-200 bg-white p-2.5 text-indigo-600 dark:border-slate-800 dark:bg-slate-950 dark:text-cyan-400">
              <GraduationCap size={20} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">{e.degree}</h3>
              <p className="mt-1 text-sm">{e.institution}</p>
              <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">{e.period}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
