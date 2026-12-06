<!--
✒ Metadata
    - Title: Termux Tutorial README (Termux Tutorial Edition - v2.0)
    - File Name: README.md
    - Relative Path: README.md
    - Artifact Type: docs
    - Version: 2.0.0
    - Date: 12/06/2026
    - Update: Sunday, December 06, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
      commit trailer)
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Changelog:
    - 2.0.0 (12/06/2026) [dendogg + Anthropic - Claude Code] — Rewritten on
      Dennis's direction as a public introduction to the repository. The
      maintainer notes it had accumulated (dev-proxy internals, asset syncing,
      deployment history, storage and link-checker hazards) moved to the root
      CLAUDE.md, corrected where they had gone stale.
    - 1.1.0 (12/05/2026) [dendogg + Anthropic - Claude Code] — The site went
      live; "Before deploying" became "Deployment" with the live URL.
    - 1.0.0 (08/10/2026) [dendogg + Anthropic - Claude Opus 5] — The README as
      written before this header; that history is in git log.

✒ Description:
    The public front page of the repository: what the Termux Tutorial is, where
    to read it, what the three courses cover, how to run the site locally and
    how to contribute. Written for a visitor who has never seen the project.

✒ Key Features:
    - The live site, linked first
    - The three courses and every lesson in them
    - How the lessons work: practice terminal, phone-first, local progress
    - A plain privacy statement, including the one third-party exception
    - A four-command local setup and the repository layout
    - Credits and licence

✒ Other Important Information:
    - Dependencies: the two screenshots in .github/readme/
    - Compatible platforms: rendered by GitHub; any Markdown reader
    - Scope: this file introduces the project. Working notes for maintainers
      belong in CLAUDE.md, not here.
---------
-->

# Termux Tutorial

> Android runs Linux underneath. Termux is the terminal it never shipped with.

[![Read the tutorial](https://img.shields.io/badge/read-the%20tutorial-d4b15c?style=flat-square)](https://dnoice.github.io/termux-tutorial/)
[![Licence: BSD 3-Clause](https://img.shields.io/badge/licence-BSD%203--Clause-8e8676?style=flat-square)](LICENSE)
[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

A free, three-part course that takes you from installing
[Termux](https://termux.dev) on an Android phone to running a full Linux desktop
on it. The lessons are written in plain English, and the first course puts a
live practice terminal in nearly every one, so you can start typing commands
before you install anything.

**Read it here: <https://dnoice.github.io/termux-tutorial/>**

<p align="center">
  <img src=".github/readme/hub.png" width="64%" alt="The Termux Tutorial home page: a short introduction, a progress panel, and cards for the Beginner, Intermediate and Advanced courses.">
  &nbsp;
  <img src=".github/readme/lesson-phone.png" width="27%" alt="A lesson on a phone, with the practice terminal open, three commands run, a grey autosuggestion after the prompt, and a row of touch keys underneath.">
</p>

## The three courses

Each course assumes the one before it. If you have used a terminal before, skim
the first and start at the second.

| | Course | Lessons | You will be able to |
| :-: | :--- | :-: | :--- |
| 1 | [**Beginner**](https://dnoice.github.io/termux-tutorial/beginner/) | 11 | Install Termux without breaking it, drive a shell from a phone keyboard, reach your real files, and use the package manager with confidence. |
| 2 | [**Intermediate**](https://dnoice.github.io/termux-tutorial/intermediate/) | 8 | Point that shell at the phone itself: Termux:API for battery, sensors and notifications, scripts that survive a reboot, and a web server you can expose and then close. |
| 3 | [**Advanced**](https://dnoice.github.io/termux-tutorial/advanced/) | 9 | Run a real Debian userland under PRoot, put an XFCE desktop on the phone's own screen with Termux:X11, hand 3D work to the GPU where the hardware allows, and compile packages on the handset. |

<details>
<summary><strong>Course 1: Beginner</strong> — every lesson</summary>

**Start Here**

1. Why Termux (not the Play Store)
2. Installing Termux Safely
3. Your First Session
4. Upgrade Your Shell to Fish
5. Sessions, Copy & Paste

**Foundations**

1. Navigating the Filesystem
2. Files & Folders
3. Bridging Android Storage
4. Package Management with pkg
5. Optimizing the Keyboard
6. Where to Next

Plus a command cheatsheet and a troubleshooting page.

</details>

<details>
<summary><strong>Course 2: Intermediate</strong> — every lesson</summary>

**The Android Bridge**

1. Wiring Up Termux:API
2. Reading the Device
3. Talking Back to Android

**Scripting & Automation**

1. From Commands to Scripts
2. Making It Run Itself

**Serving From Your Pocket**

1. A Web Server in Your Pocket
2. Opening a Door to the Internet
3. Where to Next

Plus a command cheatsheet and a troubleshooting page.

</details>

<details>
<summary><strong>Course 3: Advanced</strong> — every lesson</summary>

**A Real Distribution**

1. Root Without Rooting
2. Installing a Full Distro
3. Living in the Container

**A Desktop on Your Phone**

1. A Display Server on Android
2. Bringing Up XFCE
3. The Desktop in the Container

**Hardware & Your Own Builds**

1. Handing Work to the GPU
2. Building Packages of Your Own
3. Where to Next

Plus a command cheatsheet and a troubleshooting page.

</details>

## How the lessons work

- **A practice terminal in the page.** It behaves like Termux running the fish
  shell: grey autosuggestions, live command highlighting, a small filesystem to
  move around in. It is a simulator, so nothing you type can break anything,
  and it works offline once the page has loaded.
- **Built for a phone.** Phone keyboards have no `ESC`, `TAB`, `CTRL` or arrow
  keys, so every practice terminal carries a row of them, like the extra-keys
  row Termux itself provides.
- **An optional real Linux machine.** A few lessons offer a real Debian system
  that boots inside the browser tab. It starts only when you press the button.
- **Your progress stays with you.** Finished lessons, your name and your avatar
  are saved in your browser. There is no account to create.
- **Light and dark themes**, and the choice follows you across all three
  courses.

## What you need

To read the lessons and use the practice terminals, a modern browser on any
device. To follow along for real, an Android phone or tablet. The first course
covers which Termux build to install and why it should not come from the Play
Store.

## Privacy

The site is static files. There are no accounts, no analytics, no cookies and
no tracking, and fonts and icons are served from the site itself, so ordinary
browsing makes no third-party requests. Your progress never leaves your
browser.

There is one exception, and it only happens when you ask for it. Pressing
**Boot Linux** on a lesson with the optional Debian machine loads the
[CheerpX](https://cheerpx.io) runtime from `cxrtnc.leaningtech.com` and streams
a disk image from `disks.webvm.io`. That exposes your IP address and the page
you came from to Leaning Technologies, the company that makes it. Nothing the
courses teach depends on it.

## Run it locally

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/dnoice/termux-tutorial.git
cd termux-tutorial
node scripts/each.mjs ci
npm run dev
```

Then open <http://localhost:4321/termux-tutorial/>. That one address serves the
home page and all three courses, at the same paths the published site uses.

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Starts everything behind one URL, with live reload |
| `npm run build` | Builds the whole site into `_site/` and checks every internal link |
| `npm run preview` | Serves the built `_site/` exactly as it will be published |
| `npm run check` | Type-checks all four projects |

## What is in this repository

The site is four small [Astro](https://astro.build) projects that are built
separately and published together as one GitHub Pages site.

```text
hub/                             the home page and progress dashboard
termux-tutorial-for-beginners/   course 1
termux-tutorial-intermediate/    course 2
termux-tutorial-advanced/        course 3
global-assets/                   artwork and fonts shared by all four
global-docs/                     audits, decisions and walkthroughs
scripts/                         the dev server, build and link checks
```

Lessons are MDX files under each course's `src/content/docs/`. A push to `main`
rebuilds and republishes the site; a pull request runs the same build and
checks without publishing.

## Contributing

Corrections, clearer explanations and new lessons are all welcome. A typo fix
can go straight to a pull request; for anything larger, please open an issue
first so the approach can be agreed before you write it.

- Each course has a `CONTRIBUTING.md` covering how its lessons are structured
  and what its build checks:
  [Beginner](termux-tutorial-for-beginners/CONTRIBUTING.md),
  [Intermediate](termux-tutorial-intermediate/CONTRIBUTING.md),
  [Advanced](termux-tutorial-advanced/CONTRIBUTING.md).
- [`CLAUDE.md`](CLAUDE.md) holds the maintainer notes for the repository as a
  whole, and each project has its own.
- Found a command that does not work on your phone? That is the most useful
  report there is. Please say which device and Android version.

## Built with

[Astro](https://astro.build) and [Starlight](https://starlight.astro.build),
[React](https://react.dev), [xterm.js](https://xtermjs.org) for the terminals,
and [WebVM / CheerpX](https://webvm.io) for the optional Debian machine. Type is
set in Inter, Crimson Pro, Source Serif 4 and JetBrains Mono, from
[Fontsource](https://fontsource.org). Lesson icons are
[Font Awesome 6 Free](https://fontawesome.com).

The background artwork draws on [Simple Icons](https://simpleicons.org) (CC0),
[Feather](https://feathericons.com) (MIT, Cole Bemis) and Tux, the Linux mascot
drawn by Larry Ewing. The Android robot is reproduced or modified from work
created and shared by Google and used according to terms described in the
Creative Commons 3.0 Attribution License.

Termux Tutorial is an independent project. It is not affiliated with the Termux
project or with Google.

## Licence

[BSD 3-Clause](LICENSE). You are free to reuse the lessons and the code under
its terms.

One thing to check before reusing the code commercially: the optional Debian
machine runs on CheerpX, which is free for non-commercial and educational use
and has its own [licence](https://cheerpx.io). The practice terminal and
everything else in the courses carry no such condition.

---

<p align="center">
  Brought to you by <strong>digiSpace Studio</strong> · Made with epic amounts of coffee by <strong>Dennis Smaltz</strong>
</p>
