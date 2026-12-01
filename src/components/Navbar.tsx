import { useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { resumeUrl } from '../lib/assets';
import type { Theme } from '../hooks/useTheme';

export const navLinks = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'ask-ai', label: 'Ask AI' },
  { id: 'learning', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
];

interface Props {
  active: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ active, theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false);

  const linkClass = (id: string) =>
    `rounded-md px-3 py-2 text-sm transition-colors ${
      active === id
        ? 'text-indigo-600 dark:text-cyan-400'
        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Primary">
        <a href="#home" className="font-mono text-sm font-medium text-slate-900 dark:text-white">
          <span className="text-indigo-600 dark:text-cyan-400">~/</span>surya-reddy
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={linkClass(l.id)}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={resumeUrl} download className="btn-primary hidden !py-2 sm:inline-flex">
            <Download size={16} aria-hidden="true" /> Download Resume (PDF)
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={() => setOpen(false)} className={`block ${linkClass(l.id)}`}>
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a href={resumeUrl} download className="btn-primary w-full">
                <Download size={16} aria-hidden="true" /> Download Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
