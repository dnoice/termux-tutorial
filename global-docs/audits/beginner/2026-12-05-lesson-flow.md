<!--
✒ Metadata
    - Title: Termux for Beginners Learner-Path Audit (Termux Tutorial Edition - v1.0)
    - File Name: 2026-12-05-lesson-flow.md
    - Relative Path: global-docs/audits/beginner/2026-12-05-lesson-flow.md
    - Artifact Type: docs
    - Version: 1.0.0
    - Date: 12/05/2026
    - Update: Saturday, December 05, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
      commit trailer)
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Description:
    The learner-path audit of the beginner course run on 2026-12-05, with each
    finding closed in place. Dennis asked for it so that a learner can work from
    lesson one to the end without gaps. Read it to see what was wrong, what was
    changed and in which file, and what still needs checking on a phone.

✒ Key Features:
    - The auditor's verdict and the learner-state ledger, lesson by lesson
    - All 17 findings as reported, each followed by a dated Resolution line
      naming the files changed
    - The per-lesson practice-terminal command check, plus the re-run after the
      fixes
    - The cross-course link table
    - A closing list of statements that could not be verified without a device

✒ Other Important Information:
    - Dependencies: the lesson files under
      termux-tutorial-for-beginners/src/content/docs/ and the simulator at
      termux-tutorial-for-beginners/src/components/terminal/shell.ts, which the
      findings and resolutions cite
    - Compatible platforms: plain Markdown; read on GitHub or in any editor
    - Limitations: no finding was checked on a real Android device; line
      numbers are those of the files before the fixes
---------
-->

# Audit — learner path, start to finish

**Repository:** `termux-tutorial-for-beginners` (course 1 of 3, "Termux for Beginners")
**Date run:** 2026-12-05
**Scope:** whether a learner can start at lesson one and work through every
lesson without gaps — every step they are told to type works, every file a step
needs exists, and every "it worked" check matches what they see. Covers all 15
content files, the practice terminal the lessons mount, and the links into the
other two courses.

**Method:** read-only — nothing in the repo was edited, built or installed
during the audit. All 15 content files were read in sidebar order, plus
`shell.ts` and `TermuxTerminal.tsx`. Every practice command was replayed against
`shell.ts` with a throwaway Node script kept outside the repo. Statements about
real-device behaviour come from the auditor's knowledge of Termux and fish, not
from a device; each carries a confidence level.

**Status:** all 17 findings closed in the lesson content on 2026-12-05 — 8
Major, 9 Minor, no blockers. Three things were added on review the same day:
the simulator (`shell.ts`) now ignores a trailing `# comment` as a real shell
does (finding 10's root cause), its `ssh` decline no longer says course two
has an ssh lesson, and the extra-keys lesson's frontmatter description was
reworded (finding 14). `TermuxTerminal.tsx` was not changed. After the fixes `npm run build` (curriculum guard, Astro
build, link check) and `npm run check` both exit 0, and every hinted and
in-lesson practice command was replayed against `shell.ts` with no failures.
Statements that still need a phone are listed under
[Needs a real device](#needs-a-real-device).

Line numbers in the findings are those of the files **before** the fixes; the
docstring headers added in this pass moved every line down.

---

## 1. Verdict

**Yes, with caveats.** There is no blocker: the sidebar chain is intact, every "Next" names the lesson that follows, every internal link and anchor resolves, there are no stubs or TODOs, and `where-next` gives a working link into course 2. A learner following literally will still hit one certain on-device error (`mkdir ~/projects` a second time), and three success checks that probably do not match a real phone (the fish prompt glyph, "your line, and nothing else", `clear` keeping scrollback). Three practice-terminal hints fail in the simulator as written, and the three closing projects need skills the course never teaches. All are small text or prop fixes.

## 2. Learner-state ledger (real device, following literally)

| # | Lesson | Requires on entry | Leaves behind |
|---|---|---|---|
| 0 | index | Nothing | Aware of practice terminal; nothing on device |
| 1 | start/why-termux | Nothing | Knows F-Droid vs GitHub and the same-signature rule |
| 2 | start/installing | Android 7+, Wi-Fi | F-Droid and Termux installed; `pkg update && pkg upgrade` run; shell is bash (`~ $`); knows `&&`, the y/Enter prompts |
| 3 | start/first-session | Nothing (page terminal only) | Knows `whoami`, `pwd`, `ls`, `ls -a`, `pkg update`, `pkg install`, `history`, volume keys. git installed only in the simulator |
| 4 | start/friendly-shell | Termux, updated package lists | `fish` installed; login shell is fish; knows `chsh`, notification Exit, `bash`/`exit` |
| 5 | start/sessions-and-copy-paste | Termux | Knows sessions drawer, long-press copy/paste, scrollback, Ctrl-C/Ctrl-D, volume-key table |
| 6 | foundations/filesystem | Nothing new | Knows `~`, `$PREFIX`, `$HOME`, `cd`, `cd ..`, `echo`, paths, dotfiles |
| 7 | foundations/files-and-folders | fish, paste gesture, Ctrl-D | `~/projects` (**empty**), `~/shopping.txt`, `~/projects.tar.gz` (contains only `projects/`); knows `mkdir [-p]`, `touch`, `cat`, `>`, `>>`, `cp [-r]`, `mv`, `rm [-r]`, `tar czf/tzf/xzf` |
| 8 | foundations/storage | The six commands plus `tar`; expects `~/projects` **not** to exist (conflict, finding 1) | `~/storage` symlinks; `~/storage/shared/termux-backups/projects-backup.tar.gz` (of an empty folder) and `packages.txt` |
| 9 | foundations/packages | `pkg` basics | Knows `search`, `list-installed`, `uninstall`; optionally git, python, nodejs, vim, openssh |
| 10 | foundations/extra-keys | `mkdir -p`, `cat`, Ctrl via volume keys | `nano` installed; `~/.termux/termux.properties` with one `extra-keys` line; settings reloaded |
| 11 | where-next | Everything above | Links to course 2 and 3, cheatsheet, troubleshooting. Projects need untaught skills (finding 8) |

## 3. Findings, most severe first

No blockers.

### Major

**1. `storage.mdx:153` — `mkdir ~/projects` errors on the device (High confidence)**
- Quote (150–155): "1. Work in your home directory, where permissions behave:" followed by `mkdir ~/projects` / `cd ~/projects`.
- Conflict: `files-and-folders.mdx:47` already ran `mkdir ~/projects`, and nothing removes it (only `~/projects-copy` is deleted at :165). The device prints `mkdir: cannot create directory …: File exists`. The course itself teaches this at `files-and-folders.mdx:74-76`.
- Fix: change line 153 to `mkdir -p ~/projects` and add "You made this folder in the last lesson; `-p` means no complaint if it's already there." Make the same change in the hint at `storage.mdx:196`.

**Resolution (2026-12-05):** `foundations/storage.mdx` — backup step 1 is now `mkdir -p ~/projects`, with a sentence saying the folder already exists from the last lesson and that a plain `mkdir` would stop with *File exists*. The second practice terminal's hint uses `mkdir -p ~/projects` too.

**2. `friendly-shell.mdx:82-88` — the "it worked" check shows a prompt stock fish does not draw (Medium-High confidence; verify on a device)**
- Quote: "4. **Check it worked.** Your prompt should now end in `❯` instead of `$`:" / `~ ❯` / "Still showing `~ $`? A session was still running. Repeat step 3."
- Stock fish's default prompt is `u0_a123@localhost ~> `, ending in ASCII `>`. `❯` is only what the simulator draws (`TermuxTerminal.tsx:299`). The learner sees neither `~ ❯` nor `~ $`.
- Same claim at `friendly-shell.mdx:121`, `:162`, `troubleshooting.md:39`, and implied at `installing.mdx:94-96`.
- Fix for step 4: "fish greets you with `Welcome to fish, the friendly interactive shell`, and your prompt changes from `~ $` to something like `u0_a123@localhost ~>`. It now ends in `>`, not `$`. (The practice terminals on this site draw the fish prompt as `~ ❯`; stock fish on your phone uses a plain `>`.) Still ending in `$`? A session was still running. Repeat step 3." Mirror in the other four places.

**Resolution (2026-12-05):** `start/friendly-shell.mdx` — step 4 now shows `u0_a123@localhost ~>`, says the prompt ends in `>` rather than `$`, mentions the `Welcome to fish` greeting, and states once, in the step where the learner first compares the two, that `~ ❯` is how this site's practice terminals draw the prompt and a phone shows a plain `>`. The "About that prompt" table gained a phone column and a practice-terminal column; the practice intro and the recap say the same. Mirrored in `start/installing.mdx` (prompt note) and `reference/troubleshooting.md` ("My prompt still shows `$`"). The exact prompt and greeting are listed under *Needs a real device*.

**3. `extra-keys.mdx:108` — "your line, and nothing else" fails if Termux pre-creates the file (Medium confidence; verify on a device)**
- Quote (:108): "You should see your line, and nothing else. If it's blank, nano didn't save." Also :64-65 "on a fresh install it may not exist yet" and :91 "Type exactly this one line."
- As I recall, the `termux-tools` postinst copies a long, fully commented template to `~/.termux/termux.properties`, and `installing` step 4 (`pkg upgrade`) triggers it. If so, nano opens on a wall of comments and `cat` prints ~150 lines.
- Internal inconsistency either way: `first-session.mdx:41-42` says `ls -a` reveals `.termux`, and `shell.ts:256` seeds it.
- Fix for step 3: "The file may already contain a long list of lines starting with `#`. Those are comments; leave them. Add this one line on a new line of its own, anywhere." Fix for step 5: "You should see your `extra-keys = …` line (possibly among `#` comment lines). If your line isn't there, nano didn't save."

**Resolution (2026-12-05):** `foundations/extra-keys.mdx` — the lesson now says the folder and file may already exist, the file full of `#` comment lines, and that the steps work either way. Step 1 no longer claims `~/.termux` is usually missing. Step 3 is "add exactly this one line, at the very top" (where nano puts the cursor), leave comments alone, press Enter once. Step 5 says the line is the only line in a file that was empty, or the first line of a long printout in a file that had comments, and "if your line isn't there, nano didn't save". The "No nano?" note explains that overwriting the comments with `>` is harmless. Whether the file pre-exists is listed under *Needs a real device*.

**4. `where-next.mdx:128` — the hinted practice command fails three ways in a fresh terminal**
- Quote: `hint="Try: pkg list-installed → tar czf ~/storage/shared/termux-backups/projects-backup.tar.gz -C ~ projects"`; also :123-124 "Every command from the course still runs here".
- Each page's terminal starts from `createState()` (`TermuxTerminal.tsx:263`): no `~/storage`, no `termux-backups`, no `~/projects`.
- Replayed result: `tar: …: Cannot open: No such file or directory` (`shell.ts:1247-1256`). After `termux-setup-storage` the same error with a "Make the folder first" note; after `mkdir -p`, `tar: projects: Cannot stat` (`shell.ts:1263-1266`).
- Fix: `hint="Try: termux-setup-storage → mkdir ~/projects → mkdir -p ~/storage/shared/termux-backups → tar czf ~/storage/shared/termux-backups/projects-backup.tar.gz -C ~ projects"`, or pre-run the first three via the existing `boot={[…]}` prop.

**Resolution (2026-12-05):** `where-next.mdx` — the terminal now mounts with `boot={["termux-setup-storage", "mkdir -p ~/projects", "mkdir -p ~/storage/shared/termux-backups"]}`, and a paragraph above it says so. The hint is unchanged and both of its commands now succeed (replayed against `shell.ts`). "Every command from the course still runs here" became "Every command the practice terminals ran in the lessons still runs here".

**5. `extra-keys.mdx:140` — the hint fails at two of its four commands**
- Quote: `hint="Try: pkg install nano → mkdir -p ~/.termux → cat ~/.termux/termux.properties → termux-reload-settings"`; :134-135 "Every command in those steps runs in the practice terminal except `nano`".
- `pkg install nano` returns `E: Unable to locate package nano` because no `pkg update` ran on this page (`shell.ts:1140-1145`).
- `cat ~/.termux/termux.properties` returns `No such file or directory` (`shell.ts:808`); `freshFs()` seeds only the empty `.termux` directory (`shell.ts:256`), and the hint skips the only command that could create the file.
- Fix: `hint="Try: pkg update → pkg install nano → mkdir -p ~/.termux → echo \"extra-keys = [['ESC','CTRL','ALT','TAB','LEFT','DOWN','UP','RIGHT']]\" > ~/.termux/termux.properties → cat ~/.termux/termux.properties → termux-reload-settings"`. Move the "No nano?" note (:154-165) above the terminal. I confirmed this `echo` line parses and writes correctly in the simulator.

**Resolution (2026-12-05):** `foundations/extra-keys.mdx` — the terminal mounts with `boot={["pkg update"]}`, so `pkg install nano` succeeds. The `echo "extra-keys = …" > ~/.termux/termux.properties` line moved from the note below the terminal into the practice prose above it, and the hint now reads `pkg install nano → mkdir -p ~/.termux → the echo line above → cat ~/.termux/termux.properties → termux-reload-settings`, so the file exists before `cat` reads it. The prose says the terminal has already run `pkg update` and that its `termux.properties` does not exist until the learner writes it. All five commands replayed OK.

**6. `friendly-shell.mdx:104` — both hinted commands error (the simulator prints its own recovery hint)**
- Quote: `hint="Try: pkg install fish → chsh -s fish  (watch the prompt change)"`; :97 "Try the whole sequence right here first"; :154 "Everything else on this page runs here for real."
- `pkg install fish` returns `E: Unable to locate package fish` (`shell.ts:1140-1145`); then `chsh -s fish` returns `chsh: fish: shell not found` (`shell.ts:950-954`). The prompt never flips.
- Fix: add `boot={["pkg update"]}` to this terminal (it matches the device, where `installing` already updated), or start the hint with `pkg update →`.

**Resolution (2026-12-05):** `start/friendly-shell.mdx` — added `boot={["pkg update"]}` to the bash-start terminal and a sentence saying it has already run `pkg update`, as the phone did in the install lesson. `pkg install fish` and `chsh -s fish` now succeed and the prompt flips (replayed).

**7. `sessions-and-copy-paste.mdx:98-101` and `:178-179` — "`clear`, then scroll back up" does not work**
- Quotes: ":98 Worth knowing: `clear` (or Ctrl-L, **Volume Down + L**) only pushes the screen down out of sight. Scroll up and it is all still there." and ":178 …then `clear` and scroll back up to prove nothing was lost." Repeated at :196-197 and `cheatsheet.md:170`.
- Simulator (certain): `clear` calls xterm's `term.clear()` (`TermuxTerminal.tsx:397`; Ctrl-L at :625-627), which discards the scrollback. The learner scrolls up to nothing.
- Device (Medium confidence): ncurses `clear` also sends the scrollback-erase sequence, which Termux honours. Ctrl-L does preserve scrollback. So the advice risks losing the error message it promises to keep.
- Fix (:98-101): "**Ctrl-L** (**Volume Down + L**) only pushes the screen out of sight; scroll up and it is all still there. The `clear` command is harsher: in Termux it also empties the scrollback (`clear -x` keeps it). Reach for Ctrl-L when you might still need the error above." Fix (:178-179): "Run a few things, then `history` to see them listed." Drop the scroll-back proof, or stop the simulator calling `term.clear()` for Ctrl-L. Update :196-197 and `cheatsheet.md:170` to say Ctrl-L.

**Resolution (2026-12-05):** `start/sessions-and-copy-paste.mdx` — "Scrolling back" now teaches Ctrl-L (Volume Down + L) as the one that keeps the scrollback and says the `clear` command can empty it in Termux. The practice instruction is now "run a few things, then `history`"; the scroll-back proof is moved to the phone with Volume Down + L, and the page says this practice terminal keeps no scrollback past a clear. The hint dropped `→ clear`. Recap updated. `reference/cheatsheet.md` — the `clear`, **Ctrl-L** and **Swipe up** rows say the same. `clear -x` was not added (not verified). The simulator was not changed.

**8. `where-next.mdx:78-97` — "uses only what this course taught" is not true for any of the three projects**
- Quote (:78): "Each uses only what this course taught, plus one new package."
- Project 1 (:85) needs a script file, a shebang, `chmod +x`, `./backup.sh` and a date in a filename. None is taught; `cheatsheet.md:102` admits chmod is "*Not drilled in a lesson*". It also uses no new package.
- Project 3 (:97) says "`git init` … and commit". `git add`, `git commit -m` and the identity setup a first commit requires are never mentioned.
- Project 2 needs Python itself.
- Fix (:78): "Pick one. Each builds on what this course taught and stretches you one step past it. The stretch is spelled out." Then add the missing commands to cards 1 and 3. For card 1, alternatively link to course 2's scripting lesson (`termux-tutorial-intermediate/src/content/docs/automation/shell-scripts.mdx`, which covers shebang and `chmod +x`).

**Resolution (2026-12-05):** `where-next.mdx` — the claim is now "Each builds on what this course taught and stretches you one step past it, and each card says what the new part is." Each card gained a **New here** paragraph: card 1 gives the shebang (`#!/data/data/com.termux/files/usr/bin/sh`, the form course two uses), `chmod +x ~/backup.sh`, `./backup.sh` and `$(date +%Y-%m-%d)`, and points to course two's lesson *From Commands to Scripts* through the existing `SERIES.intermediate` link; card 2 says Python itself is the new part and gives `python yourfile.py`; card 3 gives `git config --global user.name/user.email`, `git init`, `git add .` and `git commit -m`.

### Minor

**9. `files-and-folders.mdx:144-166` then `:204-218` — the flow empties `~/projects` before archiving it.** `mv shopping.txt ~/` (:147) and `rm notes-backup.txt` (:164) leave the folder empty. Line 217 says the archive "stores `projects/notes.txt`", but `tar tzf` prints only `projects/` (confirmed in the simulator). The storage backup is then of an empty folder. Fix: after :147 add `mv ~/shopping.txt ~/projects/notes.txt   # and back again, renamed, in one move`.

**Resolution (2026-12-05):** `foundations/files-and-folders.mdx` — added a fourth line to the copy/move block, `mv ~/shopping.txt notes.txt   # move it back and rename it, in one go`, and a sentence saying it puts `notes.txt` back in `~/projects` for the archive. The `tar tzf` step now shows the expected listing (`projects/` and `projects/notes.txt`), which matches the simulator. The storage backup is no longer of an empty folder on the device.

**10. `files-and-folders.mdx:164-165` — `rm` lines with a trailing `# comment` error in the simulator.** Line 244 says "Everything above runs in the practice terminal". The tokenizer has no comment handling (`shell.ts:568-618`), and `rm` treats every word as a path (`shell.ts:979`, `:997`): `rm: cannot remove '#': No such file or directory` and so on. The target is still deleted. `cp` and `mv` only read their first two paths, so they are unaffected. Fix: move the comments onto their own lines, or stop tokenising at an unquoted `#`.

**Resolution (2026-12-05):** `foundations/files-and-folders.mdx` — the two `rm` lines no longer carry trailing comments; the explanation is a sentence under the block. The practice intro also tells the learner to leave off the `# …` notes when typing. The `cp`/`mv` lines keep their comments. Root cause, fixed on review the same day: `src/components/terminal/shell.ts` (and the identical copy in the intermediate course) now treats an unquoted `#` at the start of a word as the start of a comment, as bash and fish do, so a lesson line pasted whole no longer hands its note to the command as arguments. The practice intro now says the note need not be typed and is ignored if it is. Replayed: every `cp`/`mv`/`rm` line with its comment exits 0, and `#` inside quotes or mid-word is untouched.

**11. `friendly-shell.mdx:134-136` and `installing.mdx:98-99` — three of four "fails in fish" rows are false (High confidence).**
- Quotes: "`export FOO=bar` | Fails", "`FOO=x mycommand` | Fails", "`$(date)` | Fails".
- fish ships an `export` compatibility function, supports `VAR=value cmd` since 3.1 and `$(...)` since 3.4.
- Replace with rows that do fail: bare `FOO=bar` (use `set FOO bar`); `for f in *; do …; done` (fish uses `for f in *; …; end`); `[[ -f x ]]` (use `test -f x`); `$?` (use `$status`).
- Change `installing.mdx:99` to "…a tutorial that sets a variable with a bare `FOO=bar` will fail in fish…".

**Resolution (2026-12-05):** `start/friendly-shell.mdx` — the table now lists a bare `FOO=bar` (use `set FOO bar`), `for f in *; do …; done` (fish: `for f in *; …; end`), `[[ -f notes.txt ]]` (use `test -f notes.txt`), `$?` (fish: `$status`) and `~/.bashrc`, followed by a sentence that `export FOO=bar`, `FOO=x mycommand` and `$(date)` work in current fish. `start/installing.mdx` — the note now names "a bare `FOO=bar` on a line of its own".

**12. Simulator behaviour presented as real fish (High confidence on Tab, Medium on history).**
- `friendly-shell.mdx:42-43`, `sessions-and-copy-paste.mdx:137`, `first-session.mdx:70` and `cheatsheet.md:155` say Tab accepts the grey suggestion. In real fish, Tab completes; only →, Ctrl-F and End accept (`friendly-shell.mdx:33-38` has it right). Fix :42-43: "accept a suggestion with **Volume Up + D** (→) or **Volume Down + F** (Ctrl-F). **Volume Up + T** is Tab, which completes the word instead."
- `first-session.mdx:74-75` and `cheatsheet.md:150` say `history` is "numbered". In fish it is unnumbered, newest first, and opens in the `less` pager when long (quit with `q`, never taught). Add: "In fish the list is newest-first with no numbers; if it fills the screen, press `q` to leave it."

**Resolution (2026-12-05):** Tab: `start/friendly-shell.mdx` (phone note: accept with Volume Up + D or Volume Down + F; Volume Up + T is Tab, which completes; the practice terminals differ), `start/first-session.mdx` (tip and Handy keys table split → from Tab), `start/sessions-and-copy-paste.mdx` (volume table) and `reference/cheatsheet.md` (Shell keys rows split) all now say Tab completes and → / Ctrl-F accept, and that Tab also takes the suggestion only in this site's practice terminal. History: `start/first-session.mdx` says the list is numbered here and in bash, newest-first and unnumbered in fish, and to press `q` if a long list waits; `reference/cheatsheet.md` row updated. `index.mdx` was left alone: its sentence is about the practice terminal on that page, where Tab does accept.

**13. No restore procedure anywhere.** `storage.mdx:169-176` ("Save the list of packages to reinstall alongside it") and :214-215 teach the backup; `troubleshooting.md:110-133` offers "Fix (prevention)" only. Add after `storage.mdx:181`: "To restore after a reinstall: `termux-setup-storage`, then `tar xzf ~/storage/shared/termux-backups/projects-backup.tar.gz -C ~`, then open `packages.txt` and `pkg install` the names you still want."

**Resolution (2026-12-05):** `foundations/storage.mdx` — new "Getting it back" steps after the backup: `termux-setup-storage`, `cd ~` then `tar xzf ~/storage/shared/termux-backups/projects-backup.tar.gz`, `cat …/packages.txt`, then `pkg update` and `pkg install` the names wanted, with a reminder to reinstall fish and repeat `chsh -s fish`. A recap bullet was added. `reference/troubleshooting.md` — "My scripts disappeared" gained a "Fix (if you made that backup)" block with the same commands. `reference/cheatsheet.md` — restore sequence added under the backup sequence. The sequence was replayed in the simulator.

**14. `extra-keys.mdx:23`, `:99-100`, `:118-119`, `:169-174` — the lesson forgets Termux's default row (High confidence on the default layout).** Stock Termux already shows `ESC / - HOME UP END PGUP` over `TAB CTRL ALT LEFT DOWN RIGHT PGDN`. So "No Ctrl key yet?" is wrong, "a row of grey keys appears" should read "the two default rows are replaced by your single row", and "The upgrade: two rows" is the default the learner started with. `first-session.mdx:22-24` and `sessions-and-copy-paste.mdx:128-131` also never mention the default row. Fix: say so in each place and offer a layout that differs from the default.

**Resolution (2026-12-05):** `foundations/extra-keys.mdx` — the intro shows the default two rows; the tip is titled "Your volume buttons are modifier keys too" and no longer says "before you have a Ctrl key"; step 4 offers the `CTRL` key on the row or Volume Down; success is "the two default rows are replaced by your single row"; "until this row exists" is gone; "The upgrade: two rows" now shows the default as a setting, then a layout that differs from it (adds `|` and `~`), and says how to get the stock rows back. Recap updated. `start/first-session.mdx`, `start/friendly-shell.mdx` and `start/sessions-and-copy-paste.mdx` now mention the default bar (the sessions lesson shows it), and `reference/cheatsheet.md` has a sentence above the phone-keys table. `where-next.mdx` says "Extra-keys rows laid out your way". The lesson's frontmatter `description`, which still read "Add an extra row of terminal keys…", was reworded on review to "Replace Termux's default extra-keys rows with your own layout…".

**15. `storage.mdx:51-53`, `:58-59` — re-run message and name count (Medium confidence).**
- Real `termux-setup-storage` never prints "already configured"; that string exists only in `shell.ts:899`. With `~/storage` present it asks "It appears that directory '~/storage' already exists… Do you want to continue? (y/n)"; after a Deny it prints nothing.
- Current app builds may also create `documents`, `podcasts`, `audiobooks`, `external-0`, `media-0`, so "six names" may undercount.
- Suggested wording: "at least these six names", and "Running it again either shows nothing (permission still denied) or asks whether to rebuild `~/storage` — answer `y`."

**Resolution (2026-12-05):** `foundations/storage.mdx` — success is now "a list that includes these six names", with "some Termux versions add a few more". The Deny caution no longer says the command reports "already configured": it says a re-run will not always bring the dialog back, to grant the permission in Settings, re-run, and answer `y` if asked whether to rebuild `~/storage`; a closing line says only the practice terminal prints "already configured". The first practice terminal's prose now says it has already run the command. `reference/troubleshooting.md` — the `~/storage` permission entry matches. `where-next.mdx` — "the six symlinks" became "the symlinks".

**16. `troubleshooting.md:207-210` — `termux-change-repo` steps look outdated (Medium confidence).** Quote: "2. Press **Space** to tick `Main repository`." I believe current versions first ask "mirror group" or "single mirror" and have no `Main repository` checklist. Fix: "2. Choose **Mirror group** (Space selects, Enter confirms). 3. Pick the group nearest you, Enter."

**Resolution (2026-12-05):** `reference/troubleshooting.md` — the steps are now: move with the arrows (extra-keys row or Volume Up + W / S); on the first screen choose **Mirror group** (Space to select if needed, then Enter); highlight the nearest group, Space to select it, and Enter. The `Main repository` checklist step is gone.

**17. Small inaccuracies, none blocks a step.**
- `packages.mdx:14-15` lists "`pkg install fish`, then `pkg install git`"; the lessons ran git first, and only in the simulator.
- `packages.mdx:31-32` and `where-next.mdx:69` say "tens of thousands of packages"; Termux's repos hold a few thousand (High confidence).
- `where-next.mdx:168-169` says the cheatsheet has "every command from this course"; `nano` and its Ctrl-O/Ctrl-X are missing.
- `where-next.mdx:110-112` gives install hints for `ssh` and `man` but not `htop` or `wget`, which are also not preinstalled.

**Resolution (2026-12-05):** `foundations/packages.mdx` — the opening now says `pkg install git` was run in the practice terminal; "tens of thousands of packages" became "thousands" there and in `where-next.mdx`. `reference/cheatsheet.md` — added a `nano` row with Ctrl-O / Enter / Ctrl-X, so `where-next.mdx`'s "every command from this course" holds (it now adds "`nano`'s save and exit keys included"). `where-next.mdx` — install hints added for `wget` and `htop`.

### Clean categories
- **Handoffs (category 4):** clean. All ten "Next" paragraphs match the sidebar; `where-next` carries `next: false` and a working course-2 link.
- **Stubs/TODO (category 5):** none; the only "placeholder" hits are YAML comments. Named promises are delivered (packages tour, keys table, troubleshooting's four topics). Exceptions: findings 13 and 17.
- **Bash-only syntax typed at a fish prompt (category 6):** none. Every command after `friendly-shell` is valid fish. Dialect issues are findings 11 and 12.
- **Name/path mismatches (category 2):** only findings 1 and 9.

## 4. Practice-terminal commands, per lesson

- **index** — `pkg update` OK · `termux-setup-storage` OK · `help` OK
- **first-session** — `whoami` OK · `pwd` OK · `pkg update` OK · `ls` OK (prints nothing; home has only `.termux`) · `ls -a` OK · `pkg install git` OK · `history` OK
- **friendly-shell** (starts in bash) — `pkg install fish` **FAILS** (`shell.ts:1140-1145`) · `chsh -s fish` **FAILS** (`shell.ts:950-954`) · both OK after `pkg update` · `ls`, `pwd` OK · `bash` OK (declines, as the lesson says) · `exit` OK · `chsh -s bash` OK
- **sessions-and-copy-paste** — `whoami`, `pwd`, `ls -a`, `history` OK · `clear` runs, but "scroll back up to prove nothing was lost" **FAILS** (`TermuxTerminal.tsx:397`)
- **filesystem** — `pwd`, `ls -a`, `echo $PREFIX`, `echo $HOME`, `cd ..`, `cd`, `ls` OK · `cd storage` (table example) errors with a setup-storage note, consistent with the tip at :82
- **files-and-folders** — all OK: `mkdir ~/projects`, `cd ~/projects`, `touch notes.txt`, `ls`, `ls -l`, `mkdir -p ~/a/b/c` (and `mkdir ~/a/b/c` errors as the tip says), both `echo` redirects, `cat notes.txt`, `cat > notes.txt` (truncates, as the note at :256 says), `echo hello > notes.txt`, `cp … # copy`, both `mv … # …` lines, `cp -r`, `cd ~`, `tar czf projects.tar.gz -C ~ projects`, `tar tzf` (prints only `projects/`, finding 9), `tar xzf`, `tar czf projects.tar.gz ~/projects` (warns as described), `echo $PREFIX` · `rm notes-backup.txt  # delete one file` and `rm -r ~/projects-copy  # …` **FAIL** with spurious errors when the comment is included (`shell.ts:979`, `:997`); OK without it
- **storage, terminal 1** (boot runs `termux-setup-storage`) — `termux-setup-storage` OK (prints "Shared storage already configured."; the prose at :70 asks the learner to run what boot already ran) · `ls ~/storage` OK (six names) · `cd ~/storage/downloads`, `pwd` OK
- **storage, terminal 2** — `termux-setup-storage`, `mkdir ~/projects`, `cd ~/projects`, `mkdir -p ~/storage/shared/termux-backups`, `tar czf …`, `tar tzf …`, `pkg list-installed > …/packages.txt` all OK · `tar` before setup-storage errors as the note at :200 intends
- **packages** — `pkg update`, `pkg search python`, `pkg install git`, `pkg list-installed`, `pkg uninstall git`, `pkg install git python nodejs vim openssh` OK. LiveSandbox commands run in the real VM; not checked.
- **extra-keys** — `pkg install nano` **FAILS** (`shell.ts:1140-1145`) · `mkdir -p ~/.termux` OK · `nano …` not found (install failed), or declines as documented once installed · `cat ~/.termux/termux.properties` **FAILS** (`shell.ts:808`, `:256`) · `termux-reload-settings` OK · the `echo "extra-keys = …" > …` line from the note is OK and makes `cat` succeed
- **where-next** — `pkg list-installed` OK · `tar czf ~/storage/shared/termux-backups/projects-backup.tar.gz -C ~ projects` **FAILS** (`shell.ts:1247-1256`, then `:1263-1266`). `grep`, `find` and the rest are declared not simulated at :103-104.

### Re-run after the fixes (2026-12-05)

Replayed against `shell.ts` with a throwaway Node script kept outside the repo,
using each terminal's `boot` commands first, then its hint and the lesson's own
commands in page order. Every command returned success except the two that
decline by design (`bash` on the fish lesson, `nano` on the keyboard lesson),
which the lessons describe.

| Lesson terminal | Boot | Result |
| :--- | :--- | :--- |
| index | — | OK |
| first-session | — | OK |
| friendly-shell (starts in bash) | `pkg update` | OK — `pkg install fish`, `chsh -s fish` succeed; prompt flips |
| sessions-and-copy-paste | — | OK — hint no longer includes `clear` |
| filesystem | — | OK |
| files-and-folders | — | OK — `tar tzf` prints `projects/` and `projects/notes.txt`; plain `rm` lines print nothing |
| storage, terminal 1 | `termux-setup-storage` | OK |
| storage, terminal 2 | — | OK — backup flow with `mkdir -p ~/projects`, then the restore steps |
| packages | — | OK |
| extra-keys | `pkg update` | OK — install, `mkdir -p`, the `echo` line, `cat`, reload |
| where-next | `termux-setup-storage`, `mkdir -p ~/projects`, `mkdir -p ~/storage/shared/termux-backups` | OK — `pkg list-installed`, `tar czf …` |

## 5. Cross-course links and references

| Source | Target | Status |
|---|---|---|
| `where-next.mdx:152` `<a href={SERIES.intermediate}>` | `/termux-tutorial/intermediate/` → `termux-tutorial-intermediate/src/content/docs/index.mdx` | Resolves |
| `where-next.mdx:160` `<a href={SERIES.advanced}>` | `/termux-tutorial/advanced/` → `termux-tutorial-advanced/src/content/docs/index.mdx` | Resolves |
| `where-next.mdx:39` `SERIES.hub` | `/termux-tutorial/` | Defined, never rendered |
| `src/components/overrides/SiteTitle.astro:39` | `/termux-tutorial/` → `hub/src/pages/index.astro` | Resolves |
| `SiteTitle.astro:62` (three course links) | `/termux-tutorial/{beginner,intermediate,advanced}/` | Resolve |
| `troubleshooting.md:187-189` (prose, routes via `/where-next/`) | Intermediate covers wakelocks and scheduling: `automation/scheduling.mdx:288` | Delivered |
| `where-next.mdx:152` description of course 2 | `bridge/*`, `automation/shell-scripts`, `automation/scheduling`, `serving/local-server`, `serving/tunnels` | Matches |
| `shell.ts:428` "Connecting to other machines is covered in the Intermediate course" | Intermediate has ssh only as a table row in its `where-next.mdx:128` | Partial |

Course 2's stated entry assumptions (its `index.mdx`: "`pkg`, `~/storage`, fish, sessions and the extra-keys row") are all delivered by this course. There are no hardcoded `/termux-tutorial/intermediate/...` deep links in this course's content.

All paths are under `termux-tutorial-for-beginners/`: lessons in `src/content/docs/`, the simulator at `src/components/terminal/shell.ts`, the terminal UI at `src/components/terminal/TermuxTerminal.tsx`.

## Needs a real device

None of this was run on a phone. The lessons are worded to hold either way
where the audit's confidence was Medium or lower; these are the statements a
device walk-through should confirm.

1. **fish prompt and greeting** (`start/friendly-shell.mdx` step 4,
   `reference/troubleshooting.md`): after `chsh -s fish` and a real restart the
   prompt reads like `u0_a123@localhost ~>` and fish prints a line starting
   `Welcome to fish`.
2. **Tab and → in fish** (`friendly-shell`, `first-session`,
   `sessions-and-copy-paste`, cheatsheet): Tab completes; → and Ctrl-F accept
   the grey suggestion; Volume Up + D and Volume Down + F send those.
3. **`history` in fish** (`first-session`, cheatsheet): newest first, no
   numbers; a long list opens in a pager that `q` leaves.
4. **Default extra-keys bar** (`sessions-and-copy-paste`, `extra-keys`): a fresh
   install shows `ESC / - HOME UP END PGUP` over `TAB CTRL ALT LEFT DOWN RIGHT
   PGDN`, and `CTRL` / `ALT` stay lit until the next key.
5. **`~/.termux/termux.properties` on a fresh install** (`extra-keys`): whether
   it already exists full of `#` comment lines; that nano opens with the cursor
   on line 1; that `cat` then shows the learner's line first.
6. **Reloading extra keys** (`extra-keys`): `termux-reload-settings` swaps the
   two default rows for the one-row layout within about a second; the two-row
   layout with `'|'` and `'~'` keys works; deleting or commenting the
   `extra-keys` line and reloading brings the stock rows back.
7. **`clear` versus Ctrl-L** (`sessions-and-copy-paste`, cheatsheet): Ctrl-L
   keeps the scrollback; the `clear` command empties it.
8. **`termux-setup-storage` run a second time** (`storage`, troubleshooting):
   it asks whether to rebuild `~/storage`; whether the Android dialog reappears
   after a Deny; which names beyond the six appear in `~/storage`.
9. **`termux-change-repo`** (troubleshooting): the first screen offers Mirror
   group or Single mirror; Space selects and Enter confirms.
10. **`mkdir ~/projects` a second time** (`storage`): prints *File exists*;
    `mkdir -p` prints nothing.
11. **Backup and restore** (`files-and-folders`, `storage`): `tar tzf` lists
    `projects/` then `projects/notes.txt`; after a reinstall, `tar xzf` run from
    `~` restores `~/projects`; lines in `packages.txt` start with the package
    name followed by `/`.
12. **Closing projects** (`where-next`): a script whose first line is
    `#!/data/data/com.termux/files/usr/bin/sh` runs with `./backup.sh` after
    `chmod +x`; `$(date +%Y-%m-%d)` gives the date; the `git config`, `git
    init`, `git add .`, `git commit -m` sequence makes a first commit; `wget`
    and `htop` are not preinstalled.
13. **Package count** (`packages`, `where-next`): "thousands of packages".
