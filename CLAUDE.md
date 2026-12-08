<!--
✒ Metadata
    - Title: Monorepo Working Notes (Termux Tutorial Edition - v1.2)
    - File Name: CLAUDE.md
    - Relative Path: CLAUDE.md
    - Artifact Type: docs
    - Version: 1.2.0
    - Date: 12/07/2026
    - Update: Monday, December 07, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
      commit trailer)
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Changelog:
    - 1.2.0 (12/07/2026) [dendogg + Anthropic - Claude Opus 5.5] — The Pages
      source switch is ticked: it is GitHub Actions now, and the Jekyll run
      no longer follows each push. The Title's version had lagged at v1.0.
    - 1.1.0 (12/07/2026) [dendogg + Anthropic - Claude Code] — Each course's
      src/lib/series.ts, new with the series rail and breadcrumb, joins the
      list of places that hold the course layout by hand. Prompted by Dennis's
      review of the rail asking that future courses integrate smoothly.
    - 1.0.0 (12/06/2026) [dendogg + Anthropic - Claude Code] — First version.
      Dennis asked for the README to become a public introduction; the
      maintainer notes it had been carrying moved here. Four were corrected on
      the way: how shared assets reach each project, which files still hold
      the project layout by hand, where the pre-monorepo histories live, and
      how to install.

✒ Description:
    Working notes for the repository as a whole: how the four projects are run,
    built, assembled and deployed together, and the cross-project hazards that
    no single project's notes can describe. Read it before changing anything
    under scripts/, .github/ or global-assets/, or anything that crosses a
    project boundary.

✒ Key Features:
    - Which document is for which reader, so notes stop landing in the README
    - Every root command and what it guards
    - The topology manifest and the three places that still copy it by hand
    - Why live reload needs a unique HMR path per project
    - How shared assets are fanned out, and why they are copies
    - Deployment status and the one switch still to flip
    - The two cross-project hazards: storage keys and deferred links
    - The third-party runtime exception and its licence

✒ Other Important Information:
    - Dependencies: none; it describes the repository it sits in
    - Compatible platforms: any Markdown reader; loaded by coding agents as
      project instructions
    - Limitations: sizes, dates and run ids quoted in the body are snapshots.
      Prefer the file or command a claim points at over the claim.
---------
-->

# CLAUDE.md — working notes for the monorepo root

Project knowledge for the **repository as a whole**: four Astro projects that
build separately and ship as one GitHub Pages site. Each project has its own
`CLAUDE.md` with the detail for that project; this file holds what crosses the
boundaries between them.

## Which document is for whom

| File | Reader | Holds |
| :--- | :--- | :--- |
| `README.md` | A stranger arriving at the repository | What the tutorial is, where to read it, the courses, a four-command setup, credits. **Public-facing. No working notes.** |
| `CLAUDE.md` (this file) | Maintainers and coding agents | How the monorepo works and what will bite |
| `<project>/CLAUDE.md` | Whoever is editing that project | That project's stack, rules and gotchas |
| `WHERE-WE-LEFT-OFF.md` | Whoever opens the repository next | Current state, what was last done, what is waiting on Dennis |
| `global-docs/` | Anyone tracing a decision | Audits, decisions, walkthroughs, artwork handoffs |

**The README is not a notebook.** It was one until 12/06/2026: dev-proxy
internals, deployment history and storage hazards had piled up in front of the
sentence that says what the project is. If a note explains *how the repository
works* or *why something is the way it is*, it goes here or in `global-docs/`.
The README changes when the answer to "what is this and how do I read it"
changes.

## Where to run npm

**Everything runs from this root.** There is one address to remember, and it is
the same path GitHub Pages serves:

```bash
node scripts/each.mjs ci   # once: a clean install in all four projects
npm run dev                # http://localhost:4321/termux-tutorial/
```

Install with `ci`, not `npm install` or `npm run install:all`. A plain install
on a different platform rewrites all four lockfiles. Reach for
`npm run install:all` only when you mean to change dependencies.

`npm run dev` starts all four dev servers on internal ports and puts a reverse
proxy in front of them, routing by the same path prefixes production uses. The
URL in the address bar is character-for-character the production URL, the
series switcher works, cross-course links resolve, and live reload is proxied
so edits in any of the four projects still hot-reload. Ctrl-C stops all four.

| From the root | What it does |
| :------------ | :----------- |
| `npm run dev` | All four dev servers behind one URL. **This is the normal one.** |
| `npm run build` | Builds all four, assembles `_site/`, verifies every cross-course link |
| `npm run preview` | Serves the built `_site/` at the same URL — what Pages will actually serve |
| `npm run check` | Typechecks all four (`astro build` does **not** typecheck) |
| `npm run check:links` | Cross-course link check alone, against an existing `_site/` |
| `npm run check:hmr` | Each project's HMR path matches what the proxy routes |
| `npm run assets:sync` | Fans `global-assets/` out into every project |
| `npm run assets:check` | Verifies those copies without writing; exits 1 on drift |
| `npm run install:all` | `npm install` in all four |
| `npm run clean` | Runs each project's `clean` script where it has one |

The root `package.json` is an orchestrator, **not** an npm workspace. Its own
`"//"` block records why: hoisting would put four projects' Astro, Vite and
xterm resolutions in one tree, and the courses' xterm SSR alias depends on
Node's own resolver.

## Why one repo

GitHub Pages publishes exactly one artifact per repository. Three repos meant
three sites, three base paths, and cross-links that could rot independently —
and they already had: a misspelled sibling repo name survived three separate
audits, because nobody could confirm which spelling was real. The answer turned
out to be that the sibling repos should not exist.

One repo, one site. `.github/workflows/deploy.yml` builds each project
separately — with its own guards and typecheck — then assembles them:

```text
_site/                 <- the hub (the front door)
_site/beginner/        <- course 1
_site/intermediate/    <- course 2
_site/advanced/        <- course 3
```

The hub reads each course's `LESSONS` array **from disk at build time** for its
dashboard totals, and fails the build if a course is present but unparseable —
so it can never quietly ship claiming a finished course does not exist.
`hub/CLAUDE.md` has the full account.

Each project keeps its own `package.json`, dependencies, build guards and
`base`. They are independent projects that happen to ship together.

## The layout is declared once — almost

The four-project layout is **declared** in `scripts/projects.mjs`. The dev
proxy, the assembler, the cross-course link checker, the HMR guard, the asset
sync, `each.mjs` and the hub's course loader all read it, so adding a course is
one entry there *for those tools*.

**Three places still hold the layout by hand and must be updated with it:**

- **`.github/workflows/deploy.yml`** — its `cache-dependency-path` list and its
  per-project install, typecheck and build steps name all four directories.
- **`hub/src/lib/courses.ts`** — it imports the ids and directories from the
  manifest, but its `BLURBS` and `FALLBACK_KEYS` maps are keyed by course id. A
  course added to the manifest and not there gets an empty blurb, which is at
  least visible on the page.
- **`src/lib/series.ts` in every course** — `SERIES_COURSES` and the
  `CourseId` type list the three courses for the series rail, the breadcrumb's
  course menu and the phone's course row. The copies are identical below their
  headers, so change all three together. A course missing from its *own* list
  fails its build, because `seriesPaths()` throws when the base path names no
  known course. A course missing from the *other* courses' lists fails nothing:
  their rail and menus simply do not offer it.

Each course's `scripts/check-links.mjs` also lists the assembled course
segments in `COURSE_SEGMENTS`; see "Two things that will bite".

Nothing fails if you update the manifest and forget `deploy.yml` — which is
exactly the drift shape this repo keeps producing. Making CI derive its matrix
from `projects.mjs` is the obvious fix and has not been done.

## Live reload needed one non-obvious thing

Vite builds its HMR WebSocket URL from `server.hmr.path`, not from the page's
base — and the default is `/`, so all four dev servers would tell the browser
to open `ws://localhost:4321/`. Four identical URLs cannot be routed, and Vite
stamps a per-server token on the handshake, so the three that reached the wrong
server would be *rejected*. The symptom is the nasty kind: the hub hot-reloads,
the three courses silently stop, and nothing appears in any terminal.

Each project therefore declares a unique `vite.server.hmr.path` (`/@hmr/<id>`),
and `npm run check:hmr` — which runs before `npm run dev` and in CI — fails if
a config and the manifest ever disagree.

## Assets: one directory to edit, generated copies everywhere else

**`global-assets/` is the assets directory.** It is the only place shared
artwork is edited.

```text
global-assets/
  linux_scatter_field_v3.svg        the page background, dark
  linux_scatter_field_v3_light.svg  and light
  termux_linux_elements.svg         inlined by BootSplash at build time
  favicon.svg
  fonts/                            the eight latin woff2 faces
```

**Every project gets its own copy of what it uses**, written by
`scripts/sync-assets.mjs`:

| Copied to | What | Why a copy |
| :--- | :--- | :--- |
| `<project>/src/assets/` | The two scatter-field SVGs; `termux_linux_elements.svg` where the project has a `BootSplash` | Reaching across the project boundary (`url('../../../global-assets/x.svg')`) builds perfectly and is broken in dev: Vite serves an out-of-root file as `/@fs/<absolute path>`, which belongs to no project behind the single-port proxy and leaks the author's filesystem path into the stylesheet |
| `<project>/public/favicon.svg` | The favicon | `public/` is copied verbatim into the output and cannot be aliased or resolved through Vite |
| `<project>/public/fonts/*.woff2` | The font faces | `@font-face` needs a literal, un-hashed URL — and faces are registered *per document*, so a face cached from a course page is unusable on a hub page that never declares it |

```bash
npm run assets:sync                 # fan global-assets/ out into every project
npm run assets:check                # verify without writing; exits 1 on drift
npm run assets:sync -- --refresh    # re-pull the fonts from @fontsource-variable first
```

Edit the original, then sync. CI runs the check, so a copy edited by hand fails
the pipeline.

**Not synced, deliberately:** `og-default.png` / `og-default.svg` are
per-project. The social card carries the course's own name, so those four
copies genuinely differ and unifying them would be wrong.

Each course also tracks an empty `src/assets/icons/` (a `.gitkeep`). That is
astro-icon's configured `iconDir`, not a synced asset; the course notes explain
it.

`.github/readme/` holds the two screenshots the README shows. They are
documentation, not site assets: nothing in the build reads them. Retake them
when the home page or the practice terminal changes enough that they mislead.

## `scratchpad/` is never committed

`scratchpad/` is the author's own working area for media: artwork that was made
and then set aside, variant explorations kept in case one is wanted later,
superseded revisions, working bundles, screenshots. It is git-ignored and it
**stays** git-ignored — nothing in it is part of the site, and nothing in it
should ever be committed. A fresh clone does not have one.

The line between the two directories is simply whether the frontend serves it:

| | |
| :--- | :--- |
| `global-assets/` | Everything the site actually uses. Edit here; `assets:sync` fans it out. |
| `scratchpad/` | Everything else the author has made. Git-ignored, on disk only. |

Roughly 9 MB moved from the repository into `scratchpad/` before the repo went
public (August 2026), including the retired backgrounds and the first
boot-splash drawing.

**Removing them from the tree did not remove them from history.** A `git clone`
still pulls those blobs. That is a one-time download and nothing about the
published site is affected. Shrinking it would mean rewriting history, which
invalidates every existing clone and every commit SHA, so it is deliberately
not done.

## Working inside one course

You can still drive a single project directly, and the per-course guards are
where the detail lives:

```bash
cd termux-tutorial-for-beginners
npm run build    # curriculum guard + astro build + link check
npm run check    # typecheck
```

Read that project's `CLAUDE.md` first. They are long and load-bearing — they
record the decisions that are expensive to undo by accident.

Adding a lesson means registering its slug in three places —
`src/lib/progress.ts`, the `sidebar` array in `astro.config.mjs`, and the
`<LessonComplete slug="…">` in the lesson. `scripts/check-curriculum.mjs` fails
the build if they disagree.

The hub is the exception: `cd hub && npm run build` verifies nothing beyond
compiling two pages. See `hub/CLAUDE.md`.

## Deployment

**Live since 2026-12-05:** <https://dnoice.github.io/termux-tutorial/>. A push
to `main` rebuilds all four projects, assembles them and redeploys; a pull
request runs the same build and guards without deploying.

- [x] **The repository is public** (2026-08-12). Pages does not publish from a
      private repo on the free plan, and going public was chosen over Pro.
- [x] **Pages is enabled** (2026-12-05). Until it was, `actions/configure-pages`
      failed inside the **build** job with "Get Pages site failed" — before the
      deploy job started at all, which is why a green build log could still end
      in a red run.
- [x] **Settings → Pages → Source = GitHub Actions** (switched on the evening
      of 12/07/2026; the API reports `build_type: workflow`). The workflow
      deployed either way, because it publishes its own artifact, but the
      branch source also ran GitHub's own Jekyll "pages build and deployment"
      on every push to `main`, and that run failed: Jekyll cannot build this
      tree, and would drop `_astro/` (it ignores paths starting with an
      underscore) if it could. Leave it on GitHub Actions.

**Pre-public check, run 2026-08-11 — clean.** Going public exposes every
commit, not just the current tree, so this was checked across the whole
history: no tracked `.env`, key or credential files, no secret-shaped strings
in any commit, no absolute local paths, and nothing ignored-but-tracked. The
only email in tracked content is `lewing@isc.tamu.edu` — Larry Ewing, who drew
Tux — which is attribution, not a leak.

## Two things that will bite

**Storage keys are deliberately not shared.** Every project is a path under one
origin *and one base directory*, and `localStorage` is scoped to the origin,
not the path. Beginner uses `tmx:beginners:v1`, intermediate
`tmx:intermediate:v1`, advanced `tmx:advanced:v1`; the hub reads all three and
writes the shared profile back into each. A well-meaning consolidation would
make each course silently overwrite the other's progress and profile.
`starlight-theme` is correctly shared — the rule is never share *progress*, not
never share storage.

**A course's link checker cannot see its siblings.** Cross-course links resolve
only in the assembled site, so each course's `scripts/check-links.mjs`
recognises them and **defers** them: `COURSE_SEGMENTS` lists the assembled
courses explicitly (so a typo in the segment is still caught) and
`SIBLING_PREFIXES` is derived from it. Add a course when it starts being
assembled and not before: an entry for an undeployed course turns a real 404
into a silent pass.

Deferred is not skipped. `scripts/check-assembled-links.mjs` resolves those
links against the assembled tree — the only place all four projects exist at
once — and it runs both in CI and from `npm run build` at this root. That guard
cannot live inside a course, and it is why a broken cross-course link should
never be something you discover from a failed deploy.

## The CDN exception

The site's no-third-party stance is real but not absolute, and the README says
so to the public in its Privacy section. The detail:

| Runtime dependency | Where it comes from |
| :--- | :--- |
| Fonts, icons, xterm.js, React, Starlight | bundled at build, served from our own origin |
| CheerpX runtime + Debian image (sandbox only) | `cxrtnc.leaningtech.com`, `wss://disks.webvm.io`, at click time |

A multi-gigabyte disk image cannot be self-hosted on Pages. It is acceptable
because the feature is optional, user-initiated, and degrades to a clear error
pointing back at the offline simulator — nothing the courses teach depends on
it.

- **Availability.** `CHEERPX_VERSION` is pinned in each course's
  `LiveSandbox.tsx`. If Leaning Technologies retires it the sandbox stops
  booting. Keep it pinned anyway — a floating `latest` trades a predictable
  break for an unpredictable one.
- **Licensing.** CheerpX is free for non-commercial and educational use, which
  is what this is. The README's Licence section tells reusers to review the
  [CheerpX licence](https://cheerpx.io) before commercial use; keep that
  sentence if the README is rewritten again.
- **The privacy claim is checkable.** Every key the site stores is prefixed
  `tmx:` (with `starlight-theme` as the one sanctioned exception), and the
  hub's settings dialog reports storage by summing that prefix. A key outside
  the convention is invisible in that readout.

## History

Each course was developed in its own git repository before the monorepo. Those
histories are kept in `_pre-monorepo-history/`, which is git-ignored so they
never become submodules. **It exists only on the author's machine**; a fresh
clone does not have it. Where it is present:

```bash
git --git-dir=_pre-monorepo-history/termux-tutorial-for-beginners.git log --oneline
```

## Do not undo

- **The README stays a public introduction.** See the table at the top.
- **The root stays an orchestrator, not a workspace.**
- **The three progress keys stay distinct.**
- **`og-default.*` stays per-project.**
- **`CHEERPX_VERSION` stays pinned.**
- **No per-project deploy workflow.** Pages publishes one artifact per
  repository; the root workflow assembles all four.
