# Portal showcase redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the portal home hero with an interactive four-app showcase and refresh the site-wide look.

**Architecture:** New tokens in `src/styles/base.css` restyle every page. The home page gets a `Showcase` component (tabs + one preview panel) with one preview component per app, each holding its own tiny local state. Auto-advance lives in a small hook.

**Tech Stack:** React 18, TypeScript, Vite, CSS modules, lucide-react, fontsource.

**Spec:** `docs/superpowers/specs/2026-12-22-portal-showcase-design.md`

## Global Constraints
- No runtime libraries added except `@fontsource-variable/bricolage-grotesque`.
- Routes, auth flows and form logic unchanged.
- Auto-advance ~6 s, pauses on hover/focus, stops for good after the first interaction, off under `prefers-reduced-motion`.
- Each app's colour only inside its own preview: tasks teal `#2bb3a0`, vault blue `#5b8cff`, cricket pitch green `#3fae5a` with amber `#f2b33d`, money green `#4cc38a`.
- No blobs, glows, gradient text, looping decoration.
- Phones: tabs scroll horizontally; preview under the headline.

## Review Focus
- Keyboard: tabs reachable with Tab, switch with arrow keys (ARIA tabs pattern); `aria-selected`, `aria-controls` set.
- Reduced motion: no auto-advance and no count-up animation.
- Narrow screens (360 px): no horizontal page scroll; tab row scrolls inside itself.
- Signed-in visitors: hero shows "Signed in as …" instead of the sign-in buttons, as today.
- Hold-to-reveal on touch: pointer and keyboard (Space/Enter held) both reveal, release hides.

Verification for every task: `npm run build` passes (it runs `tsc`), then a Playwright screenshot at 1440 and 390 px wide in `scratchpad`, reviewed by eye. The portal has no unit-test setup and the work is visual, so no test runner is added.

---

### Task 1: Tokens and type

**Files:** Modify `src/styles/base.css`, `src/main.tsx`, `package.json`

- [ ] Install `@fontsource-variable/bricolage-grotesque`; import it in `src/main.tsx`.
- [ ] In `base.css`: navy ramp (`--bg #0b1020`, `--surface #121931`, `--raised #1a2342`, text `#eef1fa` / `#a7afc6` / `#7b84a0`), accent stays one colour for chrome, add `--display: 'Bricolage Grotesque Variable', var(--font)`; `h1, h2` use `--display`.
- [ ] Build, screenshot About and Login to confirm other pages still read well. Commit is left to the owner.

### Task 2: Showcase shell

**Files:** Create `src/pages/Home/showcase/Showcase.tsx`, `Showcase.module.css`, `useAutoAdvance.ts`

**Interfaces:**
- Produces: `useAutoAdvance(count: number, intervalMs: number): { index: number; select(i: number): void; pause(): void; resume(): void }` — `select` also stops auto-advance permanently.
- Produces: `<Showcase />` rendering four tabs (`role="tablist"`) and the matching preview panel (`role="tabpanel"`), with a thin progress bar on the active tab while auto-advancing.

- [ ] Implement the hook (interval reset on select; respects `matchMedia('(prefers-reduced-motion: reduce)')`).
- [ ] Implement tabs with arrow-key navigation; panel swaps with a short fade.
- [ ] Build and screenshot.

### Task 3: The four previews

**Files:** Create `src/pages/Home/showcase/{TasksPreview,VaultPreview,CricketPreview,MoneyPreview}.tsx` sharing `Showcase.module.css`

- [ ] TasksPreview: three tasks, one overdue; clicking the round check ticks/unticks and updates "N open".
- [ ] VaultPreview: three logins; press-and-hold (pointer or Space/Enter) on the eye reveals that password.
- [ ] CricketPreview: score, batter, bowler, this-over balls; "Bowl" adds the next ball from a fixed sequence and updates runs/wickets/overs.
- [ ] MoneyPreview: balance and three entries; "Add salary" appends an entry and the balance counts up (instant under reduced motion).
- [ ] Build and screenshot each tab.

### Task 4: Home layout

**Files:** Modify `src/pages/Home/Home.tsx`, `Home.module.css`

- [ ] Hero: two columns (text left, `<Showcase />` right), stacked on phones; keep existing auth actions / signed-in line.
- [ ] Replace small cards with four larger tiles (icon, name, one line, host, "Learn more" to the info page, "Open" to the app), coloured edge in the app's colour.
- [ ] One line about single sign-in; remove the three-facts row.
- [ ] One load-in sequence for the hero only.
- [ ] Build, screenshots at 1440 and 390, signed-out state.

### Task 5: Run locally for the owner

- [ ] Start `npx vite --port 5175` in the background and give the owner the URL.
