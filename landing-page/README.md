# jeeja Landing Page

A React + Vite landing page for **jeeja**, an AI-powered early childhood learning platform for ages 0 to 8.

## Product overview

jeeja is designed as an interactive learning companion where animated characters:

- speak to children by name
- prompt activities and teach through conversation
- adapt sessions using age, interests, and performance history
- support parental controls, moderation, and scheduling

The core value is moving beyond passive children content into guided, two-way interaction.

## Fun adventure worlds

- Rainbow Story Forest for playful vocabulary and short story prompts
- Ocean Number Quest for counting games and reward moments
- Space Explorer Lab for curiosity-driven learning conversations
- Kindness Town for social habits and emotional expression
- Music and Movement Park for rhythm, memory, and active participation

## Core onboarding flow

1. Parent signs in with OAuth.
2. Parent creates or updates learner profile(s).
3. Parent configures activity and rest windows.
4. Learner meets a character and starts guided lessons.
5. Daily sessions are tracked and adapted over time.

## Kid delight moments

- Character high-fives and celebration sounds after each mini-win
- Name-based greetings that make every session feel personal
- Bedtime and break-time story goodbyes with calm transitions
- Sticker-style rewards that unlock playful surprise scenes
- Friendly daily check-ins that build routine and confidence

## Current landing-page implementation

- Cute, child-friendly visual style with expressive typography
- Hero section focused on product mission and CTAs
- Sections for problem statement, user flow, fun adventures, and playful value
- Responsive layout for desktop and mobile

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

This project is ready for Vercel with the config in `vercel.json`.

1. Push this repo to GitHub.
2. In Vercel, click **Add New Project** and import the repo.
3. Keep defaults (Vercel will use `npm run build` and output `dist`).
4. Deploy.

For future client-side routes, SPA fallback is already configured through rewrites to `index.html`.

## Suggested next tasks

- Add React Router and scaffold the route pages listed above
- Introduce shared layout components (top nav, section shell, footer)
- Add accessibility pass (keyboard focus map, landmark validation)
- Add animation assets and character illustration system
- Connect auth and profile data via backend APIs
