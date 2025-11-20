# BrightWorld 3D (working title)

All-in-one homeschool helper in a playful 3D world for kids ages 3–13.

## Tech stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS for styling
- React Three Fiber + Drei + three.js for 3D scenes (to be added)
- Supabase for auth and database
- Zustand for game & UI state
- Pluggable AI teacher (scripted now, OpenAI-ready later)
- Admin dev email (see ADMIN_SETUP.md) for bypassing paywall in dev

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

### Environment variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
OPENAI_API_KEY=optional-openai-key
```

## Core concepts

- **Accounts & Kids**
  - One parent account can hold up to 3 child profiles.
  - Subscription type:
    - `FREE` – core learning
    - `SUN_PASS_SINGLE` – premium for 1 child
    - `SUN_PASS_FAMILY` – premium for up to 3 children

- **Age → Difficulty**
  - 3–5 → PreK/K → level 1–2
  - 6–7 → 1st/2nd → level 3–4
  - 8–9 → 3rd/4th → level 5–6
  - 10–11 → 5th/6th → level 7–8
  - 12–13 → 7th/8th → level 9–10

- **Subjects**
  - Math, Reading, Science, Art, PE, Music, History
  - Each subject plugs into a shared lesson engine.

- **Sun Bitz Economy**
  - Kids earn Sun Bitz by completing lessons & quests.
  - Rewards are higher for:
    - Better scores
    - Streaks
    - Premium users (Sun Pass)
  - Coins are spent on avatar cosmetics (clothes, pets, emotes).

- **AI Teacher**
  - Scripted encouragement and explanations by default.
  - `aiTeacher.ts` exposes functions you can wire to OpenAI later.

## Next steps

- Flesh out equipped avatar visuals in world/lesson UI.
- Ensure RPCs (`increment_sun_bitz`, `decrement_sun_bitz`) and ledger tables are live in Supabase.
- Expand subject content depth and add richer lesson animations.
