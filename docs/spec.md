# ZJUI Gymnasium Website — Written Spec

v1.0 · Dec 13, 2026 · BTW 261 project team · Status: **awaiting approval**

Authoritative for *what* the site is and contains. Visual behavior lives in the companion [design-plan.md](design-plan.md). Where this spec and the original "Build Guide for Claude Code" PDF agree, they agree; every deviation is listed in §2.2 with rationale and is a deliberate decision recorded on Dec 13.

---

## 1. Overview

An official-feeling, bilingual (EN/中文) information website for the ZJU International Campus Gymnasium in Haining. It answers three questions in order — *what is here, where is it, when is it open* — and teaches first-time users how to book through the existing WeChat mini program. It is **information-only**: no login, no accounts, no payments. Booking stays in the mini program; the site links to it.

**Audience** (from the team's proposal): newcomers/new students, regular users, international students & staff. Survey findings (46 respondents, Dec 7–12) that shape this spec: organize by facility (63%), booking link + hours first on the homepage, forms were the most-valued feature (63% rated 4–5).

**Non-goals:** replacing the mini program, selling anything (no pricing tables, trials, testimonials, membership CTAs), instructor profiles, live availability.

## 2. Scope

### 2.1 Pages (3)

| # | Page | Routes (next-intl, `localePrefix: "always"`) | Purpose |
|---|---|---|---|
| 1 | Home | `/en`, `/zh` | Facilities, hours, safety, programs teaser |
| 2 | How to Book | `/en/booking`, `/zh/booking` | 7-step mini program walkthrough |
| 3 | Register | `/en/register`, `/zh/register` | Program/class interest form (mailto) |
| 4 | Program detail | `/en/programs/[id]`, `/zh/programs/[id]` | One page per program (5 ids), photo hero + facts + description |
| 5 | Class timetable | `/en/timetable`, `/zh/timetable` | Full sample week of classes — filters, day tabs, session cards (added Dec 14 per user, Fitness First timetable pattern) |

Root `/` redirects to `/en`. Default locale English. Language switch swaps the route, preserving the current page.

### 2.2 Deviations from the Build Guide (all deliberate)

| # | Deviation | Rationale |
|---|---|---|
| D1 | Third page (Register) + third nav link 报名 | Survey's most-valued website feature (63% rated 4–5); management approved; mailto-only keeps it backendless |
| D2 | Programs section on Home with five sample cards badged "proposed — pending approval" | Gym offers no instructor-led programs today; management (Dec 13) approved showing all five survey-derived proposals; the badge keeps content honest (no made-up offerings) |
| D3 | Next.js instead of plain HTML files (`booking.html` becomes `/booking`) | Team decision Dec 13 |
| D4 | Responsive ladder adds a 2-up card tier and foldable/iPhone Duo targets | "Every device" requirement added Dec 13 |

Everything else in the Build Guide remains authoritative: brand rules, logo usage, content, section order, the 13-facility dataset, safety rules, booking steps.

## 3. Content inventory

### 3.1 Facilities (14) — grouped by location

*User corrections Dec 13–14: Volleyball Court & Pickleball Courts moved to Gym A · 2F (guide said 3F); cards ordered floor-by-floor (1F → 2F → 3F) within each building; Basketball Court · Gym B 2F added — hours as Volleyball, walk-in, no Book link.*

Hours shorthand: WK = Mon–Fri, WE = weekends & holidays. All `[TBC]` hours were **confirmed Dec 14 (user)** as the default hours — Gym B badminton and East/West tennis now show WK/WE without a dagger.

| Group | Facility | 中文 | Location | WK | WE | Card note | Photo |
|---|---|---|---|---|---|---|---|
| Gym A | Swimming Pool | 游泳池 | Gym A · 1F | 17:30–21:00 | 13:30–21:00 | Book a swimming ticket. Swim cap required. Hot showers and lockers. | swimming-pool-gym-a-1f.jpg |
| Gym A | Fitness Center | 健身房 | Gym A · 1F | 13:00–22:00 | 09:00–22:00 | Cardio machines and free weights. | fitness-center-gym-a-1f.jpg |
| Gym A | Squash Courts | 壁球馆 | Gym A · 1F | 13:00–22:00 | 09:00–22:00 | Glass-door courts. Bring your own racket and ball. | squash-gym-a-1f.jpg |
| Gym A | Badminton Hall | 羽毛球馆 | Gym A · 3F | 13:00–22:00 | 09:00–22:00 | Indoor courts with nets set up. Bring your own racket and shuttlecock. | badminton-gym-a-3f.jpg |
| Gym A | Volleyball Court | 排球场 | Gym A · 2F | 13:00–22:00 | 09:00–22:00 | Book both Court S and Court N for one game. | volleyball-gym-a-3f.jpg |
| Gym A | Pickleball Courts | 匹克球场 | Gym A · 2F | 13:00–22:00 | 09:00–22:00 | Indoor courts. Bring your own racket and balls. | pickleball-gym-a-3f.jpg *(real photo, Dec 13)* |
| Gym B | Table Tennis Hall | 乒乓球馆 | Gym B · 1F | 13:00–22:00 | 09:00–22:00 | Many tables. Bring your own racket and balls. | table-tennis-gym-b-1f.jpg |
| Gym B | Badminton Hall | 羽毛球馆 | Gym B · 3F | WK | WE | Indoor courts with nets set up. Bring your own racket and shuttlecock. | badminton-gym-b-3f.jpg |
| Gym B | Basketball Court | 篮球场 | Gym B · 2F | 13:00–22:00 | 09:00–22:00 | Indoor court. No booking needed — just walk in. | basketball-gym-b-2f.jpg |
| Outdoor | Semi-outdoor Tennis Courts | 风雨网球场 | Outdoor | 13:00–22:00 | 09:00–22:00 | Covered, so usable in light rain. Bring your own racket and balls. | tennis-semi-outdoor.jpg |
| Outdoor | East Outdoor Tennis Courts | 东侧室外网球场 | Outdoor | WK | WE | Floodlit, with a practice wall. Bring your own racket and balls. | tennis-east-outdoor.jpg |
| Outdoor | West Outdoor Tennis Courts | 西侧室外网球场 | Outdoor | WK | WE | Floodlit. Bring your own racket and balls. | tennis-west-outdoor.jpg |
| Outdoor | Outdoor Basketball Courts | 室外篮球场 | Outdoor | 13:00–22:00 | 09:00–22:00 | Floodlit at night. | basketball-outdoor.jpg |
| Outdoor | Football Field | 足球场 | Outdoor | 13:00–22:00 | 09:00–22:00 | Floodlit, with a shelter shed. | football-field.jpg |
| Outdoor | Outdoor Running Track | 室外跑道 | Outdoor | 24 h | 24 h | No booking needed — walk in any time. Lights off at 23:00. Walk-in (no Book link). | track-outdoor.jpg *(low-res, replace when possible)* |

Each card: blue location tag (e.g. "Gym A · 1F"; outdoor = "Outdoor"), name EN+中文, hours, one note, and a **Book** link (behavior §6.3).

### 3.2 Hours strip (Home, above facilities)

> Most facilities: Mon–Fri 13:00–22:00 · weekends & holidays 09:00–22:00
> Swimming Pool: Mon–Fri 17:30–21:00 · weekends & holidays 13:30–21:00
> *Hours last updated: [date — set when A4–A7 finalize]*

### 3.3 Safety (Home, light-blue box — 6 rules, each with a line icon)

Bilingual text comes verbatim from the Build Guide (EN + 中文 for all six). Beneath the box:
"In an emergency, tell the staff at the front desk or call **[emergency number — pending A9]**."

1. Bring your student or staff ID and your booking QR code.
2. Wear sportswear and clean indoor shoes in all indoor halls.
3. Warm up before you start, and stop if you feel pain or dizziness.
4. Not sure how a machine works? Ask the staff before using it.
5. Pool: shower first, wear a swim cap, and never swim alone.
6. Put equipment back and leave on time for the next booking.

### 3.4 Programs section (Home, Fitness First classes slider + detail pages — redesigned Dec 14 per user)

Layout copies the Fitness First "Group Fitness Classes" carousel 1:1 (user screenshot reference), mapped onto ZJU tokens: section on `--surface` (#E7EEF8); **centered all-caps extra-bold mega-heading** ("PROGRAMS & CLASSES", clamp 34→56px, ink) with the companion language line beneath and a centered intro. **Three touching cards per view with the centre card enlarged as the featured slide** (flex 1.3 : 1 : 1, sharp corners — recorded deviation from the 12px card radius, per reference); each card = 4:3 photo with a bottom-up dark gradient, **category label (level) + sample schedule bottom-right on the photo**, and a **white caption panel** with centred all-caps program name, companion-language name, and "View details 查看详情" link. **White circular arrows (56px) overlap the outer card edges, vertically centred on the card row**; all five cards sit on one track — navigating **slides the track so the chosen card travels to the centre and grows into the featured slot (39% width) while its neighbours shrink (30%)**, pure percentage math (no measurement), transitions killed under reduced-motion; **infinite loop** (user, Dec 14): the track is [N−2, N−1, 0…4, 0, 1] — two clones per side so the three-card window never empties while wrapping, and after a slide lands on a clone the track silently snaps (transition disabled for one frame) to the mirrored real card — sliding continues forever in both directions; phone shows the featured card alone (92% width, full slot) with the same edge arrows; no pagination dots. Cards link to per-program detail pages (`/programs/[id]`, 10 routes), which carry the honesty badges and sample tags.

Honesty: intro states programs are proposals from the campus survey (46 responses) **pending Gymnasium approval**; schedules and instructors are examples 示例. Sample times are always drawn from the facility's real opening hours (a swim class cannot run past 21:00, etc.):

| Card | Sample schedule *(sample 示例)* | Sample instructor *(sample 示例)* | Based on (survey evidence) |
|---|---|---|---|
| Personal training & small-group strength sessions | Tue & Thu 18:00–19:00 | Coach Wang 王教练 | Largest goal group: 21/46 (46%) |
| Beginner swimming lessons | Sat & Sun 14:00–15:00 | Coach Chen 陈教练 | Highest interest avg (4.75/5) among swimmers |
| Sport skills clinics — badminton / basketball / squash | Sat 10:00–11:30 | Coach Li 李教练 | Second goal group: 12/46 (26%) |
| Newcomer orientation & machine introductions | Wed 17:00–18:00 | Coach Zhang 张教练 | 16/46 (35%) are newcomers |
| Group fitness classes (circuit/cardio pilot) | Mon 19:00–20:00 | Coach Liu 刘教练 | Low initial demand — listed last, run as pilot |

Each card links to its detail page; the detail page carries the "Register interest 报名意向" CTA to `/register`. Sample schedule and instructor names are illustrative only — every one is tagged; when management confirms real classes, the tags disappear and real data takes their place. No prices anywhere.

### 3.4b Class timetable page (added Dec 14 per user — Fitness First timetable pattern)

Heading: big caps left-aligned "Class timetable 课程时间表" + sub stating the programme is pending approval. **Filters: Activity (program) + Time period (morning/afternoon/evening) — no Club filter (single gymnasium), per user.** **Day tab strip** Mon–Sun with per-day class counts, a "Today" button (defaults to today after hydration), and a "Sample week 示例周" chip — the week is undated so no invented dates go stale. Sessions render as FF-style cards: square photo thumb, class name + zh, venue · instructor (instructor tagged 示例), time range + duration, "View details 查看课程详情" button to the detail page. Sessions derive 1:1 from the approved sample schedules (Mon group fitness, Tue/Thu strength, Wed newcomer, Sat clinics + swim, Sun swim; **Friday stays honestly empty** with a "no classes this day" state; filtered-empty state offers "Clear filters"). Bottom: sample-data note + Register interest CTA. Nav link "Timetable 课程表" sits **behind "Register interest"** (user instruction); footer Quick links + a "View the full class timetable" button under the Home carousel also point here. 21 SSG routes total.

### 3.4c De-slop sweep (Dec 14, user-directed audit-ai-design-slop pass)

All pages flattened to one consistent language: information sits directly on hairline bands, sequences are numbered, nothing decorative carries a shell. Specifically: hours strip = flat band (no card-in-card, no icon pill; today line is a plain sentence); SafetyBox = numbered rules list, no icon circles, hotlines row; booking page "New to WeChat" = plain intro block with a brand rule, "Good to know" = flat band; register recap = border-only; program detail facts = hairline definition grid (no card, no icons); timetable sessions = hairline-divided board rows (no floating cards); empty states = plain centered text between hairlines. Functional elements unchanged: filters, day pills, form panel, QR tile, numbered booking steps (real sequence with phone-screenshot frames), GroupChips (scroll-spy navigation). Programs section trimmed to fit one 1440×900 screen (803px measured live): tighter heading (inline zh companion), one-line intro, compact card panels, py-12. English copy: zero em-dashes (20 swept; periods/commas/colons), title template uses "·"; zh keeps proper ——. AGENTS.md now carries the no-em-dash rule.

### 3.5 How to Book page

Top: title "How to book a facility 如何预约场馆", line "All bookings are made in the ZJUI Gymnasium WeChat mini program. It's free and takes about a minute.", mini program QR (**supplied Dec 14**, `mini-app-qr.jpg`) + "Open mini program" button (QR modal behavior §6.3).

Seven steps, one per row (screenshot ↔ text, stacked on narrow): 1 open & pick sport (note: tap English top-right; search name *pending A1*) · 2 check venue, tap 预订 · 3 choose date/time, 场次分类, up to 2 tickets, 下一步 · 4 check order (e-ticket linked to phone) · 5 add real-name ID, tick ZJU pool rules, 立即支付 (price ¥0.00) · 6 find ticket under 待使用, 马上检票, 赠送好友 to gift · 7 show 入场 QR at gate (refreshes every 3 min; screenshots don't work).

"Good to know" box (light blue): booking is free · up to 2 tickets per booking · bring the same ID (real-name) · volleyball: book Court S + N · tennis & squash: bring own racket and balls · closures posted in the mini program's 资讯 (News) line.

### 3.6 Register page (D1)

Form fields: Name* · Email or WeChat ID* · I am a… (student / staff / other)* · Programs of interest* (the five proposals as checkboxes + "General enquiry") · Preferred schedule (select: the five sample slots from §3.4 + "Any time / flexible") · Instructor preference (optional free text) · Message (optional). Submit composes a **mailto:** to `teeraas.24@intl.zju.edu.cn` with prefilled subject/body. Below the form: the target address as selectable text + note "Sent from your own e-mail app. This website stores nothing." Privacy line: data leaves only via the user's mail app.

### 3.7 Footer (all pages)

Full campus logo (~120px, white strip — never on blue/photo) · address "No. 718 East Haizhou Road, Haining, Jiaxing, Zhejiang" · Gymnasium Building Manager 体育馆管家 **87572273 / 17858327596** *(signage, Dec 14)* · line "All bookings are made in the WeChat mini program" · **WeChat Official Account 浙大国际校区微后勤** with its path 公共服务 → 体育场馆 *(A10, Dec 14; Instagram confirmed absent — A11)* · small print: course-project credit (BTW 261 team) + "Hours may change; the mini program is the source of truth."

## 4. Internationalization

- **next-intl**, App Router, `localePrefix: "always"` → every page exists at `/en/…` and `/zh/…`; `/` → `/en`.
- Catalogs `messages/en.json`, `messages/zh.json`. Facility 中文 names and safety-rule 中文 come from the Build Guide verbatim; all other 中文 strings are drafted during the build and **reviewed by a native-speaker teammate (Fu Yiye) before Dec 18**.
- Per-locale `<html lang>`, localized metadata (title/description), `hreflang` alternates. No runtime machine translation.
- Language switch component: "EN | 中文", preserves current route.

## 5. Technology

- **Next.js** (App Router, TypeScript) + next-intl. No backend, no database, no auth.
- **Fonts**: Archivo (headings), Source Sans 3 (body), Noto Sans SC (中文) — self-hosted via fontsource npm packages bundled at build time (satisfies the guide's "local fonts, not from Google" rule; no runtime Google requests).
- **Images**: all facility/booking photos from `images/` via `next/image`; brand logos used as-is (never recolored/stretched). New pickleball photo (Dec 13) replaces the old badminton duplicate.
- **Icons**: Lucide inline SVGs (line style) for safety rules, why-strip, UI arrows; brand-drawn social icons where needed.
- **Hosting**: Vercel (team's everyday URL). **Dec 18 demo runs from a local static export** (`output: "export"` → serve `out/` from the presenter's laptop) because campus networks may block `vercel.app`.
- Repo hygiene: componentized chrome (header/footer/card), data-driven facilities (single `facilities.ts` consumed by cards + hours strip) so placeholder swaps touch one file.

## 6. Key behaviors

### 6.1 Placeholders (visible, honest, swap-ready)

| Pending item | Placeholder until data arrives |
|---|---|
| Mini program QR (A2) | ~~Dashed-border tile~~ **RESOLVED Dec 14**: real QR at `/images/booking/mini-app-qr.jpg` (SITE.qrImage) — renders on the booking page and in Book modals |
| Mini program name (A1) | "Search 体育馆 in WeChat" |
| Front desk phone (A8) / Emergency (A9) | **RESOLVED Dec 14**: footer shows Building Manager 87572273 / 17858327596; safety box shows the 7×24 hotlines — Campus police 0573-87572110 · Emergency 0573-87572119 · Medical 0573-87572120 · Campus service 0573-87572114 |
| Gym B badminton, East/West tennis hours (A4–A6) | ~~Default hours + grey dagger~~ **RESOLVED Dec 14**: confirmed as standard WK/WE hours, dagger removed |
| Hours "last updated" | Set at data freeze (team decides) |

### 6.2 Responsive (every device, incl. foldables)

Fluid 320px→∞, no horizontal scroll; card grid 1-up → 2-up → 3-up across the ladder; `dvh` + `safe-area-inset`; touch targets ≥44px. Full ladder + test matrix in design-plan §7.

### 6.3 "Book on WeChat" and card "Book" links

Desktop (`pointer: fine`): opens a modal with the QR *(or its placeholder tile)* + "Scan with WeChat to open the booking mini program". Mobile (`pointer: coarse`): navigates to the How to Book page (a phone can't scan its own screen). The QR also appears at top and bottom of the How to Book page, per the guide.

## 7. Open items register

| ID | Item | Owner | Blocks |
|---|---|---|---|
| A1–A3 | Mini program name, QR, linked account | Thalakorn | Booking page, Book modals |
| A4–A6 | Gym B badminton + East/West tennis hours | Thalakorn | 3 facility cards, hours strip |
| A7 | Default-hours sanity check | Thalakorn | Hours strip |
| A8–A9 | ~~Front desk + emergency numbers~~ RESOLVED Dec 14 | Thalakorn | Footer, safety box |
| A10–A11 | ~~Official Account / Instagram~~ RESOLVED Dec 14 (account live, Instagram absent) | Thalakorn | Footer social links |
| F1 | Download fonts (fontsource) | Build | Everything |
| ZH1 | 中文 review pass | Fu Yiye (before Dec 18) | Bilingual completeness |

Resolved: pickleball photo (Dec 13, real photo in place); management approvals (programs ×5, form recipient `teeraas.24@intl.zju.edu.cn`, no photo restrictions).

## 8. Milestones (ship-fast: one build, data swapped in as it arrives)

| # | Milestone | Gate |
|---|---|---|
| M0 | Spec + design plan approved | User sign-off |
| M1 | Scaffold: Next.js + next-intl + fonts + header/footer chrome | Both locales render |
| M2 | Home complete with placeholders | All 7+1 sections |
| M3 | How to Book complete | 7 steps + good-to-know |
| M4 | Register form (mailto) | Submits composed mail |
| M5 | Responsive + accessibility pass | Test matrix green |
| M6 | Export + Vercel + demo dry-run | Local export demos offline |
| M7 | Data swaps (A-items) + 中文 review | As items arrive, ≤Dec 24 |
| M8 | Dec 18 oral presentation → Dec 25 final submission | Course deadlines |

## 9. Acceptance checklist

- [ ] Brand tokens exactly per guide (#003F88, #E7EEF8, white, #1A2433, #5A6478; no red; 12px radii; ≥44px solid-blue buttons; Archivo/Source Sans 3/Noto Sans SC local)
- [ ] Logos per guide: emblem 44px header on white circle + favicon + links home; full logo on white footer strip only
- [ ] All 14 facility cards, grouped Gym A / Gym B / Outdoor, correct data + photos; walk-in card shows no Book link
- [ ] Hours strip with "last updated" line
- [ ] 6 bilingual safety rules + emergency line
- [ ] Programs section: Fitness First slider (3 touching cards, featured centre, edge arrows), 5 programs cyclable, every card photo label tagged "(sample 示例)" and intro states proposals pending approval, sample times within real facility hours; each program has a detail page with sample tags and Register CTA
- [ ] How to Book: 7 steps, screenshots with circled buttons intact, good-to-know box
- [ ] Register form submits mailto to `teeraas.24@intl.zju.edu.cn`; privacy note present
- [ ] Every pending item shows its designated placeholder (§6.1) — no fabricated data anywhere
- [ ] EN and 中文 complete and reviewed; `<html lang>` + hreflang correct
- [ ] Responsive matrix (design-plan §7) passes incl. 466×678 and 890×626 (iPhone Duo folded/unfolded)
- [ ] Keyboard navigable, visible focus, reduced-motion respected, meaningful alt text in both languages
- [ ] Local static export runs the full demo offline; Vercel deploy live
