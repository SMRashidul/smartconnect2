# SmartConnect — Fixed build

This patch addresses missing styles and runtime failures.

## What changed
- Added custom colors (`westcliff-primary`, `westcliff-secondary`, `westcliff-navy`) to `tailwind.config.js`.
- Injected Tailwind CDN in `app/layout.tsx` as a **runtime fallback** so the site is styled even if PostCSS/Tailwind is not compiling on your machine.
- Guarded Supabase-dependent pages (`/login`, `/dashboard`) when env vars are not set, to avoid crashes.
- Added `.env.local.example` to guide configuration.

## Run locally
```bash
npm i
cp .env.local.example .env.local
# fill .env.local with your Supabase URL and anon key
npm run dev
```

If Tailwind still appears missing, the CDN fallback in the layout ensures styling without a build step.

## Production
Prefer the PostCSS build (faster, smaller):
```bash
# remove CDN in app/layout.tsx if you prefer
npm run build
npm start
```
