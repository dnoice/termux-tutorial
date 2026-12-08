<!--
✒ Metadata
    - Title: Where We Left Off (Termux Tutorial Edition - v2.7)
    - File Name: WHERE-WE-LEFT-OFF.md
    - Relative Path: WHERE-WE-LEFT-OFF.md
    - Artifact Type: docs
    - Version: 2.7.0
    - Date: 12/07/2026
    - Update: Monday, December 07, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
      commit trailer)
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Changelog:
    - 2.7.0 (12/07/2026) [dendogg + Anthropic - Claude Opus 5.5] — Adds the
      blinking prompt Dennis asked for in the installing lesson, on PR #10.
    - 2.6.0 (12/07/2026) [dendogg + Anthropic - Claude Opus 5.5] — PRs #7 and
      #8 merged and deployed. TT-07's answer removes the courses' unused sharp
      on PR #9, which leaves no audit findings and no allowScripts entries.
    - 2.5.0 (12/07/2026) [dendogg + Anthropic - Claude Opus 5.5] — PR #6
      merged with the splash and the studio name only, so the rest of the
      round is on PR #7; PR #8 carries the npm audit fixes Dennis chose in
      TT-06. TT-07 replaces TT-06 as the open question.
    - 2.4.0 (12/07/2026) [dendogg + Anthropic - Claude Opus 5.5] — Records the
      evening's round, decided through the Decision Queue (TT-01 to TT-05):
      the splash rework, the studio name, the old splash copies removed, the
      dev proxy fix, the About box and branch deletion. The Pages switch is
      flipped. Open items now live in the queue; this file points to them.
    - 2.3.0 (12/07/2026) [dendogg + Anthropic - Claude Code] — Records the
      series rail and interactive breadcrumb Dennis asked for, which replace
      the course switcher in the header of all three courses.
    - 2.2.0 (12/06/2026) [dendogg + Anthropic - Claude Code] — Records the
      README rewrite Dennis asked for and the new root CLAUDE.md that took its
      maintainer notes; adds the repository's About box to the open items.
    - 2.1.0 (12/06/2026) [dendogg + Anthropic - Claude Code] — Adds the day
      after: the studio colophon Dennis asked for, on every page, and the
      astro-icon update that removed a deprecated build dependency he had
      spotted in the install log. One new decision is waiting on him.
    - 2.0.0 (12/05/2026) [dendogg + Anthropic - Claude Code] — Rewritten from
      scratch. The August note said the site was two switches away from live;
      Dennis enabled Pages on 12/05/2026 and it deployed, so every "blocked"
      statement in it had become false. This version records the live state,
      the first round of fixes made after seeing the site in a browser, and
      what is still open.
    - 1.0.0 (08/12/2026) [dendogg + Anthropic - Claude Opus 5] — The original
      end-of-session note, written while deployment was still blocked.

✒ Description:
    The handoff note for whoever opens this repository next: what state the
    project is in, what was last done and verified, and what is waiting on a
    decision. Read it before starting work; rewrite it when the state changes.

✒ Key Features:
    - The live URL and how a change reaches it
    - What the last round of work changed, grouped by what a visitor sees
    - What was verified, and how, so the claims can be re-checked
    - Open items, split into "needs Dennis" and "needs a real phone"
    - The three commands that run, build and typecheck everything

✒ Other Important Information:
    - Dependencies: none; it describes the repository it sits in
    - Compatible platforms: any Markdown reader
    - Limitations: a snapshot. The dated heading says when it was true.
---------
-->

# Where we left off — 12/07/2026

## The site is live

**<https://dnoice.github.io/termux-tutorial/>** — the hub at the root, the three
courses at `/beginner/`, `/intermediate/` and `/advanced/`. 28 lessons in all
(11, 8 and 9), each course a single unbroken Next-button rail from its front
door to its last lesson, with a handoff into the next course.

A push to `main` rebuilds and redeploys everything through
`.github/workflows/deploy.yml`. A pull request runs the same build and guards
without deploying.

The Pages source is GitHub Actions now, so GitHub's own Jekyll run no longer
follows each push and fails beside the real deploy. The repository's About box
links to the live site.

## What this round changed

All of it came from looking at the deployed site in a browser for the first
time.

**The boot splash.** It did not look like the site it opened onto, and it was
quietly breaking the hub underneath it.

- Re-skinned to the Fire Watch tokens; the artwork was recoloured to the same
  dark terminal palette the practice terminals use (v1.2.0 — paint and fonts
  only, no geometry or id changed).
- `splash.css` had shipped the standalone harness's page reset. Loading after
  `hub.css`, it replaced the hub's `body` rule on every visit: the parchment
  theme rendered on a near-black canvas and every card inherited the wrong font
  and ink. Removed; the file no longer styles `html` or `body`.
- The once-per-session gate had been lost in the port, so the eight-second
  sequence played on **every** return to the hub. Restored.
- The bezel was drawn 3.5% larger than the artwork inside it. Fixed at the
  measurement.

**The page balance on a desktop monitor.**

- Sidebar badges were breaking mid-word ("Recommen" / "ded"). Sidebar rows are
  now a label column and a badge column in all three courses.
- The lesson rail is wider from 1440px up, and every lesson title in the series
  sets on one line there.
- Type and layout step up together at 1920px and 2560px instead of leaving a
  720px column adrift on a large screen.
- The hub seats its content between the masthead and the footer on tall
  screens.

**Phones** — the audience this series is for — keep the layout they had, with
two improvements: the menu drawer's badges line up, and the hub's hero and
progress panel have the gap between them that was missing.

**The learner path.** All three courses were read start to finish as a learner
who types exactly what the page says: 45 findings, all closed. The findings and
what was done about each are recorded, closed in place, in:

- `global-docs/audits/beginner/2026-12-05-lesson-flow.md` (17)
- `global-docs/audits/intermediate/2026-12-05-lesson-flow.md` (13)
- `global-docs/audits/advanced/2026-12-05-lesson-flow.md` (15)

The ones a learner would have hit hardest:

- **Course two was written for bash; course one leaves the learner in fish.**
  Commands typed at the prompt are now given in fish, with the bash spelling
  beside them. Scripts stay POSIX.
- **Course one described a phone that does not exist**: a `❯` prompt (fish
  ends in `>`), no extra keys until you build them (Termux ships two rows), an
  empty `termux.properties`, a `clear` that keeps the scrollback.
- **Steps that could not work as written**: a backup of a folder the previous
  lesson had emptied, practice hints that failed on a stale package list, a
  boot script that never started cron, a scheduled job with no way to see it
  run, a tunnel lesson serving an empty folder.
- **The practice terminal** now ignores a trailing `# note`, as a real shell
  does, so a lesson line pasted whole runs.
- **Course three's GPU lesson** paired a Vulkan driver with a server that only
  speaks GLES; the two routes are now taught separately.

## How it was verified

- `npm run build` at the root: all four projects, assembly, and the
  cross-course link check.
- A scripted browser walk of the assembled site, on a desktop viewport and an
  emulated Pixel 7: hub → every lesson by its Next button → each course's
  terminus, marking each lesson complete and typing into each practice
  terminal. 28 of 28 lessons, no console errors, no horizontal scroll.
- Every command the beginner lessons hint or print, typed into their practice
  terminals in a browser.
- Screenshots and measurements at 360, 412, 915×412 (phone landscape), 768,
  1024, 1280, 1366, 1440, 1920 and 2560 wide, in both themes.

None of this was run on a physical Android device. Each audit record ends with
a **Needs a real device** list; those are the statements to check with a phone
in hand.

## Added on 2026-12-06

**A footer colophon on every page**, after the one on Dennis's Physics
Playground: "Brought to you by digiSpace Studio", a chip linking to the
repository and naming the BSD-3-Clause licence, and "Made with epic amounts of
coffee by Dennis Smaltz". One line on a desktop, three centred lines on a phone
and in a lesson's reading column.

- The hub renders it from `hub/src/components/Colophon.astro`, replacing the
  old "Built with Astro + Starlight" line on both pages.
- Each course renders it from `src/components/overrides/Footer.astro`, under
  Starlight's own footer, so the Next-button rail is untouched.
- Checked in a browser at 1366, 412 and 320 wide in both themes: no horizontal
  scroll, text contrast 5.3:1 or better, the link reachable by keyboard with a
  visible ring, and the sentence reading correctly with the icons removed.

**`astro-icon` 1.1.5 → 1.2.0 in all three courses.** `npm` had been printing
`whatwg-encoding@3.1.1: Use @exodus/bytes instead` on every install. That
package arrived through astro-icon's old icon toolchain and was only ever used
at build time; 1.2.0 drops that branch, taking 44 packages with it, and no
deprecated package is left in any course lockfile. Every icon on the site was
compared pixel by pixel between the two builds: same sizes, and nothing beyond
edge antialiasing differs. Each course gained a tracked, empty
`src/assets/icons/` because 1.2.0 warns when its configured icon folder is
missing.

**The README is a public introduction again.** It had become the place every
maintainer note landed. It now says what the tutorial is, links the live site,
lists the three courses and their lessons, and gives a four-command setup, with
two screenshots from `.github/readme/`. Everything it used to carry about how
the monorepo works moved to a new root `CLAUDE.md`, with four statements
corrected on the way (asset syncing, the hand-held copies of the project
layout, where the pre-monorepo histories live, and how to install). That file
opens with a table of which document is for which reader.

## Added on 2026-12-07

**The course switcher left the header.** On Dennis's direction the three
numbered course links now live in two places in every course:

- **A series rail** at the far left on tablets and desktops: the hub and the
  three courses as numbered tiles, collapsed by default, with a toggle that
  shows their names. From 100rem wide it is open by default and pushes the page
  over, and the choice is remembered across all three courses. Narrower than
  that it opens as a flyout over the lesson list. On a phone the same links sit
  at the top of the slide-out menu.
- **A breadcrumb** above every page title, course home and 404 included:
  series home, course, section, page. The course, section and page steps each
  open a menu of their neighbours, so it doubles as a way to switch course or
  jump to another section or lesson.

The header now shows the course's own title on every width. The components are
in `src/components/series/` in each course, with the course list in
`src/lib/series.ts`; each course's `CLAUDE.md` has a section on what will bite.

Verified: the root build (45 pages, 2,068 internal links, 400 crossing a course
boundary, 0 broken) and typecheck (0 errors), 38 scripted interaction checks,
and a walk of every page at five width and theme combinations. Not verified on
a physical phone.

## Added on the evening of 12/07/2026

Open questions for Dennis now go to the Decision Queue, project
`termux-tutorial` (codes TT-01 and on), not into this file or the chat. The
round's answers are all in. **PRs #6, #7 and #8** merged that evening: the
splash and the studio name, the rest of the round, and the audit fixes. **PR
#9** removes the courses' unused sharp:

- **The boot splash tells one story** (TT-01). Everything but the chips and the
  ring was reworked: the screen powers on, one command types at a time, the
  terminal sends a trace to each chip clockwise, and one sweep laps the ring.
  Skip and reduced motion no longer cut the terminal text off. `hub/CLAUDE.md`
  has the detail.
- **The studio is "digiSpace Studio"** everywhere now, the splash included
  (TT-02).
- **The courses' old splash copies are gone** (TT-04): the unmounted
  `BootSplash.astro`, its styles and its copy of `termux_linux_elements.svg`, in
  all three. The splash lives in the hub only. The standalone harness in
  `scratchpad/load-screen-idea/` stays, as Dennis's working area; it predates
  the rework, so nothing is copied back from it.
- **The hub's progress panel loads under `npm run dev`** (TT-05). The dev proxy
  had sent a module's own imports to the front door; `scripts/dev.mjs` now
  routes them to the project that served the module.
- **npm 11's install-script prompts were answered** (TT-05) by allowing esbuild
  and sharp in each `package.json`'s `allowScripts`. The audit fixes then took
  both packages out of the trees, esbuild with Astro 7.4 and sharp with TT-07,
  so no entries remain. A new package with an install script prompts again.
- **The npm audit fixes, non-breaking only** (TT-06, PR #8). Astro moves to
  7.4.14 inside `^7`, and with it comes Vite's fix for its Windows dev-server
  flaw. Astro 7.4 no longer installs
  `@astrojs/markdown-remark`, which the courses' rehype plugin needs, so each
  course now lists it; its `CLAUDE.md` says why. Astro 7.4 also drops esbuild,
  so #8 prunes those `allowScripts` entries.
- **The courses' direct sharp 0.34.5 is gone** (TT-07, PR #9). It was the last
  finding in each course, and nothing loaded it: Astro 7.4 brings its own sharp
  0.35.6, which its image service resolves. `npm audit` now reports 0 in all
  four projects.
- **The first Termux prompt blinks** (PR #10). The installing lesson promises
  "a blinking prompt"; `components/lesson/TermuxPrompt.astro` now draws it on
  the practice terminals' screen with a brass block cursor on xterm's 600ms
  rhythm, steady under reduced motion. It replaced a code block that could not
  blink.

Done outside the repository: the About box carries the live link and the
description "A hands-on, three-course Termux tutorial you can start in the
browser" (TT-03), and merged branches are deleted automatically (TT-05).

Verified: assets in sync, typecheck 0 errors, 0 warnings and 0 hints in all
four projects, and the root build at 45 pages and 2,068 internal links with 0
broken; the dev fix in a browser, with no console errors. PRs #7 and #8 passed
CI and deployed.

## Waiting on you

- **PR #9 and PR #10**, for your merge, in either order; they touch different
  files. #9 changes only the courses' dependencies, and #10 the one lesson.
- **Git history** still carries pre-scratchpad blobs. Rewriting it would shrink
  the clone and is invasive; untouched, as the root `CLAUDE.md` records.

## Picking it back up

```bash
npm run dev        # all four projects, one URL: localhost:4321/termux-tutorial/
```

```bash
npm run build      # builds all four, assembles, verifies every cross-course link
```

```bash
npm run check      # typechecks all four
```

Install with `node scripts/each.mjs ci`, not `npm install` — a plain install on
a different platform rewrites all four lockfiles.
