# Design System: nahtlos.ai

Web-design and interaction source of truth. Pair with `voice.md` (copy) and `CONTEXT.md` (terms). Tokens live in `frontend/src/app/globals.css`.

## Idea

**The model proposes, a person decides.** The site works the way the agents do. The colours come from the author's legend in the Ondojo editor, where a colour in a document has a meaning.

## Colour

| Token | Light | Dark | For |
|---|---|---|---|
| `--bg` | `oklch(100% 0 0)` | `oklch(20% 0.016 265)` | page |
| `--surface` | `oklch(96.4% 0.004 255)` | `oklch(25.5% 0.018 265)` | slides |
| `--fg` | `oklch(21% 0.02 265)` | `oklch(95.5% 0.004 260)` | text and every action |
| `--muted` | `oklch(45% 0.018 262)` | `oklch(74% 0.014 262)` | secondary text |
| `--border` | `oklch(87% 0.008 260)` | `oklch(36% 0.018 263)` | lines |
| `--mark` | `oklch(93.5% 0.176 104)` | `oklch(90% 0.165 104)` | **proposed** |
| `--mark-ok` | `oklch(86.5% 0.15 153)` | `oklch(82% 0.145 153)` | **approved**, chosen |
| `--mark-stop` | `oklch(81% 0.115 18)` | `oklch(76% 0.12 18)` | **stopped**, missed |

- **Ink is for actions, markers are for states.** No marker colour on a button, no marker as decoration.
- Text on a marker is always `--on-mark`. `themeContract.test.ts` checks every pair for 4.5:1.
- The Project stage is the only place with other large colours: one world per project.

## Type

Schibsted Grotesk for everything, through `next/font`. Its capital I has serifs, so "KI" and "AI" cannot be read as "Kl" and "Al". Headings 800, tight. No tabular figures: they pull "5.6" apart.

Scale: 14 / 16 / 18 / 22 / 28 / fluid 32–50 (`h-section`) / fluid 40–84 (`h-page`). Compounds with a hyphen stay on one line (`KeepWords`).

## Layout

- Container `wrap`, 78rem. Groups are held by space and single lines, not by cards.
- One filled button leads. The header's booking button appears only once the page's own has scrolled away.
- Radius: 6 px for buttons and inner panes, 10 px for a Replay's window, none on paper. The portrait is a cut-out standing on the yellow close.
- No label above headings, no badges, no numbering on things that are not steps.

## The ads question

- One strip at the bottom of the page, set off by a line. It covers no footer link and blocks nothing.
- "Ablehnen" and "Zustimmen" have the same size, weight and colour. No filled button and no marker here: neither answer is the proposed one.
- The answer can be changed in the footer under "Cookie-Einstellungen".

## Replays

- The window is rebuilt from the client app's own components: its colours, typeface, icons and words. Nothing in it follows this site's tokens, and nothing in it can be used.
- Above it: the app's name, what it is for, what the agent does. Three sentences at most. Below it: that it is rebuilt and that the data is made up.
- One story per Replay, 15 seconds or so, and it ends on the result. An agent that asks before it sends ends on that question.
- The window is hidden from assistive technology. The same story follows as a list in words.

## Motion

- A Replay plays once, when its lower part comes into view: prompt, thinking, actions. It pauses out of view, holds its last picture and has one button to pause or play again. With `prefers-reduced-motion` the last picture is there from the start.
- The Project stage moves on swipe, click, arrow keys and play. It never starts by itself. A still must be the film's exact first frame.
- No scroll effects, no smooth-scroll library, no intro. `prefers-reduced-motion` turns the rest off.
- **Budget:** mobile Lighthouse Performance ≥ 90.

## Responsive contract

No horizontal overflow at: 360×800, 390×844, 430×932, 600×960, 820×1180, 1024×768, 1366×768, 1440×900, 1920×1080.
