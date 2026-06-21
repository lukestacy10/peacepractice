# PeacePractice

A daily meditation app, shared with the world. Sit five minutes at a time toward
twenty a day, choose an intention (Peace, Non-Violence, Forgiveness, Compassion,
Love, Unity, Service), join meditation circles and communities, and keep a few
friends to sit alongside.

Built with Vite + React + TypeScript + Tailwind + Framer Motion. All personal
data (your practice, friends, memberships) lives in the browser via
`localStorage` — no account, no server. The global community figures are a
deterministic simulation of real-world rhythms.

## Develop

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests (vitest)
npm run build    # production build to dist/
```

## Deploy

Pushes to `main` auto-deploy to GitHub Pages via `.github/workflows/deploy.yml`.
The site is published at `/peacepractice/` (the build sets that base path).
