import { profile } from '../data/profile';

export default function Skills() {
  return (
    <section id="skills" className="border-y border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-900/30">
      <div className="section">
        <p className="eyebrow">Technical skills</p>
        <h2 className="h2">Skills matrix</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {profile.skills.map((g) => (
            <div key={g.group} className="card p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
