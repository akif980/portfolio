# Fahim Faisal — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Copyright

© 2026 Md. Fahim Faisal. **All rights reserved.** This is a private, proprietary project:
the code, design and content may not be copied, reused or redistributed without written
permission. See [LICENSE](./LICENSE). Third-party assets (e.g. Pexels stock photos, company
logos) belong to their owners; see `public/images/projects/CREDITS.md`.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

Content lives in `content/` (profile, experience, projects, expertise). Copy `.env.example` to
`.env.local` for local settings; never commit real values.

## Contact form

The form is currently switched off (`contactFormEnabled` in `content/site.ts`). To enable it,
set `FORMSPREE_ID` in `.env.local` (and in the hosting provider's environment settings), then set
the flag to `true`.

## Security notes

- Keep this repository **private**.
- Security headers and a Content Security Policy are set in `next.config.ts`.
- Browser source maps are disabled in production.
- Secrets belong only in `.env.local` / hosting environment variables (git-ignored).
