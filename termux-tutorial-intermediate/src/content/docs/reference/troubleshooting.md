---
# ==============================================================================
# ✒ Metadata
#     - Title: Troubleshooting (Termux Tutorial Edition - v1.1)
#     - File Name: troubleshooting.md
#     - Relative Path: termux-tutorial-intermediate/src/content/docs/reference/troubleshooting.md
#     - Artifact Type: docs
#     - Version: 1.1.0
#     - Date: 12/05/2026
#     - Update: Saturday, December 05, 2026
#     - Author: Dennis 'dendogg' Smaltz
#     - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
#       commit trailer)
#     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
#
# ✒ Changelog:
#     - 1.1.0 (12/05/2026) [dendogg + Anthropic - Claude Code] — From the
#       learner-path audit Dennis asked for so a learner can work start to
#       finish without gaps. This page told a stuck learner to wait for a
#       permission dialog that termux-battery-status never raises, to open an
#       app the lesson says may have no icon, and gave a bash shebang and $HOME
#       crontab paths the lessons do not use; all now agree with the lessons.
#     - 1.0.0 (08/10/2026) [dendogg + Anthropic -
#       Claude Opus 5] — The page as written before this header; that history
#       is in git log.
#
# ✒ Description:
#     Fixes for the failures course two actually produces, ordered by how often
#     they happen: the hanging termux-* command first, then permissions,
#     scripts, cron, ports and tunnels.
#
# ✒ Key Features:
#     - The three causes of a termux-* command that hangs, with timeout 10
#     - Which commands raise a permission dialog, and where to grant one by hand
#     - Cron that does nothing: PATH, full paths, a log file, Doze, and cron
#       after a reboot
#     - Tunnel failures, and the pgrep line that proves nothing is still exposed
#
# ✒ Other Important Information:
#     - Dependencies: none to read; refers back to every lesson in the course
#     - Compatible platforms: Termux from F-Droid or GitHub on Android 7+, with
#       the Termux:API app from the same source; rendered by Astro + Starlight
# ==============================================================================
title: Troubleshooting
description: Fixes for the failures this course actually produces — hanging API commands, jobs Android killed, and tunnels that will not stay up.
sidebar:
  order: 2
# Utility page, not a step: keep it out of the prev/next chain.
prev: false
next: false
---

The failures this course reliably produces, and what each one actually means.
They are ordered by how often they happen, not by how serious they are.

## A `termux-*` command hangs forever

You run `termux-battery-status` and nothing comes back. No error, no prompt, no
new line — it just sits there until you press **Ctrl-C** (Volume Down + C).

**This is the single most common failure in this course, and the hang *is* the
error message.** A `termux-*` command is only the client half; it opens a socket
and waits for the Termux:API app to answer. If nothing is listening, it waits
forever rather than failing, which is why it looks like your phone froze.

Three causes, in order of likelihood:

1. **The Termux:API app is not installed.** `pkg install termux-api` installs
   the *commands*; the app is a separate install from F-Droid. You need both.
2. **The app and Termux came from different sources.** F-Droid and GitHub builds
   are signed with different keys, and Android will not let them talk. Same
   source for the app and every plugin — no exceptions. Uninstall and reinstall
   the odd one out.
3. **Both are installed from the same source and it still hangs.** Look under
   **Settings → Apps → Termux:API**: it should be listed, and not disabled.
   If your build of the app has an icon in the app drawer, open it once — some
   phones do not deliver requests to an app that has never been started. If it
   has no icon, that is not a failed install; older builds have no screen at
   all.

`timeout 10 termux-battery-status` turns the hang into a ten-second answer while
you work through that list.

## A permission prompt never appears, and the command fails

`termux-battery-status` needs no permission at all, so it never raises a dialog —
if that one fails, the problem is the bridge (the section above), not a
permission. The first run of a command that *does* need one — location, camera,
microphone, telephony — raises an Android dialog. Deny it twice and Android
stops asking; the command then fails or returns empty values with no prompt.

Grant it by hand: **Settings → Apps → Termux:API → Permissions**. Location and
camera are the two that most often need this, and location additionally needs
the system location toggle on — the permission alone is not enough.

## `termux-location` returns nothing, or takes forever

A GPS fix needs sky. Indoors it can take minutes or never arrive.

Try `termux-location -p network` for a fast, coarse fix from Wi-Fi and cell
towers. It is accurate to a few hundred metres and returns in seconds, which is
usually what a script actually wants.

## `Permission denied` when running your own script

You wrote it, so you may run it — but the file is not marked executable yet:

```bash
chmod +x ~/bin/battery-check
```

If it still fails, the shebang is wrong. Termux is not at `/bin`:

```bash
#!/data/data/com.termux/files/usr/bin/sh
```

`#!/bin/sh` or `#!/bin/bash`, copied from a desktop tutorial, is the single most
common cause. Termux rewrites the common ones on the fly, so it often works
anyway — but not always, so write the full path in scripts you author.

fish words this error differently from bash: instead of `Permission denied` it
says the file exists but is not an executable file. Same cause, same `chmod`.

## The script runs by hand but does nothing from cron

Almost always `PATH`. Cron runs with a nearly empty environment, so a command
you type every day is simply not found — and cron discards the error.

Two fixes, and you want both:

```text
# Capture what happened, so the next failure is not silent.
0 7 * * * /data/data/com.termux/files/home/bin/battery-check >> /data/data/com.termux/files/home/cron.log 2>&1
```

```text
# Set PATH at the top of the crontab, above the schedule lines.
PATH=/data/data/com.termux/files/usr/bin
```

Paths are spelled out in full on purpose: cron's shell does not know `$PREFIX`,
and a path that expands to nothing fails silently.

Then read `~/cron.log`. A cron job with no log is a cron job you cannot debug.

## Cron worked for a day, then quietly stopped

This is Android, not cron. **Doze**, battery optimisation and the
phantom-process killer all stop background work, and none of them tell you.

- Exempt Termux from battery optimisation in Android settings (**Settings →
  Apps → Termux → Battery → Unrestricted**; the wording varies).
- Leave Termux's own notification in place — it is what keeps your sessions
  alive. **Exit** on that notification, or Force Stop in Android's settings,
  ends every session and `crond` with them.
- For work that must survive, prefer `termux-job-scheduler` over cron: it is the
  Android-native scheduler, so the system schedules it rather than fighting it.
- Hold `termux-wake-lock` around genuinely long jobs, and release it after. It
  only holds through Doze if Termux also has the battery exemption above.
- After a reboot nothing restarts cron unless Termux:Boot runs a boot script
  that sources `/data/data/com.termux/files/usr/etc/profile.d/start-services.sh`.
  `sv up crond` on its own in a boot script does nothing, because the service
  supervisor is not running yet.

Expect scheduled work on Android to be best-effort. A job that must run exactly
on time belongs on a machine that is not a phone.

## `sv-enable crond` says the service does not exist

You installed `termux-services` and did not restart Termux. The supervisor only
picks up new service definitions at launch, and "restart" means **Exit from the
notification**, not swiping the app away.

Then `sv-enable crond`, and `sv status crond` to confirm.

## `Address already in use`

Something is still on that port — usually a server you started earlier and never
stopped.

Pick another port (`8000`, `8081`), or stop the old one: **Ctrl-C** in its
session, or `pkill -f http.server` from any session (`pkg install procps` if
`pkill` is missing). Note that
ports **below 1024 will never work** in Termux: they are privileged and Termux
has no root. That is not a bug to work around.

## The server works over Wi-Fi but not through the tunnel

Check in this order, because the answer is usually the first one:

1. **Is the server still running?** The tunnel is a pipe to something. If the
   server stopped, the tunnel returns 502.
2. **Is it bound where the tunnel expects, and serving the folder you meant?**
   `--bind 127.0.0.1 --directory ~/www` is correct for a tunnel — `cloudflared`
   connects from the phone itself. A bare file listing instead of your page
   means the folder being served has no `index.html` in it.
3. **Only then suspect the tunnel.** This is exactly why the local-server lesson
   comes first: it lets you tell the two apart.

## The tunnel URL stopped working

Quick-tunnel URLs are ephemeral. Closing `cloudflared`, losing the network, or
the phone sleeping all end the tunnel, and you get a **new URL** next time. Any
link you shared is dead.

That is a feature — an accidental permanent public URL to your phone is worse.

## Something is still exposed and you are not sure what

**Ctrl-C** (Volume Down + C) in the session running the tunnel closes it, and
the same in the server's session stops the server. If you are unsure, the
Termux notification's **Exit** ends every session at once, which closes both.

Then confirm. This should print nothing (`pkg install procps` first if `pgrep`
is missing):

```bash
pgrep -af 'cloudflared|bin/lt|http.server'
```

The tunnel URL should also stop resolving, and your phone's IP:8080 should stop
answering on the local network.
