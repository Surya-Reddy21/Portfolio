import { ArrowRight, Download, MapPin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { resumeUrl } from '../lib/assets';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(100,116,139,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,0.12)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/15"
      />
      <div className="section relative !py-24 sm:!py-32">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge">
            <MapPin size={12} aria-hidden="true" /> {profile.location}
          </span>
          <span className="badge text-indigo-600 dark:text-cyan-400">{profile.experienceBadge}</span>
        </div>

        <p className="mt-8 font-mono text-sm text-slate-500 dark:text-slate-400">Hi, I'm {profile.name}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
          {profile.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          {profile.valueProp}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">
            View Projects <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href={resumeUrl} download className="btn-secondary">
            <Download size={16} aria-hidden="true" /> Download Resume (PDF)
          </a>
          <a href="#contact" className="btn-secondary">
            <Mail size={16} aria-hidden="true" /> Contact
          </a>
        </div>
      </div>
    </section>
  );
}
