# GeoSports

Daily sports geography game. 5 questions, tap the map, score by distance.

**Wordle** format + **GeoGuessr** mechanic + **sports trivia**.

## How it works

- Every day, 5 sports geography questions are generated (same for everyone)
- Read the question, tap the location on the map
- Score is based on distance — closer = more points (max 5,000 per question)
- Share your results with friends

## Features

- Daily game with streak tracking
- Practice mode for unlimited rounds
- Hard mode (no map labels)
- Shareable score cards
- 90+ questions across Olympics, World Cups, stadiums, athletes, and historic events

## Tech stack

- Next.js 16 + React 19 + Tailwind CSS 4
- Leaflet (dark CartoDB tiles)
- No backend — date-seeded questions, localStorage for stats

## Development

```bash
npm install
npm run dev
```

## Deploy

Connect the repo to [Vercel](https://vercel.com) — zero config needed.
