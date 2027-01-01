# 404: SANTA FOUND

A festive, static showcase site for the **404: SANTA FOUND** creative coding competition — made by FOSS Club SSET.

## What's Inside

1. **Winter Night Hero** — Starry arctic sky, northern lights aurora, glowing hilltop village, 4-layer falling snow, centered `Pixelify Sans` title lockup, and a clickable **Santa & reindeer sleigh** (click him for a turbo getaway boost).
2. **Hall of Winners (`#winners`)** — Underground timber chamber highlighting **1st**, **2nd**, two **3rd** place winners, and **3 Honorable Mentions**, flanked by holiday crew stickers.
3. **Basement Pin Board (`#showcase`)** — Fixed-size warm walnut corkboard displaying the remaining Polaroid entries with pagination (`←` / `→`), `shake & re-pin`, and a full inspection modal (`Esc`, `←`, `→` keyboard support).

## Tech Stack

- Vite + React + TypeScript
- Modular CSS (zero backend, 100% static client-side)
- Bun for scripts and package management

## Quick Start

```bash
bun install
bun run dev
```

Other scripts:

```bash
bun run build    # Type-check and build production bundle to dist/
bun run preview  # Preview the production build locally
bun run lint     # Run oxlint checks
```

## Managing Submissions & Thumbnails

### Submissions (`src/data/submissions.json`)
All entries live in `src/data/submissions.json`. The site assigns sections purely by array order:

- `[0]` → **1st Place**
- `[1]` → **2nd Place**
- `[2..3]` → **3rd Place (tie)**
- `[4..6]` → **Honorable Mentions**
- `[7..]` → **Basement Pin Board**

Schema (`src/types/submission.ts`):

```ts
export interface Submission {
  id: string;
  title: string;
  author: string;
  description: string;
  liveUrl: string;
  repoUrl: string;
  imageUrl?: string;
  pinColor: "#c9332b" | "#26613e" | "#f0c46c" | "#e8e4dc";
  pinType: "pushpin" | "tape";
  rotation: number;
  offsetX?: number;
  offsetY?: number;
}
```

If `liveUrl` or `repoUrl` is empty (`""`), its button is automatically hidden in the modal.

### Automatic Thumbnails (`src/assets/thumbnails/`)
Drop `.png`, `.jpg`, `.jpeg`, `.webp`, or `.avif` screenshots into `src/assets/thumbnails/` named after each entry's `author`. Matching ignores casing, spaces, hyphens, and underscores (`Athul Krishna S.jpg`, `athul-krishna-s.png`, etc. all match `"author": "Athul Krishna S"`).

## Project Structure

```text
public/stickers/          Optimized WebP character & basement prop assets
src/assets/thumbnails/    Participant screenshots (auto-matched by author name)
src/components/           Hero, flying sleigh, winners podium, Polaroids, modal
src/data/submissions.json Static competition entries
src/styles/               board.css, workshop.css, basement.css
src/types/submission.ts   Submission TypeScript interface
src/utils/                Board helpers and automatic thumbnail loader
```
