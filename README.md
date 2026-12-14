# iZJU Gymnasium Website

Bilingual (English / 中文) information website for the Zhejiang University International Campus Gymnasium in Haining. Built as a BTW 261 course project, December 2026.

The site answers three questions in order: what is here, where is it, and when is it open. It also teaches first-time visitors how to book through the Gymnasium's existing WeChat mini program. It is information only: no login, no accounts, no payments. All booking stays in the mini program; this site links to it.

## Pages

| Route | Content |
|---|---|
| `/en`, `/zh` | Home: hero, opening hours, 15 facility cards in three groups, programs carousel, booking summary, safety rules and campus hotlines |
| `/en/timetable`, `/zh/timetable` | Weekly class timetable with activity and time-period filters |
| `/en/programs/[id]`, `/zh/programs/[id]` | One detail page per program (5 programs, 10 routes) |
| `/en/booking`, `/zh/booking` | Seven-step guide to booking in the WeChat mini program, with screenshots |
| `/en/register`, `/zh/register` | Program interest form. Submits via the visitor's own email app (mailto), no backend |

21 static routes total. The root `/` redirects to `/en`. Every page is fully static (SSG) and ships as plain HTML, so it also works from a local folder offline.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, static export)
- [next-intl 4](https://next-intl.dev) for bilingual routes and messages
- [Tailwind CSS 4](https://tailwindcss.com) with the ZJU brand tokens in `src/app/globals.css`
- TypeScript, React 19, lucide-react icons
- Vercel Analytics and Speed Insights (active on Vercel deployments; silent locally)
- Fonts served locally: Archivo, Source Sans 3, Noto Sans SC

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /en)
```

Other commands:

```bash
npm run build      # production build (21 SSG routes)
npm run export     # same, plus writes the static site to out/
npm run start      # serve the production build
```

`out/` is a self-contained copy of the site: open `out/index.html` from any static file server for a demo without a network. The December 18 presentation runs from this folder.

Note for development: changes to `messages/*.json` do not always hot-reload. Restart `npm run dev` after editing the catalogs.

## Project structure

```
src/
  app/[locale]/          pages (home, booking, register, timetable, programs/[id])
  components/            UI components (carousel, cards, modal, timetable, header, footer)
  i18n/                  next-intl routing and request setup
  lib/facilities.ts      the 15 facilities: photos, hours, groups
  lib/programs.ts        the 5 sample programs and the weekly timetable slots
  lib/site.ts            single swap point for management data (see below)
messages/
  en.json, zh.json       ALL user-facing copy, both languages
docs/
  spec.md                the written specification (authoritative)
  design-plan.md         design system and decisions
  website-research-checklist.md   data research status
public/images/           photos, QR code, mini program screenshots
```

## Editing content

Almost everything is data, not code:

1. **Copy**: edit `messages/en.json` and `messages/zh.json`. Both files must stay in sync key for key.
2. **Facilities**: `src/lib/facilities.ts` (hours, walk-in flags, photos).
3. **Programs and timetable**: `src/lib/programs.ts`. The timetable page composes itself from the timetable slots, and schedule labels localize automatically, so one edit updates the cards, the detail pages, and the timetable together.
4. **Contact details, QR, socials**: `src/lib/site.ts` is the single swap point. For example, set a value to `null` and the site renders its honest placeholder instead.

When the Gymnasium confirms real classes, remove the `(sample 示例)` tags and the "proposed, pending approval" badge: they exist to keep the sample schedules honest while nothing is confirmed.

## House rules

- Brand is locked: ZJU blue `#003F88`, surface `#E7EEF8`, white, ink `#1A2433`; Archivo + Source Sans 3 + Noto Sans SC; 12px card radius. The programs carousel uses sharp corners deliberately (Fitness First reference).
- No em-dashes in English copy. Use periods, commas, or colons. Chinese keeps Chinese punctuation.
- Any mixed-language line must wrap at word boundaries, never inside a Chinese run: keep `whitespace-nowrap` on each logical unit (see `AGENTS.md`).
- Honest placeholders stay visible until real data replaces them.

## Deployment

The repo deploys to Vercel with zero configuration (static routes only). For an offline or campus-network demo, run `npm run export` and serve `out/`.

## Credits

Built by the BTW 261 course team, December 2026. Facility photography and the WeChat mini program QR supplied by the Gymnasium. Class programs are proposals derived from the 2026 campus survey and are pending Gymnasium approval.
