# Portal redesign: interactive app showcase

## Intent
eternivity.com should feel appealing and alive. A first-time visitor should quickly see what each app is like and want to open one. The owner will try it locally and say if it doesn't feel right.

## Goals
- Hero with an interactive showcase of the four apps (Expense Tracker, Password Vault, Cricket Scorer, Task Reminder).
- Warmer, more characterful look carried through every page.
- Works on phones, keyboard and screen readers; respects reduced motion.

## Non-goals
- No change to routes, auth flows, form logic or copy on sign-in, register, profile, reset and OTP pages beyond the shared styles.
- No new runtime libraries beyond a self-hosted font.

## Anti-goals
- Decoration that says nothing about the apps (blobs, glows, gradient text).
- Motion that loops for no reason or can't be paused.

## Approaches considered
1. **Interactive showcase hero (picked).** Tabs for the four apps over one large live preview that cycles slowly until the visitor takes over; each preview does one real thing. Puts the most interesting content (the apps) first.
2. Scroll-driven story, one full section per app. More dramatic but long, and it buries the sign-in.
3. Restyle only (new colours and type, same layout). Cheapest, but doesn't make the page interactive, which is what was asked.

## Design (approved by the owner)
- **Hero:** headline and sign-in actions on the left; on the right the showcase: four tabs, one preview. Auto-advances about every 6 s, pauses on hover/focus and once the visitor interacts; off for reduced motion.
  - Task Reminder: a task can be ticked.
  - Password Vault: a password reveals while held.
  - Cricket Scorer: a button bowls the next ball and the score updates.
  - Expense Tracker: the balance counts to a new value when an entry is added.
- **Colour:** deep navy frame; each app's own colour lives only inside its preview (teal tasks, blue vault, pitch green cricket, green money). One accent for the chrome.
- **Type:** Bricolage Grotesque (display, self-hosted via fontsource) for headlines; Instrument Sans for body.
- **Below the hero:** four larger app tiles linking to each info page; one line about the single sign-in; footer.
- **Motion:** one load-in sequence; responses to actions; nothing else loops.
- **Mobile:** tabs become a horizontally scrollable row; preview below the headline.
- **Rest of site:** new tokens (colour, type) apply everywhere through `src/styles/base.css`.

## Left to the builder
Exact palette values, spacing, preview content details, tile layout.
