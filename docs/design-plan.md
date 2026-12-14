# ZJUI Gymnasium Website — Design Plan

v1.0 · Dec 13, 2026 · Status: **awaiting approval**

Companion to [spec.md](spec.md). Defines *how it looks and moves*: tokens, chrome, components, page blueprints, responsive ladder, accessibility. One ruling idea: **an official ZJU page that feels as inviting as a commercial gym site — never a gym that sells.** Where the two reference sites conflict, ZJU brand rules win.

- From **intl.zju.edu.cn** we take credibility patterns: utility-bar-less clean header with logo + nav + language switch, icon quick-links, photo-card sections, a full institutional footer.
- From **Fitness First** we take rhythm only: full-bleed photo hero with a short bold headline, an icon "why" strip, confident numbers, large-photo showcase. We take none of its sales mechanics (no pricing, trials, testimonials, membership CTAs).

---

## 1. Design tokens

### 1.1 Color (locked by the Build Guide)

| Token | Value | Use |
|---|---|---|
| `--blue` | #003F88 | Header/footer bg, headings, buttons, links, tags |
| `--blue-hover` | #00306B | Button/link hover (darkened 10%, same hue) |
| `--blue-focus` | #2A5FAD | Focus rings (visible on both blue and white) |
| `--sky` | #E7EEF8 | Card/info-box backgrounds, section tints |
| `--white` | #FFFFFF | Page bg, text on blue |
| `--ink` | #1A2433 | Body text |
| `--ink-soft` | #5A6478 | Small notes, meta, placeholder text |
| Red | — | **Never used** (also: no orange/green accents anywhere) |

Photos and the two official logos are the only non-palette color sources. Overlay on hero photos is always `--blue` at 45–65% with a left-to-right gradient (solid left → transparent right) so white text sits on ≥4.5:1 contrast.

### 1.2 Type

| Role | Font | Weight/size (desktop → mobile) |
|---|---|---|
| H1 (page/hero) | Archivo | 700, clamp(30px → 44px) / 1.15, −0.5% tracking |
| H2 (section) | Archivo | 700, clamp(22px → 30px) |
| H3 (card/group) | Archivo | 600, 18–20px |
| Body | Source Sans 3 | 400, 16px base / 1.6 |
| Small/meta/notes | Source Sans 3 | 400, 13–14px, `--ink-soft` |
| 中文 | Noto Sans SC | 400/500/700 matching the above roles |

Line lengths capped ~70ch. Chinese strings render in Noto Sans SC via font stack fallback (`"Source Sans 3", "Noto Sans SC", sans-serif`) — no separate styling needed for mixed strings.

### 1.3 Space, radius, elevation

- Radius: **12px** on cards, photos, info boxes, inputs (locked by guide). Buttons/ tags: 8px (a deliberate half-step for small elements) unless approval says otherwise.
- Spacing scale: 4/8/12/16/24/32/48/64. Section padding: 64px desktop → 32px mobile.
- Container: max-width 1200px, side padding 24px (16px under 600px).
- Elevation: cards flat with 1px `#D8E2F0` border; hover lifts `translateY(-2px)` + shadow `0 8px 24px rgba(0,63,136,.12)`. Nothing floats higher than modals.
- Buttons: solid `--blue`, white text, min-height **44px**, padding 12px 24px, 8px radius. Secondary/ghost: 1.5px `--blue` border, blue text, white bg.

## 2. Global chrome

### 2.1 Header (sticky, both pages)

```
┌────────────────────────────────────────────────────────────────────┐
│ (emblem on white circle 44px) ZJUI Gymnasium   Home How to Book    │
│                                  国际校区体育馆   Register   EN|中文 [Book on WeChat] │
└────────────────────────────────────────────────────────────────────┘
```

- White bar, 1px bottom border, 72px tall (64px mobile). Emblem + bilingual wordmark left (wordmark stacks EN over 中文). Clicking → Home.
- Nav center-right; **EN | 中文** switch (active language bold+blue, inactive grey link — mirrors intl.zju.edu.cn); solid-blue **Book on WeChat** button far right.
- ≤820px: nav collapses to a hamburger opening a full-width `--blue` panel (links, switch, Book button stacked, ≥56px rows). Header never covers content: `scroll-margin-top` on all anchored sections.
- On scroll the header gains a soft shadow; it never turns transparent.

### 2.2 Footer

`--blue` bg, white text, 4 columns desktop → stacked mobile: (1) booking note + front desk phone *(placeholder §7.2)* + address; (2) quick links (Home, How to Book, Register); (3) social icons (render only when real accounts exist — WeChat QR chip + Instagram); (4) small print (course credit, "mini program is the source of truth"). Bottom: **white strip** holding the full campus logo (~120px) left + address right — the logo only ever sits on white, per the guide.

## 3. Components

### 3.1 Facility card

```
┌──────────────────────┐
│      photo 16:10     │ ← object-fit cover, 12px top corners
│ [Gym A · 1F]         │ ← blue tag overlaid on photo's bottom-left
├──────────────────────┤
│ Swimming Pool 游泳池  │ ← H3 + 中文
│ Mon–Fri 17:30–21:00  │ ← clock icon, 14px
│ Weekends 13:30–21:00 │
│ Book a swimming      │ ← one-line note, ink-soft
│ ticket. Hot showers… │
│           Book →     │ ← link-style (blue, arrow), not a big button
└──────────────────────┘
```

Grid: `repeat(auto-fill, minmax(min(100%, 260px), 1fr))`, gap 24px — yields 1-up <560px, 2-up 560–899px, 3-up ≥900px (capped by container). TBC hours show the default times + grey "to be confirmed 待确认" dagger. Hover: photo zooms 1.03 (300ms, reduced-motion off), card lifts.

### 3.2 Group anchor chips (the intl.zju icon-grid pattern)

Above the facilities: a row of 4 pill-chips with line icons — **All · Gym A · Gym B · Outdoor** — scroll/filter to the group. Sticky-offset anchored. On mobile they become a 2×2 or horizontal-scroll row.

### 3.3 "Why train here" strip — REMOVED Dec 13 per user decision ("not really useful"). Section deleted from Home; hero now flows directly into the hours strip. (Kept here as a record only.)

### 3.4 Sample program card

Same silhouette as facility card but `--sky` bg, dashed 1.5px `--blue` border (reads as "not final"), no photo:

```
┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐ ╌ dashed blue border
│ [Proposed — pending approval 拟开设·待确认]   ← corner badge chip
│ Personal Training & Small-Group Strength     ← H3 + 中文
│ 力量训练私教/小班课                          ← (14px, ink-soft)
│ (cal) Tue & Thu 18:00–19:00  (sample 示例)   ← Lucide calendar line icon
│ (usr) Coach Wang 王教练      (sample 示例)   ← Lucide user line icon
│ Survey basis: 21 of 46 respondents train for strength
│                        [Register interest →] ← ghost button → /register
└╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘
```

The two "(sample 示例)" suffixes render in `--ink-soft` italic 13px — visibly example-grade at any size. When real classes are confirmed, badge + suffixes drop away and the card becomes a solid-border real class card. Sample times must sit inside the facility's real hours (pool classes end by 21:00).

### 3.5 Booking step row

Desktop: screenshot left (320px, 12px radius, 1px border, subtle shadow) / text right, alternating sides; step number in a 32px blue circle. ≤760px: stacks — screenshot full-width, then text. Mini-program UI terms (预订, 场次分类…) stay in 中文 with EN gloss inline, exactly as the guide words them.

### 3.6 Placeholders (designed, never broken-looking)

QR tile: 200px square, 2px dashed `--blue` border, QR icon + "Mini program QR pending from Gymnasium 二维码待提供" centered on `--sky`. Phone: grey "[to be added 待补充]" in `--ink-soft`. All swap-ready: one data file each.

### 3.7 QR modal ("Book on WeChat" on `pointer: fine`)

Centered card: QR (or placeholder tile), "Scan with WeChat to open the booking mini program", bilingual, close on Esc/backdrop. On `pointer: coarse` the button routes to `/booking` instead (a phone can't scan its own screen).

### 3.8 Icons

Lucide line set (stroke 1.75, round caps) for: safety rules (id-card, shirt, heart-pulse, help-circle, waves, rotate-ccw…), why-strip, chips, clocks, arrows. Social icons as simple monochrome paths. No emoji anywhere.

## 4. Page blueprint — Home

Order follows the Build Guide exactly, with the stats band and programs section inserted (spec D2/D4).

```
1 Header (sticky)
2 HERO — full-bleed swimming-pool-gym-a-1f.jpg, blue gradient overlay L→R
   H1 "ZJUI Gymnasium 国际校区体育馆"
   line: "Pools, courts and a fitness center for students and staff.
          Find a facility, check its hours, then book on WeChat."
   [See facilities ↓] [How to book →]
   stats band pinned to hero's bottom edge (4 numbers, white on blue scrim):
     13 facilities · 10 sports · 25 m heated pool · ¥0 to book
3 WHY strip (§3.3)
4 HOURS strip — --sky box, two rows (most facilities / pool) + "last updated"
5 FACILITIES — group chips, then H2 per group (Gym A / Gym B / Outdoor)
   13 cards (§3.1)
6 PROGRAMS — H2 + honest intro line, 5 sample cards (§3.4) → /register
7 HOW TO BOOK (short) — 4 numbered steps in a row (1 Open the mini program
   2 Pick a sport 3 Tap 预订, choose a time 4 Show the 入场 QR at the gate)
   + [Full booking guide →]
8 SAFETY — --sky box, 6 rules in a 3×2 icon grid (2-col mobile), emergency
   line beneath (§7.2 placeholder until A9)
9 Footer
```

Hero photo: **swimming pool** (guide's first choice; the pool is the signature facility and matches the welcome line). Height `60dvh` desktop / `70dvh`-max-560px mobile; content bottom-left; `dvh` so foldable/browser chrome can't crop it.

## 5. Page blueprints — How to Book & Register

**How to Book**: slim page intro band (`--sky`): H1 + one-liner + QR *(placeholder §3.6)* + [Open mini program] button. Then 7 step rows (§3.5) with `scroll-margin` anchors. Ends with "Good to know" `--sky` box, 6 short lines in 2 columns (1 mobile). QR repeats beside it.

**Register**: narrow text column (640px). H1 "Register interest 报名意向" + one-liner restating honesty ("programs are proposed, not yet scheduled — schedules shown are examples"). Fields per spec §3.6 — 16px inputs, 12px radius, 1.5px focus ring, 44px submit. Checkbox group mirrors the 5 program cards; **Preferred schedule** is a select listing the five sample slots ("Tue & Thu 18:00–19:00" … + "Any time / flexible 灵活"), labeled with the same "(sample 示例)" treatment; **Instructor preference** is an optional free-text field. Submit → `mailto:` compose; below: plain-text target address + "sent from your own e-mail app; this site stores nothing" + tiny privacy line.

## 6. Motion

One quiet language: sections fade-and-rise 12px on first scroll-in (250ms, ease-out, staggered 60ms within grids); card hovers per §3.1; smooth-scroll for anchor chips. All of it behind `prefers-reduced-motion: reduce` → everything snaps instantly, hover zooms off. No autoplay, no parallax, no scroll-jacking.

## 7. Responsive & accessibility

### 7.1 Ladder

| Tier | Width | Layout behavior |
|---|---|---|
| Base | 320–559px | 1-up cards, hamburger, stacked steps/hero stats wrap 2×2 |
| Mid | 560–899px | 2-up cards (opened flip / Duo folded 466px / small tablet), hamburger until 820px |
| Wide | 900–1279px | 3-up cards, full header (Duo unfolded 890px just below → 2-up + compact header option) |
| Max | ≥1280px | container caps 1200px, air grows |

Short viewports (Duo unfolded 890×626): hero `dvh`-sized, no fixed-height blocks, sticky header stays 64px, stats band wraps.

### 7.2 Test matrix (Chrome DevTools emulation)

360×800 phone · 344×882 Z Fold cover · 673×841 Z Fold inner · 466×678 **iPhone Duo folded** · 890×626 **Duo unfolded** · 768×1024 tablet · 1280 & 1440 desktop · 320px stress test (no horizontal scroll) · 400% browser zoom reflow.

### 7.3 Accessibility floor

Contrast: `--blue`/white 10.7:1, `--ink` on `--sky` 12+:1 — all text ≥4.5:1. Visible `--blue-focus` rings; full keyboard path incl. modal focus-trap; `lang`/`hreflang` per locale; bilingual alt text; icons `aria-hidden` with text labels; ≥44px targets; form labels + inline errors bilingual; reduced-motion per §6.

## 8. Deliberately NOT taken from Fitness First

Pricing/membership CTAs, "free trial" anything, testimonials, countdowns, popups, chat widgets, before/after imagery, urgency copy. Our only CTAs are **Book on WeChat**, **See facilities**, **How to book**, and **Register interest** — all informational.

---

### Approval box

- [ ] Tokens & chrome (§1–2) approved
- [ ] Home blueprint (§4) approved — incl. hero = pool photo, stats band, programs placement
- [ ] How to Book / Register blueprints (§5) approved
- [ ] Responsive ladder + matrix (§7) approved
- Sign-off: ____________ date: ______
