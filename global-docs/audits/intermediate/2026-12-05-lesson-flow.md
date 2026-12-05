<!--
✒ Metadata
    - Title: Termux Intermediate Learner-Path Audit (Termux Tutorial Edition - v1.0)
    - File Name: 2026-12-05-lesson-flow.md
    - Relative Path: global-docs/audits/intermediate/2026-12-05-lesson-flow.md
    - Artifact Type: docs
    - Version: 1.0.0
    - Date: 12/05/2026
    - Update: Saturday, December 05, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
      commit trailer)
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Description:
    The learner-path audit of course two (Termux Intermediate), run on
    2026-12-05, with the resolution of every finding recorded in place. It
    answers one question: can a learner who finished course one start at the
    Welcome page and work through every lesson without hitting a step that
    fails, a file that does not exist, or a check that does not match what
    they see.

✒ Key Features:
    - The verdict and a learner-state ledger: what each lesson needs on entry
      and leaves behind on exit
    - The status of the 17 findings of the 2026-08-09 lesson-flow audit and the
      Critical/High content findings of the 2026-08-09 comprehensive audit
    - Thirteen current findings (F1-F13), each with a Resolution or Open line
    - Tables of every practice-terminal command and every cross-course
      reference, re-checked after the fixes
    - An "Earlier audits" section for updating global-docs/README.md, and a
      "Needs a real device" list of statements nobody has run on a phone

✒ Other Important Information:
    - Dependencies: none to read. Paths are relative to
      termux-tutorial-intermediate/src/content/docs/ unless stated; "C1:" means
      termux-tutorial-for-beginners/src/content/docs/
    - Compatible platforms: plain Markdown; describes Termux from F-Droid or
      GitHub on Android 7+ with fish as the login shell
    - Limitations: fish and Termux were not available where the audit and the
      fixes were made, so shell and device behaviour is from documentation and
      source, not from a run. Line numbers are those of the audited files and
      have since moved.
---------
-->

# Audit — learner path, start to finish

**Repository:** `termux-tutorial` (monorepo), course `termux-tutorial-intermediate` (course 2 of 3)
**Date run:** 2026-12-05
**Scope:** the learner's path only — every numbered step, every file a step
needs, every "it worked" check, the practice terminal, the two reference pages,
and the references to course one. Paths below are under
`termux-tutorial-intermediate/src/content/docs/` unless stated otherwise.
`C1:` means `termux-tutorial-for-beginners/src/content/docs/`.

**Method:** a read-only audit — no file was changed and nothing was built or
installed while auditing. Every content file was read in sidebar order with a
ledger kept of what the learner has on entering and leaving each lesson; every
command the pages tell the learner to type was checked against the shell the
learner actually has (fish, from course one) and against the simulator source
(`src/components/terminal/shell.ts`) for the one practice terminal; every
"course one" claim was checked against the beginner course's files; the
findings of the two 2026-08-09 audits were re-checked against the current
files. F3 was checked against the upstream Termux:Boot README and the
termux-services source. fish and Termux were not installed in the audit
environment, so shell behaviour is from knowledge of fish, not from a run.

**Status:** **Closed on 2026-12-05, same day.** All thirteen current findings
(F1–F13) are resolved in the lesson and reference files. Of the earlier
audits' open items, every real path gap and factual contradiction is closed;
three items are left open on purpose (lesson-flow #8, #12, #13 — repetition,
length and design, none of them a path gap). `npm run build` (curriculum
guard, Astro build, link check) and `npm run check` both exit 0 after the
fixes. Statements that still need a phone are listed at the end.

Line numbers in the findings are those of the files **as audited**; the fixes
moved them.

## 1. Verdict

**Yes, with caveats.** There are no Blockers: the rail is intact (index → 7 lessons → where-next, every closing "Next" matches the sidebar and `LESSONS`), there are no stubs left, and every package, app, file and directory a later lesson uses is created earlier. But a learner who did exactly what course 1 recommended (fish as login shell) hits steps that fail as written in lessons 2, 3, 4 and 5, because bash-only syntax is given at the prompt. Beyond that: the Termux:Boot script cannot work as written, the tunnel lesson switches to a new empty directory without a step to put the page in it, the optional browser VM exercise cannot be finished on a phone keyboard, and the two reference pages (now written) contradict the lessons in several places. Of the 17 prior lesson-flow findings, 3 are fixed and 14 are still open.

**After this pass (2026-12-05):** the caveats above are closed. Prompt steps in
lessons 2–5 are given in fish with the bash spelling beside them, the boot
script starts the supervisor, the tunnel lesson copies the page into `~/www`,
the VM exercise needs no control key, and the reference pages agree with the
lessons. See the Resolution line under each finding.

## 2. Learner-state ledger

| # | Lesson | Required on entry | Left behind on exit |
| :- | :- | :- | :- |
| 0 | `index` | Course 1: Termux from F-Droid/GitHub, fish login shell, `nano`, `~/storage`, volume-key shortcuts, sessions, `>`/`>>`, `cat >` + Ctrl-D | Nothing; one practice-terminal hint |
| 1 | `bridge/api-setup` | F-Droid, `pkg` | Packages `termux-api`, `jq`; app Termux:API; skills: pipe, `jq '.x'`, `jq -r`, `timeout 10`, the hang-vs-not-found diagnosis |
| 2 | `bridge/reading-the-device` | `termux-api`, `jq`, Termux:API app | Permissions on Termux:API: Location, Camera, Microphone (Phone is prompted but never named); files `~/shot.jpg`, `~/note.m4a`; `$(…)` shown at the prompt |
| 3 | `bridge/talking-back` | Same | Notification permission for Termux:API; optionally `~/journal.txt`; notification ids `battery`, `water`; a `PCT` variable (fails in fish) |
| 4 | `automation/shell-scripts` | `jq`, `termux-api`, the `cat >` paste trick | `~/bin/` on PATH via `fish_add_path`; `~/bin/greet.sh` (optionally renamed `greet`); `~/bin/battery-check` (no extension, `sh` shebang, executable); skills: shebang, `chmod +x`, `$1`, `$(…)`, `if`/`[`, exit codes, `set -eu`, `sh -x` |
| 5 | `automation/scheduling` | `~/bin/battery-check`, `nano` (from course 1), Termux:API | Packages `cronie`, `termux-services`; service `crond` enabled; a crontab; optionally `~/cron-env.txt`, `~/cron.log`, `~/crontab.bak`; job id 1 (then cancelled); app Termux:Boot; `~/.termux/boot/start-services.sh` |
| 6 | `serving/local-server` | Termux:API (for the IP), a laptop on the same Wi-Fi | Package `python` (conditional), optionally `nodejs` + npm `http-server`; `~/site/index.html`; optionally `~/server.log`; possibly a server still on port 8080 |
| 7 | `serving/tunnels` | A working local server | Packages `curl`, `cloudflared`, `procps`, optionally npm `localtunnel`; `~/www/` (empty unless the learner improvises) |
| 8 | `where-next` | — | Links to course 1 and course 3, cheatsheet, troubleshooting, progress |

**Ledger changes after this pass (2026-12-05):** lesson 2 now names the Phone
and Microphone permissions; the lesson-3 variable is set with `set PCT ( … )`
and works in fish; lesson 4 rewrites `~/bin/greet.sh` to take an argument;
lesson 5 leaves `EDITOR` as a fish universal variable (or a `~/.bashrc` line),
adds `~/bin/battery-job` and `~/job.log`, and its boot script leaves
`~/boot.log`; lesson 6 has the learner open a second session early; lesson 7
fills `~/www` with `cp ~/site/index.html ~/www/`.

## 3. Status of prior-audit findings

### Lesson-flow audit (`global-docs/audits/intermediate/2026-08-09-lesson-flow.md`)

| # | Finding | Status | Current evidence |
| :- | :- | :- | :- |
| 1 | `battery-check` vs `battery-check.sh` | **FIXED** | `automation/scheduling.mdx:96, 168, 194, 349, 357` all say `battery-check`; matches `automation/shell-scripts.mdx:484, 521` |
| 2 | Quoting caution cites an example that does the opposite | **OPEN** | `bridge/talking-back.mdx:114` still `--button2-action "termux-toast 'Fine. Ten minutes.'"`; `:142-144` still "single quotes on the outside and doubles inside, as in the `--button2-action` above" |
| 3 | Tunnel lesson checks a binding it never set | **FIXED** | `serving/tunnels.mdx:115` `python -m http.server 8080 --bind 127.0.0.1`, explained `:118-121`, tip `:323` |
| 4 | `export EDITOR=nano` / `~/.bashrc` for a fish user | **OPEN** | `automation/scheduling.mdx:81, 84` unchanged |
| 5 | `nano` never installed in this course | **OPEN** (low risk) | No `pkg install nano` in this course; course 1 installs it at `C1:foundations/extra-keys.mdx:75-80` but offers a no-nano route |
| 6 | "Python is almost certainly already on your phone" | **OPEN** | `serving/local-server.mdx:70`, and `:301` "It is already installed"; course 1 only suggests it (`C1:foundations/packages.mdx:~68`) |
| 7 | `jq` installed and introduced again | **OPEN** | `automation/shell-scripts.mdx:435-441` "Install `jq` … this is the missing half of that toolkit"; already installed at `bridge/api-setup.mdx:201` |
| 8 | Volume-key shortcuts re-taught everywhere | **OPEN** (not a path gap) | e.g. `bridge/reading-the-device.mdx:36-50`, `automation/shell-scripts.mdx:160-174` |
| 9 | Both reference pages are stubs | **FIXED as stubs, PARTIAL on accuracy** | `reference/cheatsheet.md` (152 lines) and `reference/troubleshooting.md` (143 lines) are written, no STUB/TODO text. They now contradict lessons (finding F7 below), and `where-next.mdx:186-187` still over-promises "every … scheduler flag" |
| 10 | References to course 1, zero links | **OPEN** | The only link is `where-next.mdx:161` (course root); all 15+ prose citations are unlinked (section 6); `index.mdx:51` has no link |
| 11 | Command substitution used before introduced | **OPEN** | Used at `bridge/reading-the-device.mdx:126` and `bridge/talking-back.mdx:359`; introduced as new at `automation/shell-scripts.mdx:338-341` |
| 12 | `shell-scripts.mdx` does three lessons' work | **OPEN** (length; out of scope) | Still 622 lines |
| 13 | VM repeats the phone exercise | **OPEN** (design; see F5 for the real gap) | `automation/shell-scripts.mdx:192-231` unchanged |
| 14 | "Seven lessons" vs dashboard's eight | **OPEN** | `where-next.mdx:51`; `src/lib/progress.ts:49-57` has 8 entries |
| 15 | `termux-boot` presented as a command | **OPEN** | `where-next.mdx:76` |
| 16 | "seven commands. Six of them" miscount | **OPEN** | `bridge/reading-the-device.mdx:464` (lesson teaches nine) |
| 17 | "three lines" followed by two | **OPEN** | `automation/shell-scripts.mdx:215`; same slip at `:57` |

Status of each row after this pass:

- **#1** — already fixed before this audit; nothing to do.
- **#2** — **Resolution (2026-12-05):** closed with F13. `bridge/talking-back.mdx`: the first `--button2-action` now reads `'termux-toast "Fine. Ten minutes."'`, so the caution that cites it is true.
- **#3** — already fixed; `--directory ~/www` added on top (F4).
- **#4** — **Resolution (2026-12-05):** closed with F2 (`automation/scheduling.mdx`).
- **#5** — **Resolution (2026-12-05):** closed with F2: the `EDITOR` step now says `pkg install nano` if `which nano` prints nothing.
- **#6** — **Resolution (2026-12-05):** closed with F13: `serving/local-server.mdx` checks `python --version` and gives `pkg install python`; the tip no longer says "already installed".
- **#7** — **Resolution (2026-12-05):** closed with F13: the second `pkg install jq` step is removed from `automation/shell-scripts.mdx`.
- **#8** — **Open:** the volume-key tables are repeated on several lessons. The audit marks this "not a path gap"; a learner who opens a lesson cold benefits from them, and removing them is an editorial decision, not a fix.
- **#9** — **Resolution (2026-12-05):** the accuracy half is closed with F7 (`reference/cheatsheet.md`, `reference/troubleshooting.md`, `where-next.mdx`).
- **#10** — **Resolution (2026-12-05):** closed with F12: `index.mdx` links the beginner course, and twelve lesson-level citations in five lessons are now links.
- **#11** — **Resolution (2026-12-05):** closed with F1: `bridge/reading-the-device.mdx` now explains capture where it is first used (`set name ( … )`, with `name=$( … )` named as the bash/script form), and `automation/shell-scripts.mdx` introduces `$(command)` as the script spelling of a move the learner has already made.
- **#12** — **Open:** `automation/shell-scripts.mdx` is long. The audit marks this "length; out of scope"; splitting it would change slugs and the lesson rail.
- **#13** — **Open:** design — the VM exercise repeats the phone exercise on purpose. The real gap inside it (Ctrl-D with no Ctrl key) is closed by F5.
- **#14** — **Resolution (2026-12-05):** `where-next.mdx` now says "Seven lessons before this page" and explains that the dashboard's eight counts this page.
- **#15** — **Resolution (2026-12-05):** `where-next.mdx` now says "The **Termux:Boot** app".
- **#16** — **Resolution (2026-12-05):** `bridge/reading-the-device.mdx` now says "nine commands. Most of them…" — no second number to get wrong.
- **#17** — **Resolution (2026-12-05):** `automation/shell-scripts.mdx`: "Write two lines into a file"; the VM block no longer says "three lines" (F5).

### Comprehensive audit: Critical/High content findings

| ID | Finding | Status | Current evidence |
| :- | :- | :- | :- |
| C1 | Scheduling names a file the learner lacks | **FIXED** | As lesson-flow #1 |
| C3 | Course-complete copy congratulates for course 1 | **FIXED** | `src/components/profile/LessonComplete.tsx:89`, `ProgressDashboard.tsx:~229` now describe course 2 |
| H1 | Base path vs beginner link | **FIXED** (monorepo) | `astro.config.mjs:11`; slots confirmed in `/home/user/termux-tutorial/scripts/projects.mjs:53-75` |
| H4 | Wake-lock advice contradicts the Doze section | **OPEN** | `automation/scheduling.mdx:236-237` "in Doze, the system ignores wake locks" vs `:298-300` and table `:431` "Survives Doze: no — needs a wake lock"; battery-optimisation exemption still a late aside at `:281-286` |
| H5 | Boot script commands a supervisor it never starts | **OPEN** | `automation/scheduling.mdx:475-477` (F3 below) |
| H6 | Quoting caution vs its example | **OPEN** | As lesson-flow #2 |
| H7 | Microphone taught without its permission | **OPEN** | `bridge/reading-the-device.mdx:438-460` has no permission text; the camera section does at `:429-430` |
| H8 | Reference stubs | **FIXED / PARTIAL** | As lesson-flow #9 |
| H9 | Tunnel server has no `--directory` | **OPEN** | `serving/tunnels.mdx:115`; safe only because `cd ~/www` at `:101` runs in the same session |
| H10 | Tunnel server binds all interfaces | **FIXED** | `serving/tunnels.mdx:115, 118-121` |
| H11 | Shutdown check only looks for `cloudflared` | **OPEN** | `serving/tunnels.mdx:290, 296` (F6 below) |

Medium-level items I re-checked because they affect the path: M14 (landing page never links to course 1) is OPEN at `index.mdx:51`; M16 (lessons contradict on whether closing a session kills its process) is OPEN at `serving/local-server.mdx:370-371` vs `serving/tunnels.mdx:252`.

Status of each row after this pass:

- **C1, C3, H1, H10** — already fixed before this audit; nothing to do.
- **H4** — **Resolution (2026-12-05):** `automation/scheduling.mdx`: the Doze paragraph now says the system ignores wake locks *unless the app is exempt from battery optimisation*; the battery-settings paragraph says that switch is the exemption Doze asks about; the wake-lock section says the lock and the exemption work as a pair; the decision table row reads "only with a wake lock *and* the battery exemption"; the recap line matches. `reference/troubleshooting.md` says the same.
- **H5** — **Resolution (2026-12-05):** closed with F3.
- **H6** — **Resolution (2026-12-05):** closed with F13 (same as lesson-flow #2).
- **H7** — **Resolution (2026-12-05):** closed with F13: `bridge/reading-the-device.mdx` now names the Microphone permission dialog and where to grant it by hand.
- **H8** — **Resolution (2026-12-05):** closed with F7.
- **H9** — **Resolution (2026-12-05):** closed with F4: the tunnel lesson's server command carries `--directory ~/www`.
- **H11** — **Resolution (2026-12-05):** closed with F6.
- **M14** — **Resolution (2026-12-05):** closed with F12 (`index.mdx`).
- **M16** — **Resolution (2026-12-05):** closed with F13: `serving/local-server.mdx` now says a backgrounded server (or one in a forgotten session) can still be running and that closing a session stops its foreground program; `serving/tunnels.mdx` says "Closing a session stops the program running in it." The two no longer disagree.

## 4. Current findings, most severe first

No Blockers.

### F1 — Major — bash-only variable assignment given at the fish prompt (lessons 2 and 3)

- `bridge/reading-the-device.mdx:126-127`:
  > `level=$(termux-battery-status | jq .percentage)`
  > `echo "Battery is at $level%"`
- `bridge/talking-back.mdx:359`:
  > `PCT=$(termux-battery-status | jq -r .percentage)`
- **Why it is a gap:** both are numbered steps typed at the prompt, and the learner's prompt is fish (`C1:start/friendly-shell.mdx:61-65`, `chsh -s fish`, badged Recommended). fish rejects a bare `name=value` ("Unsupported use of '='. In fish, please use 'set …'"). The echo then prints `Battery is at %`, and the lesson-3 notification at `talking-back.mdx:367` is titled `Battery: %`. Course 1 itself told the learner `$(date)` fails in fish (`C1:start/friendly-shell.mdx:132-137`). Lesson 2 calls this "the move the rest of the course is built on" (`:122`). Confidence: High.
- **Fix:** give the fish form next to each.
  - `reading-the-device.mdx:126`: `set level (termux-battery-status | jq .percentage)`, with a one-line note: "That is fish, the shell you set up in course one. In bash, and inside the scripts you write two lessons from now, the same thing is `level=$(…)`."
  - `talking-back.mdx:359`: `set PCT (termux-battery-status | jq -r .percentage)`.
  - Reword `reading-the-device.mdx:136` and `:530` ("Wrap any of them in `$( … )`") to match.
  - Same class, lower impact: `automation/shell-scripts.mdx:344-345` (`today=$(date +%Y-%m-%d)`) has no shebang and no statement of where to type it. Add "inside a script:" above it.

**Resolution (2026-12-05):** fixed. `bridge/reading-the-device.mdx`: step 4 is now `set level (termux-battery-status | jq .percentage)` in a `fish` block, followed by a note giving the bash/script spelling and saying fish refuses the bare `level=…` form; the paragraph after the steps, the "One value from anything" line and the recap bullet all give `set name ( … )` first and `name=$( … )` as the bash/script form. `bridge/talking-back.mdx`: step 1 is now `set PCT (termux-battery-status | jq -r .percentage)` plus `echo $PCT`, with the bash form named and the empty-variable symptom (`Battery: %`) explained. `automation/shell-scripts.mdx`: the `today=$(date +%Y-%m-%d)` block is introduced as "inside a script … not for the fish prompt", with the fish form beside it. `reference/cheatsheet.md` carries both forms. Per the series facts, nothing says `$(…)` itself fails in fish — only the bare assignment does.

### F2 — Major — `EDITOR` advice does not persist for a fish user

- `automation/scheduling.mdx:81-84`:
  > `export EDITOR=nano`
  > "Put that line in `~/.bashrc` so you only do it once."
- **Why it is a gap:** fish never reads `~/.bashrc` (course 1 says so at `C1:start/friendly-shell.mdx:137`), so the setting is gone in the next session and `crontab -e` no longer opens nano. The previous lesson solved the same problem with a bash/fish fork (`automation/shell-scripts.mdx:262-270`). Confidence: High. (The `export` line itself works in current fish for the session; the persistence step is what fails.)
- **Fix:** replace step 1's block with two labelled blocks, as lesson 4 does: `# fish` → `set -Ux EDITOR nano` ("universal: set once, survives restarts, no config file"); `# bash` → `echo 'export EDITOR=nano' >> ~/.bashrc`. Add "If `nano` is missing: `pkg install nano`", which also closes lesson-flow #5.

**Resolution (2026-12-05):** fixed. `automation/scheduling.mdx`, "Writing your first crontab" step 1: two labelled blocks — `set -Ux EDITOR nano` for fish, `echo 'export EDITOR=nano' >> ~/.bashrc` + `source ~/.bashrc` for bash — an explanation of the universal variable, an `echo $EDITOR` check, and "`pkg install nano` if `which nano` prints nothing". `reference/cheatsheet.md` has the fish line.

### F3 — Major — the Termux:Boot script cannot start cron

- `automation/scheduling.mdx:475-477`:
  > `#!/data/data/com.termux/files/usr/bin/sh`
  > `termux-wake-lock`
  > `sv up crond`
- **Why it is a gap:** the lesson says at `:38-40` that "`termux-services` starts its supervisor from your login profile". A boot script is not a login shell, so the supervisor is not running and `sv up crond` has nothing to talk to. The verification at `:486-487` ("open Termux and run `sv status crond`") cannot detect this, because opening Termux starts a login shell, which starts the supervisor and the enabled `crond`. Confidence: High. Checked against the upstream Termux:Boot README, whose services example sources `profile.d/start-services.sh`, and the termux-services source, where that file is what runs `service-daemon start`.
- **Fix:** replace line 477 with `. /data/data/com.termux/files/usr/etc/profile.d/start-services.sh` (POSIX dot, since the shebang is `sh`). Add: "That starts the service supervisor, which starts everything you `sv-enable`d, `crond` included." Change step 6 to a check that does not depend on opening a shell first, for example a boot script line `date >> /data/data/com.termux/files/home/boot.log`, then `cat ~/boot.log` after reboot.

**Resolution (2026-12-05):** fixed. `automation/scheduling.mdx`, "Surviving a reboot": the boot script is now `termux-wake-lock`, then `. /data/data/com.termux/files/usr/etc/profile.d/start-services.sh` (POSIX dot, full path), then `date >> /data/data/com.termux/files/home/boot.log`; the step says how to write the file (`cat >`, paste, Ctrl-D) and explains that the dot line starts the supervisor, which starts everything `sv-enable`d. Step 6 now tells the learner to wait a minute *before* opening Termux, then `cat ~/boot.log` and `sv status crond`: success is a timestamp from just after boot and a `run:` uptime that reaches back to boot, neither of which opening a login shell can produce. A missing `boot.log` is given its three causes. The recap, `reference/cheatsheet.md` and `reference/troubleshooting.md` carry the same script line.

### F4 — Major — tunnel lesson switches from `~/site` to an empty `~/www` with no step to fill it

- `serving/tunnels.mdx:100-104`:
  > `mkdir -p ~/www`
  > `cd ~/www`
  > "Put your page in there, then look at what is actually in the directory"
- **Why it is a gap:** the learner's page is `~/site/index.html` (`serving/local-server.mdx:34-44`). No command is given, so a literal learner serves an empty directory listing through the tunnel. `tunnels.mdx:180` then says "Success looks like: the same page you saw over Wi-Fi last lesson". The server is also started without `--directory` (`:115`), so it relies on that `cd`.
- **Fix:** either reuse the directory (`cd ~/site`, `ls -a`, `python -m http.server 8080 --bind 127.0.0.1 --directory ~/site`), or keep `~/www` and replace "Put your page in there" with the command `cp ~/site/index.html ~/www/`. Add `--directory` to line 115 either way; that also closes H9.

**Resolution (2026-12-05):** fixed. `serving/tunnels.mdx`: `~/www` is kept (the lesson's point is a folder made on purpose) and "Put your page in there" is now the command `cp ~/site/index.html ~/www/` followed by `ls -a` and what it should show; a paragraph tells the learner to stop last lesson's server first (Ctrl-C or `pkill -f http.server`) and why; the server command is `python -m http.server 8080 --bind 127.0.0.1 --directory ~/www`, with `--directory` explained. Recap, cheatsheet and troubleshooting updated to match. Closes H9.

### F5 — Major (optional section) — the browser VM exercise needs Ctrl-D and offers no way to type it on a phone

- `automation/shell-scripts.mdx:212-215`:
  > `cat > greet.sh`
  > "Then type these three lines, and finish with Ctrl-D:"
- **Why it is a gap:** `src/components/terminal/LiveSandbox.tsx` renders only the xterm screen and a "Leave terminal" button (`:288-315`). It has no touch key row and no CTRL key, unlike `TermuxTerminal.tsx:113-119`. "Volume Down + D" is a Termux-app feature and does nothing in a browser. A phone learner is left inside `cat` with no Ctrl-D and no Ctrl-C. Confidence: High that the component has no key row; Medium that the learner's soft keyboard has no Ctrl.
- **Fix:** in the VM block, replace `cat >` with the two `echo` lines the phone exercise already uses (`echo '#!/bin/sh' > greet.sh`, `echo 'echo "Hello, ${1:-world}."' >> greet.sh`). Alternatively add the CTRL key row to LiveSandbox. Change "three lines" to "two lines" (`:215`, and `:57`).

**Resolution (2026-12-05):** fixed in the lesson text; `LiveSandbox.tsx` was not touched. `automation/shell-scripts.mdx`: the VM block now writes the file with `echo '#!/bin/sh' > greet.sh` and `echo 'echo "Hello, ${1:-world}."' >> greet.sh`, then `cat greet.sh`, and says why (the VM's screen has no Ctrl key row). "three lines" is gone from the VM block and from step 2 of "Your first script" ("Write two lines into a file").

### F6 — Major — "verify, rather than hoping" checks only `cloudflared`

- `serving/tunnels.mdx:290-293`:
  > `pgrep -a cloudflared`
  > "No output means nothing is running."
- **Why it is a gap:** the lesson offers `lt --port 8080` as an equal path (`:201`). A global npm `lt` runs as `node`, so it never matches, and the Python server is never checked either. A localtunnel learner is told the door is shut while it is open.
- **Fix:** `pgrep -af 'cloudflared|bin/lt|http.server'`, with "No output means the tunnel and the server are both gone", then `pkill -f 'cloudflared|bin/lt|http.server'`.

**Resolution (2026-12-05):** fixed. `serving/tunnels.mdx`, "Closing the door" step 3: `pgrep -af 'cloudflared|bin/lt|http.server'`, an explanation of `-f`, "No output means the tunnel and the server are both gone", then `pkill -f 'cloudflared|bin/lt|http.server'` and a re-check. The recap bullet, the cheatsheet's Serving table and troubleshooting's "Something is still exposed" section use the same line.

### F7 — Major — reference pages contradict the lessons they summarise

1. `reference/troubleshooting.md:36`: "The first `termux-battery-status` should raise an Android permission dialog." `reference/cheatsheet.md:31`: "The smoke test — first call triggers a permission prompt." Both contradict `bridge/api-setup.mdx:112-115` ("needs **no Android permission at all**"), which is correct. A stuck learner will wait for a dialog that never comes. Confidence: High. Fix: troubleshooting → "Battery status needs no permission. The first run of a command that does (location, camera, microphone) raises a dialog." Cheatsheet → "The smoke test — needs no permission, so a failure is the bridge."
2. `reference/troubleshooting.md:32`: "The app is installed but was never opened. Open it once from the launcher." Contradicts `bridge/api-setup.mdx:97-100` ("Don't go looking for its icon … that is not a failed install"). Fix: delete cause 3 or align both.
3. `reference/cheatsheet.md:79` and `reference/troubleshooting.md:62` give `#!/data/data/com.termux/files/usr/bin/bash`; every lesson script uses `…/bin/sh` (`automation/shell-scripts.mdx:112, 488`). Fix: use `sh`.
4. `reference/cheatsheet.md:49` `termux-microphone-record -f out.wav -l 10`; the lesson uses `.m4a` and says why (`bridge/reading-the-device.mdx:444-449`). Fix: `out.m4a`.
5. `reference/cheatsheet.md:107-110` says "use absolute paths" and then writes `$HOME/bin/battery-check`; the lesson says to "Spell it out in full" (`automation/scheduling.mdx:181-184`). Fix: use `/data/data/com.termux/files/home/…`.
6. `reference/cheatsheet.md:113-116` says the job scheduler "survives reboots" but omits `--persisted true` (default false, `automation/scheduling.mdx:394`). Fix: add the flag.
7. `reference/cheatsheet.md:137`: Ctrl-C "Closes the tunnel **and** the server". It takes one Ctrl-C per session (`serving/tunnels.mdx:278-284`). Fix: "once in each session".
8. `where-next.mdx:186-187` promises the cheatsheet has "every `termux-*` command, cron field, scheduler flag and tunnel invocation". Missing: `--job-id`, `--network`, `--charging`, `--persisted`, `--cancel`; `lt --port 8080`; notification buttons and `--on-delete`; `termux-dialog` widgets; `termux-microphone-record -i/-q`; Termux:Boot. Fix: add them or soften to "the core commands".

Promises that are delivered: `serving/tunnels.mdx:325` ("the Troubleshooting page has the rest") is met by `reference/troubleshooting.md:117-143`, and all six failures listed at `where-next.mdx:188-193` have sections.

**Resolution (2026-12-05):** fixed, all eight items. (1) `reference/troubleshooting.md` now says battery status needs no permission and never raises a dialog, and that the first run of a command that does need one raises it; `reference/cheatsheet.md` says "it needs no permission, so a failure is the bridge". (2) Troubleshooting cause 3 no longer contradicts the lesson: it says to check **Settings → Apps → Termux:API**, to open the app once *if* the build has an icon, and that no icon is not a failed install — worded to be true either way; see "Needs a real device". (3) Both pages use the `…/bin/sh` shebang. (4) `out.m4a`. (5) Cron lines on both pages use `/data/data/com.termux/files/home/…` and a `PATH=` line. (6) The cheatsheet's job-scheduler example carries `--persisted true` and says the default is `false`. (7) Ctrl-C: "press it once in the tunnel's session and once in the server's". (8) The cheatsheet gained `--job-id`, `--period-ms`, `--network`, `--charging`, `--persisted`, `--cancel --job-id`; `lt --port 8080`; notification buttons and `--on-delete`; the four `termux-dialog` widgets and `-l`; `termux-microphone-record -i` / `-q`; the Termux:Boot script — and `where-next.mdx` now says "the `termux-*` commands, cron fields, scheduler flags and tunnel invocations" rather than "every". Also aligned while there: troubleshooting's "dismissed it once" is now "deny it twice" (as `bridge/api-setup.mdx` says), and `where-next.mdx` matches.

### F8 — Major (low end) — commands are given while the server still owns the only prompt

- `serving/local-server.mdx:109`: "Leave the server running for now — you'll need it in a minute." Then `:159` (`termux-wifi-connectioninfo`), `:253` (`python -m http.server 80`) and `:293` (`http-server ~/site -p 8080`) are all given before "Open a second session" first appears at `:329`.
- **Why it is a gap:** typed into the server's session, these do nothing. `http-server … -p 8080` also collides with the Python server still on 8080; the lesson never says to stop it first.
- **Fix:** after `:109` add "Open a second session for the next commands (swipe in from the left edge, **New session**)". Before `:293` add "Stop the Python server first (Ctrl-C in its session), or use `-p 8081`".

**Resolution (2026-12-05):** fixed. `serving/local-server.mdx`: directly after the "Leave the server running" tip, a paragraph has the learner open a second session (with a link to course one's sessions lesson) and type everything from there on in it; the port-80 test says "in your second session"; the Node section says to stop the Python server first because two servers cannot share 8080; the background-job paragraph says to stop any running server first; "Keeping it alive" refers back to the session already opened.

### F9 — Minor — fish learner sees different output than the lesson shows in lesson 4

- `automation/shell-scripts.mdx:76`: `sh: ./greet.sh: Permission denied`. In fish this reads "Unknown command. './greet.sh' exists but is not an executable file". Fix: show both, or say "your shell's wording differs; the cause is the same".
- `automation/shell-scripts.mdx:358-359`: `echo $?` errors in fish. The correction is 40 lines later at `:399-404` and conditional ("If you switched to fish"). Fix: put `echo $status   # fish` beside it.
- `automation/shell-scripts.mdx:176-186`: the `!` caution and its `bash: … event not found` output do not occur in fish. Fix: label it "bash only".

**Resolution (2026-12-05):** fixed. `automation/shell-scripts.mdx`: the Permission-denied output is labelled as bash's wording and the fish wording is described (paraphrased, not quoted — see "Needs a real device"); the exit-code example shows `echo $status` in a `fish` block and `echo $?` in a `bash` block, and the note is retitled "`$?` in scripts, `$status` at the fish prompt"; the `!` caution is titled "bash only" and says fish has no history lookup on `!`. Also in the same spirit: the PATH step lists fish first and step 3 (`source ~/.bashrc`) is marked bash-only. `reference/troubleshooting.md` mentions fish's different wording.

### F10 — Minor — the job-scheduler example can never visibly do anything

- `automation/scheduling.mdx:356-362` schedules `battery-check` with `--charging true`. The script only notifies when `"$state" = "DISCHARGING"` (`automation/shell-scripts.mdx:507`), and its stdout goes nowhere (`scheduling.mdx:413-419`). There is no "success looks like" for the job.
- **Fix:** drop `--charging true` from the worked example (keep it in the flag table), and tell the learner to test with a wrapper or a temporary limit of 100 so a notification proves the job fired.

**Resolution (2026-12-05):** fixed. `automation/scheduling.mdx`, job-scheduler steps: a new step 2 has the learner write a wrapper, `~/bin/battery-job`, that sets `PATH`, appends `date` and `battery-check`'s output to `~/job.log`, and is run once by hand; the scheduled script is that wrapper; `--charging true` is dropped from the worked example (kept in the flag table) with the reason given; a new step 5, "Watch it fire", gives a "Success looks like" (new timestamps about fifteen minutes apart in `~/job.log`) and what to check if none arrive. The cheatsheet example matches.

### F11 — Minor — `greet` example drifts

- `automation/shell-scripts.mdx:313-319` shows a new script body (`name="$1"`) and says "Run it as `greet Dennis`". The learner's file is still `~/bin/greet.sh` containing `echo "Hello from a script."`; the rename at `:291-296` was an optional tip and no step rewrites the file.
- **Fix:** add "Replace `~/bin/greet.sh` with these three lines (`cat > ~/bin/greet.sh`, paste, Ctrl-D), then `greet.sh Dennis`".
- Related: `:148` uses `cat > ~/bin/battery-check` in a numbered step 340 lines before the script text exists at `:488`. Use a neutral name such as `~/bin/my-script` there.

**Resolution (2026-12-05):** fixed. `automation/shell-scripts.mdx`: after the three-line `name="$1"` script, the page now tells the learner to overwrite their file (`cat > ~/bin/greet.sh`, type or paste, Ctrl-D; `~/bin/greet` if they renamed it), notes that the executable bit survives, and shows `greet.sh Dennis` → `Hello, Dennis.` The paste-trick steps use the neutral `cat > ~/bin/my-script` and say there is nothing to paste yet.

### F12 — Minor — course 1 is required but never linked from where it is cited

- `index.mdx:51-53`: "This course assumes you finished the beginner course…" with no link. The only in-content link is `where-next.mdx:161`, on the last page. The header series switcher (`src/components/overrides/SiteTitle.astro`) does provide a route on every page, so this is friction, not a dead end.
- **Fix:** in `index.mdx`, build the link the way `where-next.mdx:40-44` does and link "the beginner course". Do the same for the lesson-specific citations in section 6.

**Resolution (2026-12-05):** fixed. `index.mdx` builds `SERIES.beginner` from `import.meta.env.BASE_URL` exactly as `where-next.mdx` does and links "the beginner course"; it also says prompt commands are written for fish. Lesson-level citations are now links, built from a `C1` constant derived from `BASE_URL` in each lesson: `bridge/api-setup.mdx` (storage, extra-keys), `bridge/reading-the-device.mdx` (extra-keys, storage), `automation/shell-scripts.mdx` (files-and-folders twice, filesystem, extra-keys, friendly-shell), `automation/scheduling.mdx` (extra-keys), `serving/local-server.mdx` (storage, sessions-and-copy-paste). Nothing is hardcoded; the course's link checker defers all of them to the assembled-site check, and each target file exists in the beginner course.

### F13 — Minor — small contradictions and miscounts

- `serving/local-server.mdx:370-371` "you closed the session, the server is still running" vs `serving/tunnels.mdx:252` "Closing a session kills what is in it."
- `bridge/talking-back.mdx:114` vs `:142-144` (quoting rule cites an example that does the reverse). Fix: flip `:114` to `'termux-toast "Fine. Ten minutes."'`.
- `automation/shell-scripts.mdx:435-441`: delete the second `pkg install jq` step and "the missing half of that toolkit".
- `bridge/reading-the-device.mdx:438-460`: add "First run raises a Microphone permission dialog for Termux:API; run it again after allowing."
- `where-next.mdx:51` "Seven lessons"; `:76` `termux-boot` → "Termux:Boot"; `bridge/reading-the-device.mdx:464` "seven commands. Six" → "nine … Seven".
- `serving/local-server.mdx:70, 301`: say "`pkg install python` (skip if `python --version` answers)".

**Resolution (2026-12-05):** fixed, all six bullets. `serving/local-server.mdx` / `serving/tunnels.mdx`: the session statements agree (see M16 above). `bridge/talking-back.mdx`: the button example is flipped to single quotes outside. `automation/shell-scripts.mdx`: the second `pkg install jq` step is deleted and the steps renumbered. `bridge/reading-the-device.mdx`: Microphone permission paragraph added (and one sentence naming the Phone permission for the telephony commands, which the ledger noted was never named); "nine commands. Most of them". `where-next.mdx`: lesson count and **Termux:Boot**. `serving/local-server.mdx`: `python --version`, then `pkg install python` if it errors.

### Clean categories

- **Handoffs:** clean. Every closing "Next" names the sidebar successor; `index` states prerequisites; `where-next` links to course 3.
- **Stubs/TODOs:** none found in any content file.
- **Simulator:** clean. One terminal, one hinted command, and it works.
- **Factual errors about real Termux:** only F3 and F7.1. Package names, the two-installs/same-source rule, `~/.termux/boot/`, `cronie`, `sv-enable`, job-scheduler flags, the Python server, `cloudflared tunnel --url`, port 8022 and the under-1024 rule all check out. termux-services also works under a fish login shell (it ships `etc/fish/conf.d/start-services.fish`), so the cron setup steps are sound for fish.

**After this pass (2026-12-05):** still clean. The two factual errors about
real Termux (F3, F7.1) are fixed.

## 5. Commands the learner is told to type into each page's practice terminal

`<TermuxTerminal>` appears on one page only; no page uses `<PracticeSection>`.

| Page | Command | Result |
| :- | :- | :- |
| `index.mdx:55` (hint) | `pkg search termux` | **OK.** `shell.ts:1185-1189` filters `PKG_DB`; `'termux-api'` at `shell.ts:371` matches and prints `termux-api - CLI access to Android device features`. No prior `pkg update` needed |
| `bridge/api-setup` | none (no terminal; stated at `:241-248`) | n/a |
| `bridge/reading-the-device` | none (stated at `:30-34`) | n/a |
| `bridge/talking-back` | none | n/a |
| `automation/shell-scripts` | none in the simulator (stated at `:233-238`) | n/a |
| `automation/scheduling` | none | n/a |
| `serving/local-server` | none (stated at `:112-119`) | n/a |
| `serving/tunnels` | none | n/a |
| `where-next` | none (stated at `:141-147`) | n/a |

No lesson prose implies the simulator can do something it cannot.

`automation/shell-scripts.mdx` also embeds `<LiveSandbox>` at `:231`, a real Debian VM (bash), not `shell.ts`:

| Line | Command | Result |
| :- | :- | :- |
| `:211` | `mkdir -p ~/bin && cd ~/bin` | OK |
| `:212-215` | `cat > greet.sh`, type two lines, Ctrl-D | **FAILS on a phone soft keyboard**: no CTRL key in `LiveSandbox.tsx:288-315` (F5). OK with a hardware keyboard |
| `:225` | `./greet.sh` (expects Permission denied) | OK |
| `:226` | `chmod +x greet.sh` | OK |
| `:227-228` | `./greet.sh`, `./greet.sh Dennis` | OK |

**Resolution (2026-12-05):** the one simulator command was already correct and is unchanged. The one failing row in the LiveSandbox table (`cat > greet.sh` … Ctrl-D) is replaced by two `echo` lines and `cat greet.sh` (F5); every command in that block now needs no control key.

## 6. Cross-course links and references

### Actual links

| Source | Target | Result |
| :- | :- | :- |
| `where-next.mdx:161` (`SERIES.beginner`, built `:40-44`) | `/termux-tutorial/beginner/` | **Resolves** (`termux-tutorial-for-beginners/src/content/docs/index.mdx`; slot `beginner` in `scripts/projects.mjs:56`) |
| `where-next.mdx:177` (`SERIES.advanced`) | `/termux-tutorial/advanced/` | **Resolves** (`termux-tutorial-advanced/src/content/docs/index.mdx`; slot `advanced`) |
| `src/components/overrides/SiteTitle.astro` (header, every page) | `/termux-tutorial/`, `/beginner/`, `/intermediate/`, `/advanced/` | **Resolve** |

There are no absolute `/termux-tutorial/<course>/…` paths or lesson-level cross-course links anywhere in the content.

### Prose references to course 1 (no link; each claim checked against course 1)

| Source | Claim | Course 1 teaches it? |
| :- | :- | :- |
| `index.mdx:45, 51-53, 104` | `pkg`, `~/storage`, fish, sessions, extra-keys; "two terminals" | Yes |
| `bridge/api-setup.mdx:53` | Storage lesson warned uninstall wipes home and packages | Yes, `C1:foundations/storage.mdx:111-119` |
| `bridge/api-setup.mdx:150-152` | Volume Down + C | Yes, `C1:start/sessions-and-copy-paste.mdx:~135` |
| `bridge/reading-the-device.mdx:49` | Extra-keys row built in the beginner course | Yes, `C1:foundations/extra-keys.mdx` |
| `bridge/reading-the-device.mdx:495` | `~` wiped on uninstall | Yes |
| `automation/shell-scripts.mdx:65-66` | `>` / `>>` "from Files & Folders" | Yes, `C1:foundations/files-and-folders.mdx:84-95` |
| `automation/shell-scripts.mdx:109` | `$PREFIX` "you already know" | Yes, `C1:foundations/filesystem.mdx:~37-51` |
| `automation/shell-scripts.mdx:134-136` | "the paste trick" (`cat >` + Ctrl-D) | Yes, `C1:foundations/files-and-folders.mdx:~97-130` |
| `automation/shell-scripts.mdx:161-162` | Vol Up + L/H/U "from the extra-keys lesson" | Yes, `C1:foundations/extra-keys.mdx:~34-36` |
| `automation/shell-scripts.mdx:260, 400` | "the shell you settled on" / "if you switched to fish" | Yes, `C1:start/friendly-shell.mdx` |
| `automation/scheduling.mdx:99-101` | nano save keys; "if you never built that extra-keys row" | Yes, `C1:foundations/extra-keys.mdx:~75-100` |
| `automation/scheduling.mdx:365-366` | Trailing space after `\` breaks it, "as with the extra-keys row" | Yes, extra-keys caution |
| `serving/local-server.mdx:38-39` | Code in `~`, not `~/storage/shared` | Yes, `C1:foundations/storage.mdx:127-142` |
| `serving/local-server.mdx:329-330` | "New session — the gesture from course one" | Yes, `C1:start/sessions-and-copy-paste.mdx:38-41` |

Every "as you learned in course one" claim is true; none is linked (F12).

**Resolution (2026-12-05):** every row now carries a link (F12) except `automation/scheduling.mdx:365-366`, where the same beginner lesson is already linked a few steps earlier on the page. In the rows that cite more than one place, `index.mdx:104` and `automation/shell-scripts.mdx:400` are not separately linked: the first page links the course in its second paragraph, and the second no longer says "if you switched". The claims were re-checked against the beginner course's files on 2026-12-05 and still hold.

## Notes on verification

- fish and Termux are not installed in this environment, so shell behaviour is from knowledge of fish, not from running it.
- F3 was checked against the termux-boot README and termux-services sources on GitHub. `wiki.termux.com` was not reachable from this session.
- `_site/` and `dist/` were only read (to confirm built hrefs), never written.

## Review additions (2026-12-05)

Made when the fixes above were reviewed, the same day:

- **The default extra-keys bar.** Course one now teaches that a fresh Termux
  already shows `CTRL` on its default bar. Four places here still implied a
  learner has no Ctrl key unless they built a custom row:
  `automation/scheduling.mdx` (saving in nano), `serving/local-server.mdx`
  (the Ctrl-C tip), `bridge/api-setup.mdx` (stopping a hung command) and
  `bridge/reading-the-device.mdx` (`|` is one tap away only if the learner
  added it). Each now offers `CTRL` on the bar or the Volume Down combination.
- **`automation/shell-scripts.mdx`, the `!` caution.** Its example wrote to
  `greet.sh`. In fish the line succeeds, so a curious learner would have
  replaced their working script with a lone shebang. It now writes to
  `scratch.sh`.
- **`src/components/terminal/shell.ts`.** The simulator ignores a trailing
  `# comment`, as bash and fish do, and its `ssh` decline no longer says this
  course has an ssh lesson. The change was made for course one's lessons; the
  two courses carry the same simulator, and here it runs only on the Welcome
  page.

## Earlier audits

What this pass closed in the two 2026-08-09 reports, for updating the status in
`global-docs/README.md`. Neither report was edited.

**`2026-08-09-lesson-flow.md` (17 findings):**

- Already closed before this audit: #1, #3, and the "stubs" half of #9.
- Closed by this pass: #2, #4, #5, #6, #7, #9 (accuracy), #10, #11, #14, #15,
  #16, #17.
- Left open, by decision: #8 (volume-key tables repeated — not a path gap),
  #12 (`shell-scripts.mdx` is long — out of scope, and a split would change
  slugs), #13 (the VM repeats the phone exercise — design; its real defect is
  closed by F5).

**`2026-08-09-comprehensive.md` (Critical/High content findings, and the two
Medium items re-checked):**

- Already closed before this audit: C1, C3, H1, H10, and the "stubs" half of H8.
- Closed by this pass: H4, H5, H6, H7, H8 (accuracy), H9, H11, M14, M16.
- Not examined by this audit: every other finding of the comprehensive report
  (code, visual, accessibility, performance and the remaining Medium/Low
  content items). Their status is unchanged by this pass.

`2026-08-09-visual.md` was outside the scope of this audit.

## Needs a real device

Nothing below was run on a phone. Each statement is worded on the page so that
it is true whichever way the device behaves, unless marked otherwise.

1. **fish's wording for two errors** — a non-executable script (`automation/shell-scripts.mdx`, `reference/troubleshooting.md`) and a bare `name=value` line (`bridge/reading-the-device.mdx`). Both are paraphrased, not quoted.
2. **The Termux:Boot script** (`automation/scheduling.mdx`). Sourcing `profile.d/start-services.sh` is the upstream README's own example, but the result — `~/boot.log` stamped just after boot and `sv status crond` showing an uptime that reaches back to boot, before Termux is opened — has not been observed. Whether the script waits for the first unlock is device behaviour; the step says "unlock it and wait a full minute".
3. **`termux-job-scheduler`** (`automation/scheduling.mdx`). How long the first run of a periodic job takes (the page says to come back in half an hour and to investigate after an hour), and whether a job's environment already has `PATH` set (the wrapper sets it itself, so it does not matter).
4. **Wake lock and Doze** (`automation/scheduling.mdx`). That a wake lock holds through Doze only with the battery-optimisation exemption is Android's documented behaviour; that Termux offers the exemption the first time `termux-wake-lock` runs is worded "may", and "Unrestricted" is flagged as varying by manufacturer.
5. **Whether Termux:API has a launcher icon and must be opened once** (`reference/troubleshooting.md` cause 3, against `bridge/api-setup.mdx`). Builds differ; the page covers both.
6. **Permission dialogs** (`bridge/reading-the-device.mdx`). That `termux-telephony-deviceinfo` raises a **Phone** dialog ("may ask") and that the microphone run which raises the dialog records nothing ("may not have recorded anything").
7. **`pgrep -af 'cloudflared|bin/lt|http.server'`** (`serving/tunnels.mdx`). That a global npm `lt` shows up with `bin/lt` in its command line is how npm installs a bin, not something observed in Termux.
8. **A backgrounded server surviving a closed session** (`serving/local-server.mdx`). Worded "not guaranteed to go with it"; bash and fish treat background jobs differently on exit.
9. **`set -Ux EDITOR nano` reaching `crontab -e`** (`automation/scheduling.mdx`). Expected, since `-x` exports it to every child process; the step includes an `echo $EDITOR` check.
10. **Not changed, but worth a look on a device:** `bridge/api-setup.mdx` quotes `termux-battery-status: command not found` for a missing package. That is bash's wording; fish, and Termux's own command-not-found helper, phrase it differently. The diagnosis in the table is right either way.
