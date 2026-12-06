# Elite Swim Academy

Website for Elite Swim Academy (Kuwait), built with Next.js and the Elite Swim Academy design system.

Live: https://elite-swim.vercel.app

## Pages

- `/` — home: hero, programs, stats, seasons, about, coaches, branches, call to action.
- `/enroll` — enrollment flow: season → program and time → child → check and pay (demo payment).

## Where things live

- `app/tokens.css` — design tokens (colours, type scale, spacing, shadows, motion).
- `app/globals.css` — base styles and component classes.
- `components/` — nav, footer, wordmark, icons.
- `lib/data.ts` — programs, seasons, coaches, branches and prices.

## Run locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

The Vercel project is connected to this repository: every push to `main` deploys to production.
