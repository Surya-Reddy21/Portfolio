# Surya Reddy — Portfolio

Static developer portfolio built with React 18, Vite, TypeScript, and Tailwind CSS. Deployed to GitHub Pages at <https://surya-reddy21.github.io>.

## Local development

```bash
npm install && npm run dev
```

Other commands:

- `npm run build` — type-check and produce a production build in `dist/`.
- `npm run preview` — serve the production build locally.

## Updating content

All personal details, experience, education, projects, skills, awards, and social links live in a single typed file: [src/data/profile.ts](src/data/profile.ts). Edit only that file for content changes.

Before deploying, check the two `TODO` comments in that file:

- `social.linkedin` — replace `YOUR-LINKEDIN-HANDLE` with the real handle.
- `social.instagram` — confirm the exact SuryaReddy.AI Instagram URL.

The phone number is deliberately not stored or displayed anywhere.

## Resume PDF

Drop your resume at `public/resume.pdf`. Vite copies it to the site root, so the "Download Resume (PDF)" buttons in the navbar and hero resolve to `/resume.pdf` (built from `import.meta.env.BASE_URL`, so it follows `base` in [vite.config.ts](vite.config.ts)). Until the file exists, the buttons return a 404.

## AI features

The "Ask Surya's portfolio" section adds two features that run entirely in the browser, with no backend, API key, or cost:

- **Ask about Surya** — retrieval-based Q&A. The knowledge base is generated from `profile.ts` (TF-IDF-style scoring with light synonym expansion), so answers only contain published facts and link back to their source section.
- **Job fit analyzer** — paste a job description to see which detected technologies are covered by the portfolio, which are not, and which projects are most relevant. It is a keyword overlap, not a hiring judgement.

The logic is in [src/lib/assistant.ts](src/lib/assistant.ts). When you add skills to `profile.ts`, also add them to `PROFILE_COVERAGE` there if the job-fit analyzer should recognize them.

Rationale: GitHub Pages is static hosting, so a local, deterministic assistant avoids exposing LLM API keys and keeps the "zero invented content" guardrail enforceable.

## Deployment (GitHub Pages)

1. In the repository go to **Settings → Pages → Source: GitHub Actions**.
2. Push to `main` (or run the workflow manually). [.github/workflows/deploy.yml](.github/workflows/deploy.yml) installs dependencies, builds, and publishes `dist/`.

The repository must be named `surya-reddy21.github.io` so the site is served from the domain root, matching `base: '/'`.

## Theme

Dark mode is the default. The choice is stored in `localStorage` (`theme`), and a tiny inline script in `index.html` applies it before first paint to avoid a flash of the wrong theme.
