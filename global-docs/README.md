<!--
✒ Metadata
    - Title: Global Docs Index (Termux Tutorial Edition - v1.1)
    - File Name: README.md
    - Relative Path: global-docs/README.md
    - Artifact Type: docs
    - Version: 1.1.0
    - Date: 12/05/2026
    - Update: Saturday, December 05, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Code (model of record: see the
      commit trailer)
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Changelog:
    - 1.1.0 (12/05/2026) [dendogg + Anthropic - Claude Code] — Records the
      three learner-path audits run on 12/05/2026 after the site went live:
      the tree, the status table, the intermediate note and the reading order.
      The advanced course is no longer shown as unaudited.
    - 1.0.0 (08/11/2026) [dendogg + Anthropic - Claude Opus 5] — The index as
      written before this header; that history is in git log.

✒ Description:
    The index to the shared documentation for the three-course series: where
    each kind of document lives, how audit files are named, and which audits
    are closed. Read it before opening or adding an audit.

✒ Key Features:
    - The directory tree, with what each folder holds
    - The audit naming convention and the kinds of audit
    - A status table per course, and the repo-scoped audits
    - The "closed in place" rule for findings
    - A reading order for picking the work back up

✒ Other Important Information:
    - Dependencies: none; it describes the files beside it
    - Compatible platforms: any Markdown reader
    - Limitations: the status table is maintained by hand. Check a report's
      own Status line before relying on it.
---------
-->

# global-docs

Shared documentation for the three-part Termux tutorial series. Versioned
separately from the course repos because these outlive any one of them.

```text
audits/
  beginner/         four audits of termux-tutorial-for-beginners
  intermediate/     four audits of termux-tutorial-intermediate
  advanced/         one audit of termux-tutorial-advanced
  repo/             audits whose subject is the monorepo, not one course
decisions/          why a piece of architecture is the way it is, with the
                    failures behind it and a deletion condition where one exists
artwork/            handoff notes for shared artwork — the canonical copy of a
                    document that was previously duplicated into every course
templates/          reusable methodology, written to be copied OUT of this repo
                    and dropped into another one
walkthroughs/       first-run walkthroughs: reading a course as a learner
archive/            point-in-time working documents, superseded but kept —
                    including pre-implementation research whose recommendations
                    were reversed during the build (read their banners first)
```

## Naming

`audits/<scope>/<YYYY-MM-DD>-<kind>.md`, where scope is a course or `repo`, and
kind is one of:

| Kind | What it covers |
| :--- | :--- |
| `comprehensive` | Content accuracy, structure, CSS, a11y, performance, SEO, config |
| `visual` | The rendered pages — DOM measurements and screenshots at real viewports |
| `lesson-flow` | Sequence, prerequisites, forward references, the prev/next chain. The 2026-12-05 set goes further: it reads every lesson as a learner who types exactly what the page says, and checks that each step works and each "it worked" check matches |
| `documentation` | Every documentation surface — inline comments and markdown — against the implementation |

Repo-scoped audits come in three files, because the standard, the summary and
the evidence serve different readers:

| File | What it is |
| :--- | :--- |
| `<date>-<kind>-brief.md` | **The instructions the audit was run against.** Preserved verbatim, so findings can be judged against the standard that produced them — and so the next audit can reuse it. |
| `<date>-<kind>.html` | The report you read. |
| `<date>-findings.md` | The raw per-region evidence, consulted before changing a specific comment. |

The HTML is the one exception to the markdown convention — it carries severity
encoding and a theme-aware palette that markdown cannot. The brief is the one
exception to the house markdown style: it is a record of what was asked, so it
is reproduced exactly as written rather than reformatted.

The date is when the audit **ran**, not when its findings were fixed. Findings
are closed in place inside the report, with a note explaining the fix — so a
report is both the original finding and its resolution history. Do not delete a
closed finding; the record of what was wrong is the point.

## Status

| Course | Comprehensive | Visual | Lesson flow (2026-08) | Learner path (2026-12-05) | Walkthrough |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Beginner | ✅ all findings closed | ✅ all closed | ✅ all closed | ✅ 17 of 17 closed | ✅ 2026-08-10, all 6 closed |
| Intermediate | ⚠️ see note | ⚠️ M1/M2 withdrawn | ⚠️ see note | ✅ 13 of 13 closed | — |
| Advanced | — | — | — | ✅ 15 of 15 closed | — |

The learner-path audits are `audits/<course>/2026-12-05-lesson-flow.md`. Each
was run after the site went live, closes its findings in place, and ends with a
**Needs a real device** list: the statements nobody has yet checked with a
phone in hand. None of the three was run on a physical Android device.

:::note
**The 2026-08-09 intermediate reports still carry no closure markers.** The
Critical/High set was worked through on 2026-08-10, but none of those three
reports records it — the resolution history is in commit messages, which is
the drift the "closed in place" convention exists to prevent.

The 2026-12-05 intermediate audit re-checked those findings against the
current files, and its **Earlier audits** section is now the place to look: it
lists which items of the August lesson-flow and comprehensive reports were
already closed, which it closed, and the three left open by decision (#8, #12,
#13 of the lesson-flow report — repetition, length and design, none a gap in
the learner's path). The August visual report was outside its scope.

Treat the three August reports as **findings only**, and read that section
before assuming an item is still open.
:::

### Repo-scoped

| Audit | Scope | State |
| :--- | :--- | :--- |
| `repo/2026-08-11-documentation` | All four projects: inline comments + markdown | 414 findings (82 P1, 47 P2). **Remediated in a single ordered pass.** |

**Where the remediation record actually is: the commit history.** A separate
ledger file was intended and never written — this table pointed at one until
2026-08-20, which is the same defect the audit existed to remove, found by
following its own reference. Rather than reconstruct a ledger after the fact,
the pointer now names the real record:

```bash
git log --oneline --grep='[Dd]ocs audit'      # the remediation commits
git log --grep='[Dd]ocs audit'                # with the reasoning in full
```

Those messages carry item → decision → files → verification for each cluster,
including the cases where an auditor was wrong and why. Treat them as the ledger.

Three files in this directory were themselves findings of that audit: the tree
above described the advanced course as non-existent, the status table claimed
intermediate closures the reports do not record, and `strategy/content-strategy.md`
prescribed the exact architecture every `CLAUDE.md` forbids. The first two are
corrected above; the third is archived with a correction banner rather than
deleted, because rejected reasoning is worth being able to find.

**Withdrawn findings.** Two Critical/High items in the intermediate visual audit
(M1 "no React island renders", M2 "no terminal markup anywhere") were artifacts
of a dev server with a stale Vite cache, and are withdrawn in place with the
evidence that disproved them. A correction banner sits above that report's
executive summary, which was written on the strength of both. Their neighbours
M3–M5 were real and are now fixed.

The beginner audits are complete: every finding carries a `✅ CLOSED` marker and
a comment describing the fix. The intermediate audits ran on 2026-08-09 against a
course written in a single pass; the Critical and High findings were closed on
2026-08-10 (identity, the battery-check filename mismatch, the tunnel bind
address, the two stub reference pages, code-block overflow), and the Medium and
below remain open.

## Templates

`templates/documentation-audit-brief.md` is the portable version of the audit
standard — the same rubric with this repository's assumptions removed, a
fill-in context block at the top, and the operating lessons from actually
running it folded in (partition by file family, adjudicate contested facts
centrally, prove every new guard can fail, verify in the mode users actually
use, derive-or-delete counts).

It is meant to be **copied into another project**, not read here. The version
that governed *this* repository's audit stays in `audits/repo/`, verbatim and
unedited, because that one is evidence rather than a tool.

## Reading order for the intermediate work

Start with `audits/intermediate/2026-12-05-lesson-flow.md`: it is the current
state, and its **Earlier audits** section says which of the items below are
still open. Then, for the history:

1. `audits/intermediate/2026-08-09-comprehensive.md` — start with its executive
   summary; the three Critical findings are the ones that matter.
2. `audits/intermediate/2026-08-09-visual.md` — measured at 390 / 768 / 1440px.
3. `audits/intermediate/2026-08-09-lesson-flow.md` — the chain between lessons.

## A caveat worth carrying

Two of these reports were produced by multi-agent workflows in which some
agents received a malformed prompt and audited the wrong repository. That was
caught and the affected audits were re-run, but it is the reason every finding
in these reports is required to carry a file path, a line number and a quoted
excerpt: a finding you cannot point at is a guess. Treat any finding lacking
that evidence with suspicion, whoever wrote it.
