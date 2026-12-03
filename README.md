# CareerOS — From Career Confusion to Career Clarity

AI career companion: career discovery, roadmap, learning centre, project builder, opportunities, Gemini-powered career agent, weekly planner and progress analytics.

## Run locally
```bash
npm install
cp .env.example .env      # add GEMINI_API_KEY (free key: https://aistudio.google.com)
node --env-file=.env server.js   # Node 18.18+ / 20+
```
Open http://localhost:3000. Without a key the app still works in **demo mode** (preloaded student, offline fallbacks).

## Structure
- `public/index.html` — the whole front-end (vanilla JS, Chart.js from cdnjs), no build step
- `server.js` — Express server; proxies Gemini so the key stays server-side (`POST /api/ai`)
- `.env.example` — config

## Honesty notes
- Opportunities: entries marked **Verified source** link to the real platform homepage; **Sample record** entries are demos. No deadlines or application URLs are invented. Confirm everything on the source site.
- Progress indicators are self-tracking figures, not a validated career-readiness measure.

## Not included in this first version (easy next steps)
- Firebase Auth/Firestore: data currently persists in browser localStorage
- React + TypeScript + Tailwind port (the UI is vanilla JS to keep it a single runnable file)
- Gemini-generated roadmaps (roadmap stages are built from the chosen career's skills)
- Live opportunity feeds
