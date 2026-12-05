<!--
✒ Metadata
    - Title: Termux Advanced Learner-Path Audit (Termux Tutorial Edition - v1.0)
    - File Name: 2026-12-05-lesson-flow.md
    - Relative Path: global-docs/audits/advanced/2026-12-05-lesson-flow.md
    - Artifact Type: docs
    - Version: 1.0.0
    - Date: 12/05/2026
    - Update: Saturday, December 05, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
      commit trailer)
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Description:
    The first recorded audit of course three, Termux Advanced. It follows one
    learner from the landing page to the last lesson and lists every place
    where a step fails, a file is missing, or a check does not match what the
    learner sees. Each finding carries the fix that closed it, made the same
    day.

✒ Key Features:
    - A verdict, and a ledger of what each lesson needs on entry and leaves
      behind on exit
    - Seven Major and eight Minor findings, each quoted from the page and
      closed in place with a dated Resolution line
    - Tables of cross-course links and of every claim about courses one and two
    - A closing list of statements that still need a real device to confirm

✒ Other Important Information:
    - Dependencies: the course source in termux-tutorial-advanced/ as it stood
      on 12/05/2026; line numbers in the findings are from before the fixes
    - Compatible platforms: any Markdown reader
    - Limitations: the audit was read-only and offline. No command in it was
      run on a phone, so real-device facts carry a stated confidence.
---------
-->

# Audit — learner path, start to finish

- **Repository:** `termux-tutorial-advanced` (course 3 of 3, "Termux: Advanced")
- **Date run:** 2026-12-05
- **Scope:** the learner's path only — can someone start at the landing page and
  work through all nine lessons, typing what the pages say, without hitting a step
  that fails, a file that is not there, or a check that does not match what they
  see. Visual design, code quality and performance are out of scope.
- **Method:** read-only. All 13 content files were read in full, in sidebar order.
  Claims about courses one and two were checked against those courses' sources.
  Outbound network was blocked, so real-world Termux facts rest on the auditor's
  own knowledge and carry a stated confidence. No command was run on a device.
- **Status:** all 15 findings (M1–M7, m1–m8) are **closed** as of 2026-12-05.
  `npm run build` and `npm run check` both exit 0 after the fixes. Seven
  statements could not be confirmed here and are listed under
  [Needs a real device](#needs-a-real-device).

Line numbers quoted in the findings are from the files **before** the fixes.
Every edited content file gained a header of about 50 lines, so the same text
now sits lower in the file.

---

## 1. Verdict

**Yes with caveats.** The sidebar order, `LESSONS`, every "Next" handoff and every internal and cross-course link are consistent. There are no stubs, and no wrong-course leftovers in learner-visible lesson text. But a learner doing exactly what the pages say hits six places where a step fails or silently does the wrong thing:

- Lesson 2 walks them through deleting the container, and nothing says "not yet".
- The GPU lesson sends them to a login that cannot see the X socket.
- The GPU lesson's advice on where to put `export`s does not work with the course's own `~/desktop.sh`.
- The "build inside the container" steps run `./configure` in a directory with no source.
- The container-desktop shutdown uses Ctrl-C on a backgrounded server.
- The building lesson never exits the container before Termux-side commands.

One further Major is a factual doubt at medium confidence: the Zink server command. None is a hard blocker (each is recoverable by a learner who has absorbed the earlier lessons), but none is recoverable from the page as written.

**After the fixes (2026-12-05):** all six places are closed on the page, and the
Zink command follows the position decided for the series. The container →
desktop → GPU → building chain was re-read in order after the edits; each
lesson's first step can now be carried out from the state the previous lesson
leaves, and where a lesson needs something running it says how to start it.

## 2. Learner-state ledger

This ledger describes the course **as audited**, before the fixes. Two rows
changed with them: `container/first-distro` no longer invites the learner to
remove the container, and `hardware/building` now leaves a second
`hello-2.12.2/` source tree and `/usr/local/bin/hello` inside the distro.

| Lesson | Required on entry | Left behind on exit |
| :-- | :-- | :-- |
| `index` | Courses 1–2: Termux from F-Droid/GitHub, fish login shell, sessions, storage, nano, `termux-api` + app, `jq`, `~/bin` scripts, cronie | Nothing. Prerequisites stated in prose; no link back. |
| `container/why-proot` | — | Skills only: `df -h ~`, `uname -m`, PRoot limits. |
| `container/first-distro` | ~4 GB free, Wi-Fi | **Termux:** `proot-distro`. **Distro:** `debian` at `$PREFIX/var/lib/proot-distro/installed-rootfs/debian`, upgraded, `htop` inside. Root only; no user account is ever created in this course. Wakelock taken and released. If the closing section is followed literally: none of this remains (finding 1). |
| `container/living-in-it` | Debian installed | **Termux:** `~/code/`, `~/code/from-inside`, fish function `debian` (`~/.config/fish/functions/debian.fish`) = `proot-distro login debian --bind $HOME/code:/root/code`; optional `~/marker`. **Distro:** `figlet`, `/root/code/debian-packages.txt` (really `~/code/debian-packages.txt`). Rule taught: "`debian` is the only way you log in". |
| `desktop/x11-server` | Android 8+, sideloading allowed | **Termux:** `x11-repo`, `termux-x11-nightly`, `xorg-xclock`, `xorg-xdpyinfo`; optional `~/x11.log`. **App:** Termux:X11 (APK from GitHub nightly). **Env:** `DISPLAY=:0`, session-only. Server stopped with `pkill termux-x11`. |
| `desktop/xfce` | Server proven | **Termux:** `xfce4`, `xfce4-terminal`, `thunar`, `mousepad`, possibly `dbus`; `~/.config/xfce4`; optional universal `DISPLAY` via `set -Ux`. Session logged out, server stopped (`pkill -f termux-x11`), wakelock released. |
| `desktop/across-the-boundary` | Both previous lessons working | **Distro:** `xfce4`, `xfce4-terminal`, `dbus-x11`, `x11-utils`, `x11-apps`; optional `export DISPLAY=:0` in `/root/.bashrc`. **Termux:** `~/desktop.sh`, `$TMPDIR/boundary-test`. Login form is now `proot-distro login debian --shared-tmp` (no `--bind`, not the alias). |
| `hardware/gpu` | X server running, a `--shared-tmp` login, `DISPLAY` inside | **Distro:** `mesa-utils`; `GALLIUM_DRIVER=virpipe` (session). **Termux:** `virglrenderer-android`, `vulkan-tools`; server in its own session; socket `$PREFIX/tmp/.virgl_test`. |
| `hardware/building` | — | **Termux:** optional `tur-repo`, `build-essential`, optional `autoconf automake libtool`, `curl`; `check.c`, `check`, `~/hello-2.12.2.tar.gz`, `~/hello-2.12.2/`, `$PREFIX/bin/hello`, `~/build.log`; optional `~/.local/bin` on PATH. **Distro:** `build-essential curl pkg-config`, but no source tree (finding 3). |
| `where-next` | — | Optional `proot-distro remove debian`. Working terminus: recap, ecosystem links, link to progress. |

## 3. Findings, most severe first

### Major

**M1. Lesson 2 has the learner delete the container and the manager, then lesson 3 assumes both exist.**
- `container/first-distro.mdx:389-427`. Quotes: "## Taking it all back off / The promise from the top of the lesson, and it's a single command: `proot-distro remove debian`" (389-395); "`pkg uninstall proot-distro` … And that removes the manager itself" (416-419); "Check your work the way you started: `df -h $PREFIX` — The `Avail` column should be back roughly where it was. That's the entire commitment you made, undone" (419-427).
- Why: it is written as steps to perform, with a verification step, and nowhere says not to run it now. The next lesson opens "Debian is installed and you can log into it" (`living-in-it.mdx:17`). `where-next.mdx:141-165` already has the correctly placed removal section.
- Fix: insert directly under the heading at line 389:
  `:::caution[Read this section, do not run it yet] Every remaining lesson needs this container. These commands are the exit, shown now so you know where it is. Run them when you are finished with the course — [Where to Next](/where-next/) repeats them. :::`
  Change line 419-420 to "When you do remove it, check your work the way you started".

**Resolution (2026-12-05):** Added a `:::caution[Read this section, do not run it yet]` block directly under the "Taking it all back off" heading in `container/first-distro.mdx`, linking to Where to Next. Reworded the closing check to "When the day comes and you have removed it all, check your work the way you started", and marked the recap line "Not yet: every lesson after this one needs it". `reference/cheatsheet.md` now introduces its removal table with "when you are finished with the course".

**M2. The GPU lesson's first step uses a login that cannot reach the display.**
- `hardware/gpu.mdx:38-42`: "Log into the container the way [Living in the Container](/container/living-in-it/) set up, make sure `DISPLAY` points at the Termux:X11 server … and install the one tool that answers the question".
- Why: the login Living in the Container set up is the `debian` alias (`living-in-it.mdx:295`, `--bind` only, no `--shared-tmp`). `glxinfo -B` at line 49 is an X client; without `--shared-tmp` there is no `/tmp/.X11-unix/X0`, so it fails with "unable to open display". The same lesson says so itself at 253-263 ("A plain `proot-distro login` does **not** share that directory"). The X server was also stopped at the end of the previous lesson and nothing here restarts it.
- Root cause is a rule/usage mismatch: `living-in-it.mdx:298-299` says "from now on `debian` is the only way you log in", but every later lesson types the login by hand without the bind (`across-the-boundary.mdx:108,142,334`; `gpu.mdx:262`; `building.mdx:61,430`).
- Fix for gpu.mdx:38-42: "Start the display server on the Termux side (`termux-x11 :0 &`), log into the container **with the shared tmp** — `proot-distro login debian --shared-tmp` — and `export DISPLAY=:0` if it is not already in `/root/.bashrc`, exactly as in [The Desktop in the Container](/desktop/across-the-boundary/). Then install…"
- Fix for the root cause, after living-in-it.mdx:300: "The alias passes extra flags through, so later lessons' `proot-distro login debian --shared-tmp` can be typed as `debian --shared-tmp` and keep your bind."
- Related mis-pointer: `gpu.mdx:131-133` says "re-check the display work from [Bringing Up XFCE](/desktop/xfce/)" for a display problem inside the container. It should point to the test chain in `/desktop/across-the-boundary/`.

**Resolution (2026-12-05):** `hardware/gpu.mdx` now opens with three explicit steps: start `termux-x11 :0 &` on the Termux side, log in with `proot-distro login debian --shared-tmp`, and `export DISPLAY=:0`. The later sections say which session each command belongs in (a second Termux session for the server work; "go back to the container session" for the driver switch), and the lesson ends by saying what to stop. The mis-pointer to Bringing Up XFCE now points to the six tests in The Desktop in the Container. Root cause: confirmed that fish's `alias --save` writes a function that appends `$argv`, so extra flags do pass through. `container/living-in-it.mdx` now says so (`debian --shared-tmp`, `debian -- apt update`); `desktop/across-the-boundary.mdx` gained a note that `debian --shared-tmp` is the same login with the bind kept, and a line under `~/desktop.sh` saying a script cannot use the fish function and where to add `--bind`. The cheatsheet and troubleshooting pages repeat the pass-through.

**M3. "Build inside the container" runs `./configure` where there is no source.**
- `hardware/building.mdx:441-448`: "3. **Run the same cycle, minus the workarounds.** No `--prefix` needed … `./configure` / `make` / `make install`".
- Why: step 1 (430) is a plain `proot-distro login debian`, which lands in `/root`. The tarball was fetched and unpacked in Termux's `~` (216-224). Step 2 installs `curl` inside but nothing fetches or unpacks. Result: `bash: ./configure: No such file or directory`. Even `cd`-ing to the Termux tree would hit a tree already configured for clang and `$PREFIX`.
- Same omission at `reference/cheatsheet.md:622-629`.
- Fix: make step 3 "**Fetch a fresh copy inside and run the same cycle, minus the workarounds.**" with
  `cd ~` / `curl -LO https://ftp.gnu.org/gnu/hello/hello-2.12.2.tar.gz` / `tar -xf hello-2.12.2.tar.gz` / `cd hello-2.12.2` / `./configure` / `make` / `make install` / `hello`.
  Add: "Do not reuse the tree you built in Termux — it is already configured for clang and `$PREFIX`."

**Resolution (2026-12-05):** In `hardware/building.mdx`, "Build inside the container" gained a step that fetches and unpacks a fresh `hello-2.12.2.tar.gz` in the container's `~` before `./configure`, a warning not to reuse the tree built in Termux, and a "Prove it" step (`hello`, `command -v hello` → `/usr/local/bin/hello`). The steps are renumbered 1–6. `reference/cheatsheet.md` carries the same fetch-and-unpack lines.

**M4. "Put the exports in the script, above the line that starts it" silently fails with the course's own script.**
- `hardware/gpu.mdx:298-301`: "put them in the same script that launches the session, above the line that starts it." Repeated at `reference/troubleshooting.md:376-378` and `reference/cheatsheet.md:693-695`.
- Why: in `~/desktop.sh` (`across-the-boundary.mdx:374-380`) the line that starts the session is `proot-distro login debian --shared-tmp -- /bin/bash -lc '…'`. A line above it runs in Termux's bash, and `proot-distro login` starts the container with a cleared environment. That is why the script sets `DISPLAY` inside the quoted string. An `export GALLIUM_DRIVER=virpipe` above that line never reaches Mesa, giving exactly the "Still `llvmpipe`, no errors" symptom. Confidence: High.
- Fix (all three places): "…put them **inside the quoted command** in `~/desktop.sh`, because variables set on the Termux side do not cross the login: `'export DISPLAY=:0 GALLIUM_DRIVER=virpipe; dbus-launch --exit-with-session xfce4-session'`."

**Resolution (2026-12-05):** All three places now say to put the exports **inside the quoted command** in `~/desktop.sh`, next to `DISPLAY`, and say why: a line above the login runs on the Termux side and does not cross it. `hardware/gpu.mdx` shows the edited login line and adds that the script does not start the virgl server; its recap line is corrected. `reference/troubleshooting.md` (the `llvmpipe` entry) and `reference/cheatsheet.md` (the environment-variable section) match.

**M5. The Zink server command probably does nothing. Confidence: Medium.**
- `hardware/gpu.mdx:361-369` and `389-391`: "The change is entirely in how you start the server … `GALLIUM_DRIVER=zink … virgl_test_server_android`". Also `cheatsheet.md:487-489`, `troubleshooting.md:692,702`, and the table row at `gpu.mdx:314`.
- Why: as I understand it, `virgl_test_server_android` (from `virglrenderer-android`) renders through Android's vendor EGL/GLES, not Mesa, so `GALLIUM_DRIVER` and `MESA_*` have no effect on it. The Zink route in real setups uses the Mesa-backed server: `virgl_test_server --use-egl-surfaceless --use-gles` from the `virglrenderer` / `virglrenderer-mesa-zink` package, plus a Vulkan loader. The learner would get the plain GLES path while believing they are on Vulkan. The container-side string still reads `virgl`, so the page's "verify" step cannot reveal it.
- Fix: verify on a device. If confirmed, replace the command with
  `env GALLIUM_DRIVER=zink MESA_GL_VERSION_OVERRIDE=4.3COMPAT MESA_GLES_VERSION_OVERRIDE=3.2 MESA_NO_ERROR=1 virgl_test_server --use-egl-surfaceless --use-gles`
  preceded by a `pkg search virglrenderer` / install step for the non-`-android` server. State that `virgl_test_server_android` is the GLES path only.

**Resolution (2026-12-05):** Applied the position decided for the series: `virgl_test_server_android` is the GLES path only and `GALLIUM_DRIVER=zink` has no effect on it. The Zink section of `hardware/gpu.mdx` is now five steps — `pkg search virglrenderer`, install the Mesa/Zink build (`virglrenderer-mesa-zink`, or whatever the search prints; if it is not listed, re-enable `x11-repo`, and failing that stay on the GLES path), stop the GLES server, start `virgl_test_server --use-egl-surfaceless --use-gles` with the Mesa variables, and re-read the renderer string. The renderer table row, the recap, the roll-back tip, `reference/cheatsheet.md` (Zink section, renderer table, variable table) and `reference/troubleshooting.md` were brought into line. Not confirmed on a device — see the last section.

**M6. Shutdown tells the learner to Ctrl-C a job they backgrounded.**
- `desktop/across-the-boundary.mdx:578-581`: "Then `exit` the container, Ctrl-C (**Volume Down + C**) the `termux-x11` job". Also `cheatsheet.md:392-393`.
- Why: step 2 of the same lesson starts it as `termux-x11 :0 &` (line 322). Ctrl-C does not reach a background job, so the server keeps running. That is the battery drain `x11-server.mdx:489-511` warns about, and that lesson says Ctrl-C only works "If the server is in your foreground session rather than backgrounded" (502). The next `termux-x11 :0 &` then fails with "Make sure an X server isn't already running".
- Fix: "Then `exit` the container, stop the server with `pkill termux-x11`, and release the wake lock".

**Resolution (2026-12-05):** `desktop/across-the-boundary.mdx` now stops the server with `pkill termux-x11` in the same block as `termux-wake-unlock`, and says why Ctrl-C does not reach a job started with `&` (and that `~/desktop.sh` leaves its server running too). `reference/cheatsheet.md` matches.

**M7. The building lesson never leaves the container before Termux-side commands.**
- `hardware/building.mdx:57-66`: "3. **Ask the container.** … `proot-distro login debian` / `apt search fortune`". There is no `exit`.
- Why: the following sections are Termux-side. `dpkg --print-architecture` (112) is described as "Termux has its own name" but prints Debian's `arm64` inside. `pkg install build-essential` (124) gives `pkg: command not found` inside Debian. The learner can diagnose it from lesson 3, but the page causes it.
- Fix: add `exit` as the third line of the block at 60-63, or use the one-shot form `proot-distro login debian -- apt search fortune`. Add "Everything from here to *The other machine* runs on the Termux side."

**Resolution (2026-12-05):** Step 3 in `hardware/building.mdx` is now the one-command form `proot-distro login debian -- apt search fortune`, which returns to the Termux prompt, followed by "Everything from here down to *The other machine* runs on the Termux side." The section also opens by telling a learner still inside the container from the GPU lesson to `exit` and stop the servers. `reference/cheatsheet.md` uses the same one-command form.

### Minor

**m1. The container-desktop start sequence restarts things already running.** `across-the-boundary.mdx:277-278` ("Make sure Termux:X11 is running on the native side first, then inside:") has the learner logged in with the server up for the clock test. "Start the desktop" (312-341) then says `termux-x11 :0 &` again (error: already running) and "Log in to the container" again. Fix: before the Steps at 310, add "If you are still logged in from the clock test with the server running, skip to step 5. Otherwise start from step 1."

**Resolution (2026-12-05):** Added a paragraph before the steps in `desktop/across-the-boundary.mdx`: a learner still logged in from the clock test with the server running takes the wake lock from a second session and goes straight to step 6. The clock test itself now says how to start the server, which the previous lesson had stopped.

**m2. Shell-dialect statements contradict the course's own instructions.**
- The series teaches that `export FOO=bar` and `FOO=x cmd` fail in fish: course 1 `start/friendly-shell.mdx:134-135`; here `x11-server.mdx:317`, `gpu.mdx:381-384`, `troubleshooting.md:689-697`, `cheatsheet.md:685`.
- It then tells the learner to type exactly those forms at the Termux (fish) prompt with no fish form in the step: `xfce.mdx:252` (step 2, session two), `x11-server.mdx:353`, `x11-server.mdx:425`, `cheatsheet.md:191,229,262`.
- Reality (High confidence): fish has shipped an `export` wrapper for years and accepts `VAR=value cmd` since 3.1, so these lines work and the "syntax error" entry describes an error the learner will not see.
- Fix: either make Termux-side steps shell-neutral (`set -x DISPLAY :0`; `env TERMUX_X11_DEBUG=1 termux-x11 :0 > ~/x11.log 2>&1`), or soften the claims to "older fish".

**Resolution (2026-12-05):** Applied the fish facts decided for the series (`export NAME=value` and `NAME=value command` both work in current fish). `desktop/x11-server.mdx`: the tip "fish does not have `export`" is now "That line works in fish too", and names the one form fish does refuse, a bare `DISPLAY=:0` line. `hardware/gpu.mdx`: the caution "If your Termux shell is fish, that line will not run" is replaced by a short note that the prefix form works in both shells. `reference/troubleshooting.md`: the entry "An environment-variable prefix is a syntax error" is replaced by "A variable you set does not seem to have taken", covering the three real causes. `reference/cheatsheet.md`: the "SYNTAX ERROR in fish" comment and the paragraph defending the `env` form are corrected. The Termux-side steps that use these forms needed no change, since they work. The same claim in course one (`start/friendly-shell.mdx`) is outside this course and was not touched here.

**m3. Bash alias advice is invalid.** `living-in-it.mdx:299-300` and `cheatsheet.md:150`: "On bash, the same line without `--save`, added to `~/.bashrc`." `alias debian '…'` is not bash syntax. Fix: "On bash: `alias debian='proot-distro login debian --bind $HOME/code:/root/code'` in `~/.bashrc`."

**Resolution (2026-12-05):** `container/living-in-it.mdx` and `reference/cheatsheet.md` now give the real bash line in a code block: `alias debian='proot-distro login debian --bind $HOME/code:/root/code'` in `~/.bashrc`.

**m4. Handoff names the wrong lesson.** `xfce.mdx:482-483`: "the distribution you installed back in [Living in the Container]". It was installed in Installing a Full Distro. Fix: link `/container/first-distro/`.

**Resolution (2026-12-05):** The handoff in `desktop/xfce.mdx` now links "Installing a Full Distro" (`/container/first-distro/`). The same sentence said the Termux side is where "`apt`, your home directory" are not, which is untrue of Termux; it now reads "Debian's `apt`, its `/root`".

**m5. No route back to courses 1–2 from the landing page.** `index.mdx:46-47` states the prerequisite, but `SERIES_ROOT` (line 37) is defined and never used. The only route is the header switcher. Fix: link "both earlier ones" to `${SERIES_ROOT}/beginner/` and `${SERIES_ROOT}/intermediate/`.

**Resolution (2026-12-05):** The prerequisite sentence in `index.mdx` now links "Termux for Beginners" and "Termux: Intermediate" with raw anchors built from `SERIES_ROOT`, and adds "If any of those is new, start there and come back." Nothing is hardcoded; the built page emits `/termux-tutorial/beginner/` and `/termux-tutorial/intermediate/`.

**m6. Port leftover on the progress page.** `progress.mdx:20-24`: "separate from course one … finishing the beginner course does not tick anything off here". It ignores course two. Fix: "separate from courses one and two … finishing either earlier course…".

**Resolution (2026-12-05):** The note in `progress.mdx` is now titled "Everything here is local, and separate from courses one and two" and says "finishing either earlier course does not tick anything off here, and a progress file exported from one of them will not import into this one".

**m7. "`termux-change-repo` — from course one"** (`x11-server.mdx:181`, `troubleshooting.md:517`). It exists only on course one's cheatsheet and troubleshooting pages, not in a lesson. Fix: add "(it opens a menu; pick a different mirror group)".

**Resolution (2026-12-05):** `desktop/x11-server.mdx` no longer says "from course one"; it says the command is on course one's troubleshooting page and that it opens a menu which first asks **Mirror group** or **Single mirror**. `reference/troubleshooting.md` and the cheatsheet row say the same.

**m8. Low-impact factual doubts, unverifiable offline.**
- "`xterm` is not a Termux package" (`x11-server.mdx:340-344,564`; `cheatsheet.md:206`). I believe `xterm` is in `x11-repo`. Medium confidence; no step depends on it.
- APK name `termux-x11-universal-debug.apk` (`x11-server.mdx:198,405,554`; `cheatsheet.md:182`; `troubleshooting.md:301`). I recall the release assets as `app-universal-debug.apk`. Low-to-medium confidence; worth one look at the release page, since a learner searches for the literal filename.

**Resolution (2026-12-05):** APK: every mention (`desktop/x11-server.mdx` ×3, `reference/cheatsheet.md`, `reference/troubleshooting.md`) now says "the file ending in `universal-debug.apk`"; the install step adds "the release lists it as something like `app-universal-debug.apk`". The sharedUid tip no longer quotes a filename. `xterm`: the note is retitled "Why not `xterm`" and no longer claims it is unpackaged — it says the lesson does not use it and that `pkg search xterm` answers the question. The recap line and the cheatsheet line match. Neither fact was confirmed online; both are worded to be true either way.

### Clean categories
- **Stubs/placeholders:** none.
- **Wrong-course leftovers in lesson text:** none beyond m6; the completion copy in `LessonComplete.tsx` and `ProgressDashboard.tsx` describes this course correctly.
- **Promised content:** `where-next.mdx:253-256` promises four troubleshooting topics; all four are present in `troubleshooting.md` (lines 440, 132, 195, 364).
- **"As in course one/two" claims:** all verified against the sibling sources except m7.
- **Sidebar vs "Next" prose:** all nine handoffs match; `where-next` has `next: false` and a working link to progress.

## 4. Practice-terminal commands

None. No page mounts `<TermuxTerminal>`, `<PracticeSection>` or `<LiveSandbox>`; the only imports in content are `LessonComplete`, `Steps`, `Icon` and `ProgressDashboard`. `shell.ts` is unused. `index.mdx:99-112` says so to the learner, and no prose implies a simulator, so there is nothing to mark OK or FAILS.

## 5. Cross-course links and references

| Source | Target | Status |
| :-- | :-- | :-- |
| `where-next.mdx:225` (`SERIES.beginner`) | `/termux-tutorial/beginner/` | resolves |
| `where-next.mdx:233` (`SERIES.scheduling`) | `/termux-tutorial/intermediate/automation/scheduling/` | resolves |
| `where-next.mdx:31` (`SERIES.intermediate`) | `/termux-tutorial/intermediate/` | resolves, but defined and never used |
| `index.mdx:37` (`SERIES_ROOT`) | — | defined, never used; no link emitted (m5) |
| `SiteTitle.astro:39` | `/termux-tutorial/` (hub) | resolves |
| `SiteTitle.astro:62` | `/termux-tutorial/{beginner,intermediate,advanced}/` | resolves |

All 41 root-relative Markdown links in the course point at existing slugs, and the two in-page anchors (`xfce.mdx:307`, `gpu.mdx:235`) match real headings.

Prose-only references to earlier courses, all verified in the sibling sources unless noted:

| Claim here | Where it is taught |
| :-- | :-- |
| fish as login shell (`living-in-it:34`, `x11-server:318`, `gpu:383`, `building:326`) | C1 `start/friendly-shell.mdx:61-64` |
| Sessions via left-edge drawer (`living-in-it:65`, `x11-server:240`, `xfce:232`, `gpu:199`) | C1 `start/sessions-and-copy-paste.mdx:34-41` |
| Volume-key map incl. `H`/`L`/`U`, `Q`/`K` | C1 `sessions-and-copy-paste.mdx:136-141`, `reference/cheatsheet.md:180-187` |
| "Acquire wakelock" notification (`xfce:298`) | C1 `sessions-and-copy-paste.mdx:115` |
| `$PREFIX` (`living-in-it:199`) | C1 `foundations/filesystem.mdx:37-47` |
| Shared storage: no permission bits, no symlinks (`first-distro:71`, `living-in-it:338`) | C1 `foundations/storage.mdx:125` |
| `tar czf … -C ~ projects` backup (`living-in-it:171`) | C1 `foundations/files-and-folders.mdx:206` |
| `rm -rf` stray-space aside (`living-in-it:235`) | C1 `files-and-folders.mdx:179` |
| Uninstall wipes everything (`building:337`) | C1 `storage.mdx:113` |
| `termux-wake-lock` and battery exemption (`why-proot:227`, `first-distro:141`, `building:530`) | C2 `automation/scheduling.mdx:283-291` |
| Scripting lesson (`across-the-boundary:370`) | C2 `automation/shell-scripts.mdx` |
| `termux-battery-status \| jq` (`building:538`) | C2 `shell-scripts.mdx:440-477` |
| Android 13 notification rule (`x11-server:479`) | C2 `bridge/talking-back.mdx:39` |
| Two-halves / same-source rule (`x11-server:72-82`, `across-the-boundary:430`) | C2 `bridge/api-setup.mdx` |
| `termux-change-repo` (`x11-server:181`) | C1 reference pages only (m7) |

## Changes made beyond the findings

Small edits the findings did not ask for, made because the same pass showed the
learner would trip on them:

- **`container/why-proot.mdx`** shows `proot-distro install debian` /
  `proot-distro login debian` as a preview, one lesson before the tool is
  installed. Added "Read them, do not type them yet".
- **`container/living-in-it.mdx`** and **`reference/cheatsheet.md`** said the
  Termux prompt ends in `$`. Stock fish ends in `>`; both now say so.
- **`desktop/x11-server.mdx`** now says at the first install step that the
  lesson runs on the Termux side, and to `exit` if the prompt still ends in `#`
  — the previous lesson's last hands-on step is inside the container.
- **`desktop/xfce.mdx`** step 1 now says what to do if the display server is
  still running from the lesson before.
- **`hardware/gpu.mdx`** ends its roll-back tip with what to stop when finished
  (`exit`, Ctrl-C the virgl server, `pkill termux-x11`); the lesson had no
  shutdown, and the next lesson compiles.
- Every content file edited (12 of 13; `where-next.mdx` was not changed) carries
  the house docstring header as YAML comments at the top of its frontmatter.

## Needs a real device

None of these could be checked from the audit environment (no phone, no network).
The pages are worded so that each is safe either way; a pass on a device would
let the hedges be tightened.

1. **The Zink server package.** The lesson names `virglrenderer-mesa-zink` and
   has the learner confirm it with `pkg search virglrenderer`. Which repository
   carries it (the page names no repository as fact: it has the learner
   re-enable `x11-repo` if the search lists nothing, and stay on the GLES path
   if it still does not appear) and whether its binary is
   `virgl_test_server` with `--use-egl-surfaceless --use-gles` need one run.
2. **The Zink renderer string.** The page says the bracketed part of the `virgl`
   string "should now mention `zink`". The exact wording was not observed.
3. **Both virgl servers and the socket.** The page assumes the Mesa-backed
   server publishes the same `$PREFIX/tmp/.virgl_test` socket the container
   sees as `/tmp/.virgl_test`, and tells the learner to run one server at a
   time.
4. **The Termux:X11 APK name.** Given as "the file ending in
   `universal-debug.apk`", "something like `app-universal-debug.apk`", and a
   possible second file with `sharedUid` in its name. Worth one look at the
   nightly release page.
5. **`xterm` in the Termux repositories.** The page no longer says either way.
6. **`pkill termux-x11` without `-f`.** The course uses both `pkill termux-x11`
   (x11-server, across-the-boundary) and `pkill -f termux-x11` (xfce). Both are
   expected to match the server process; confirm the plain form does on a
   current build, and settle on one.
7. **Variables across `proot-distro login`.** M4's fix rests on the login
   starting the container with its own environment, so a Termux-side
   `export GALLIUM_DRIVER=…` does not arrive. High confidence, not run. The
   inside-the-quotes form the pages now teach works whether or not that holds.

Also unverified, and unchanged by this audit: that
`https://ftp.gnu.org/gnu/hello/hello-2.12.2.tar.gz` still resolves (the building
lesson fetched it before the audit and now fetches it a second time inside the
container), and that GNU hello's `configure` runs as root inside the container
without complaint.
