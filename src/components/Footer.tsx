import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind.
        </p>
        <a href="#home" className="font-mono text-xs hover:text-slate-900 dark:hover:text-white">
          ↑ Back to top
        </a>
      </div>
    </footer>
  );
}
