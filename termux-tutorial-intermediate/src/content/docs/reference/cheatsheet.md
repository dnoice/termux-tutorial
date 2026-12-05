---
# ==============================================================================
# ✒ Metadata
#     - Title: Command Cheatsheet (Termux Tutorial Edition - v1.1)
#     - File Name: cheatsheet.md
#     - Relative Path: termux-tutorial-intermediate/src/content/docs/reference/cheatsheet.md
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
#       finish without gaps. This page contradicted the lessons it summarises (a
#       permission prompt on the battery test, a bash shebang, .wav, $HOME in
#       crontab lines, no --persisted) and lacked commands where-next promised;
#       it now matches the lessons and has the missing rows.
#     - 1.0.0 (08/10/2026) [dendogg + Anthropic -
#       Claude Opus 5] — The page as written before this header; that history
#       is in git log.
#
# ✒ Description:
#     A one-page reference for course two, in curriculum order, with each
#     section linked to the lesson that explains it. A learner returns here to
#     look up a command they have already been taught.
#
# ✒ Key Features:
#     - Bridge, reader and talk-back commands, with the fish and bash forms for
#       capturing a value
#     - Script lines: the sh shebang, chmod +x, PATH for fish and bash, set -eu,
#       sh -x
#     - Cron lines with full paths, termux-job-scheduler flags, and the
#       Termux:Boot script
#     - Serving and tunnel commands, including the pgrep check that both are
#       stopped
#
# ✒ Other Important Information:
#     - Dependencies: none to read; the commands need what their lessons install
#     - Compatible platforms: Termux from F-Droid or GitHub on Android 7+, with
#       the Termux:API app from the same source; rendered by Astro + Starlight
# ==============================================================================
title: Command Cheatsheet
description: Every command from the intermediate course in one scannable reference.
sidebar:
  order: 1
# Utility page, not a step: keep it out of the prev/next chain.
prev: false
next: false
---

Everything this course teaches, in the order it teaches it. Each section links
back to the lesson that explains *why*.

:::note[Two things that apply to nearly every line below]
**`termux-*` commands need the Termux:API app**, installed from the same source
as Termux itself. Without it they hang forever rather than failing — see
[Troubleshooting](/reference/troubleshooting/).

**On a phone keyboard:** Volume Down + a letter is Ctrl + that letter. Volume Up
is a fixed list — `E`=Esc, `T`=Tab, `W`/`A`/`S`/`D`=arrows, `L`=`|`, `H`=`~`,
`U`=`_`, `Q` or `K` toggles the extra-keys row.
:::

## Setting up the bridge

From [Wiring Up Termux:API](/bridge/api-setup/).

| Command | What it does |
| :--- | :--- |
| `pkg install termux-api` | The command-line half. The app is the other half. |
| `termux-battery-status` | The smoke test — it needs no permission, so a failure is the bridge. |
| `timeout 10 termux-battery-status` | The same test, giving up after ten seconds instead of hanging. |
| `pkg install jq` | Parses the JSON every `termux-*` command prints. |

## Reading the device

From [Reading the Device](/bridge/reading-the-device/).

| Command | Returns |
| :--- | :--- |
| `termux-battery-status` | Percentage, temperature, plug state, health |
| `termux-wifi-connectioninfo` | SSID, signal strength, link speed, IP |
| `termux-telephony-deviceinfo` | Network operator, SIM state, phone type |
| `termux-telephony-cellinfo` | Nearby cell towers |
| `termux-sensor -l` | List every sensor the phone has |
| `termux-sensor -s <name> -n 1` | One reading from one sensor |
| `termux-location` | GPS fix — slow, and needs a clear sky |
| `termux-camera-info` | Resolutions and capabilities per camera |
| `termux-camera-photo -c 0 out.jpg` | Take a photo (`0` is usually the back camera) |
| `termux-microphone-record -f out.m4a -l 10` | Record ten seconds (AAC, hence `.m4a`) |
| `termux-microphone-record -i` | Is it recording, and where to? |
| `termux-microphone-record -q` | Stop recording now |

Reading one field out of the JSON:

```bash
termux-battery-status | jq -r '.percentage'
```

Keeping that field in a variable:

```fish
# fish prompt
set level (termux-battery-status | jq -r '.percentage')
```

```bash
# bash prompt, and inside any sh script
level=$(termux-battery-status | jq -r '.percentage')
```

## Talking back to Android

From [Talking Back to Android](/bridge/talking-back/).

| Command | What the user sees |
| :--- | :--- |
| `termux-toast "text"` | A brief message over whatever is on screen |
| `termux-notification --title "Title" --content "Body"` | A real notification in the shade |
| `termux-notification --id <id> …` | Replaces the notification with that id |
| `… --button1 "Label" --button1-action 'command'` | A button that runs `command` when tapped (up to `--button3`) |
| `… --on-delete 'command'` | Runs `command` when the notification is swiped away |
| `termux-notification-remove <id>` | Dismisses it from a script |
| `termux-vibrate -d 500` | Vibrate for 500 ms (`-f` forces it in silent mode) |
| `termux-tts-speak "text"` | Reads it aloud |
| `termux-dialog text -t "Title" -i "Hint"` | Asks for a line of text; prints the answer as JSON |
| `termux-dialog confirm -t "Title"` | A yes/no question |
| `termux-dialog radio -t "Title" -v "a,b,c"` | Pick exactly one |
| `termux-dialog checkbox -t "Title" -v "a,b,c"` | Pick any number |
| `termux-dialog -l` | List every widget and its options |
| `termux-clipboard-set "text"` | Puts text on the Android clipboard |
| `termux-clipboard-get` | Reads it back (foreground only on Android 10+) |

Single quotes around an action keep `$variables` for tap time; double quotes
expand them now. Getting a dialog's answer: `termux-dialog text -t "Note" | jq -r .text`.

## Scripts

From [From Commands to Scripts](/automation/shell-scripts/).

| Line | Meaning |
| :--- | :--- |
| `#!/data/data/com.termux/files/usr/bin/sh` | The shebang. Termux is not at `/bin`. |
| `chmod +x ~/bin/name` | Makes it runnable. Without this: `Permission denied`. |
| `fish_add_path ~/bin` | Puts `~/bin` on `PATH` in fish, so you type `name` instead of `./name` |
| `echo 'export PATH="$HOME/bin:$PATH"' >> ~/.bashrc` | The same, for bash |
| `set -eu` | Under the shebang: stop on a failed command or an unset variable |
| `"${1:-20}"` | The first argument, or `20` if there isn't one |
| `echo $status` / `echo $?` | The last exit code — fish prompt / bash and scripts |
| `sh -x ~/bin/name` | Trace every line as it runs — the debugging workhorse |

The extension is not what makes a script run — the shebang is. Drop the `.sh`.

## Scheduling

From [Making It Run Itself](/automation/scheduling/).

| Command | What it does |
| :--- | :--- |
| `pkg install cronie termux-services` | Installs cron and the service supervisor |
| *(restart Termux completely)* | **Required** before `sv` sees a new service |
| `sv-enable crond` | Starts cron now and on every launch |
| `sv status crond` | Confirms it is actually running |
| `set -Ux EDITOR nano` | fish: the editor `crontab -e` opens, set once for good |
| `crontab -e` | Edit your schedule |
| `crontab -l` | List it |

Field order — minute, hour, day-of-month, month, day-of-week:

```text
*/15 * * * *   every 15 minutes
0 7 * * *      07:00 daily
0 9 * * 1      09:00 on Mondays
```

Cron has almost no environment, so spell every path out in full, declare a
`PATH`, and capture output:

```text
PATH=/data/data/com.termux/files/usr/bin
0 7 * * * /data/data/com.termux/files/home/bin/battery-check >> /data/data/com.termux/files/home/cron.log 2>&1
```

The Android-native alternative, which respects Doze — and survives a reboot
when you pass `--persisted true` (the default is `false`):

```bash
termux-job-scheduler \
  --script /data/data/com.termux/files/home/bin/battery-job \
  --job-id 1 \
  --period-ms 900000 \
  --network unmetered \
  --persisted true
```

| Command or flag | What it does |
| :--- | :--- |
| `--job-id <int>` | Names the job; scheduling the same id again replaces it |
| `--period-ms <int>` | Repeat about every N ms. Android's floor is `900000` (15 minutes) |
| `--network any\|unmetered\|cellular\|not_roaming\|none` | Only run on that kind of network |
| `--charging true` | Only run while charging |
| `--persisted true` | Keep the job across a reboot |
| `termux-job-scheduler -p` | List scheduled jobs (`--pending`) |
| `termux-job-scheduler --cancel --job-id 1` | Cancel one job |
| `termux-job-scheduler --cancel-all` | Cancel every job |
| `termux-wake-lock` / `termux-wake-unlock` | Hold the CPU awake for a long job, then let it sleep |

Cron after a reboot needs the **Termux:Boot** app (same source as Termux, opened
once) and an executable script in `~/.termux/boot/`:

```sh
#!/data/data/com.termux/files/usr/bin/sh
termux-wake-lock
. /data/data/com.termux/files/usr/etc/profile.d/start-services.sh
```

## Serving

From [A Web Server in Your Pocket](/serving/local-server/) and
[Opening a Door to the Internet](/serving/tunnels/).

| Command | What it does |
| :--- | :--- |
| `python -m http.server 8080` | Serves the **current directory** on every interface |
| `python -m http.server 8080 --directory ~/site` | Serves a named directory instead |
| `python -m http.server 8080 --bind 127.0.0.1 --directory ~/www` | Serves it to this device only — the form to put behind a tunnel |
| `termux-wifi-connectioninfo \| jq -r '.ip'` | The address other devices use |
| `pkill -f http.server` | Stops a server you lost track of (`pkg install procps`) |
| `cloudflared tunnel --url http://localhost:8080` | A public HTTPS URL, no account |
| `npm install -g localtunnel`, then `lt --port 8080` | The alternative, if `cloudflared` will not install |
| **Ctrl-C** (Volume Down + C) | Stops whatever runs in that session — press it once in the tunnel's session and once in the server's |
| `pgrep -af 'cloudflared\|bin/lt\|http.server'` | Proof that both are gone: no output means nothing is running |

:::caution[The two rules worth memorising]
`http.server` serves the directory you started it in unless you pass
`--directory` — name a folder you made on purpose, and `ls -a` it to see
exactly what you are about to publish.

A tunnel is open to anyone with the URL for as long as it runs. Close it when
you are done; do not leave it up overnight.
:::

## Ports

| Range | Usable in Termux? |
| :--- | :--- |
| 1–1023 | **No** — privileged, and Termux has no root |
| 1024–65535 | Yes. 8080 and 8000 are the conventional choices. |
