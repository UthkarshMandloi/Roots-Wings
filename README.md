# roots&wings

roots&wings is a modern MVP for an AI-powered student self-discovery and future exploration platform.

Motto: find your roots build your wings.

It combines a cinematic landing page, auth mockups, interactive onboarding, discovery feed, challenges, AI mentor UI, student profile, opportunities, communities, parent dashboard, gamification, mock recommendation logic, and backend-ready schema.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- Lucide icons
- Supabase/OpenAI-ready architecture

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Key Routes

- `/` landing page
- `/signup` and `/login`
- `/onboarding`
- `/dashboard`
- `/feed`
- `/challenges/mini-doc`
- `/profile`
- `/opportunities`
- `/community`
- `/parent`

## Backend Notes

- `lib/schema.ts` contains a scalable Supabase SQL schema for users, onboarding answers, interests, challenges, submissions, AI insights, communities, opportunities, portfolios, and parent links.
- `app/api/mentor/route.ts` is ready to swap from mock replies to OpenAI API calls.
- `app/api/recommendations/route.ts` uses local MVP scoring based on selected interests, engagement tags, saved categories, and challenge behavior.

## Environment

Copy `.env.example` into `.env.local` and add keys when connecting services:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Deployment

Deploy on Vercel, set the environment variables above, connect Supabase auth/storage/database, and replace the mock mentor in `lib/ai.ts` with the official OpenAI client call.
