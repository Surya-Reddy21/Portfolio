import { useState } from 'react';
import { Check, Copy, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    { label: 'GitHub', href: profile.social.github, Icon: Github, note: 'Surya-Reddy21' },
    { label: 'LinkedIn', href: profile.social.linkedin, Icon: Linkedin, note: 'Professional profile' },
    { label: 'Instagram', href: profile.social.instagram, Icon: Instagram, note: profile.learningBrand },
  ];

  return (
    <section id="contact" className="section">
      <p className="eyebrow">Contact</p>
      <h2 className="h2">Let's build something</h2>

      <div className="card mt-10 p-6 sm:p-8">
        <p className="max-w-xl text-slate-600 dark:text-slate-400">
          Open to full-stack, cloud-native, and GenAI engineering opportunities — remote friendly.
        </p>
        <p className="mt-4 break-all font-mono text-lg text-slate-900 dark:text-white">{profile.email}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            <Mail size={16} aria-hidden="true" /> Send an email
          </a>
          <button type="button" onClick={copy} className="btn-secondary">
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <span role="status" className="sr-only">
            {copied ? 'Email copied to clipboard' : ''}
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {socials.map(({ label, href, Icon, note }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="card flex items-center gap-3 p-4 transition-colors hover:border-indigo-400 dark:hover:border-cyan-500/50"
          >
            <Icon size={20} className="text-indigo-600 dark:text-cyan-400" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block font-medium text-slate-900 dark:text-white">{label}</span>
              <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{note}</span>
              <span className="sr-only">(opens in new tab)</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
