---
title: Add a Skills section to the prompt library with the LinkedIn Birthday Replies skill
branch: content/prompt-library-skills
author: claude-opus-5-5 for Gaurav
risk: low
status: approved
approved_by: udzialmeansshare
---

## Goal

Readers of `/docs/AI/prompt-library/` can find, download and use Claude Agent Skills, starting with
the `linkedin-birthday-replies` skill. They get short, plain steps to add the skill to Claude
(claude.ai / Claude desktop and Claude Code) and to run it.

## Context

Gaurav asked (chat, 2026-11-28) to add his LinkedIn Birthday Replies skill to the prompt library
under a "Skills" heading, with simple setup and usage steps. Today `docs/AI/prompt-library.mdx`
only holds prompts; there is no Skills section and no downloadable skill files on the site.
The skill source is his local plugin copy of `SKILL.md` (name `linkedin-birthday-replies`).

## Approach

- Add `## Skills` to `docs/AI/prompt-library.mdx`, placed before `## Usage Tips`, and add it to the
  page's Table of Contents.
- Subsection `### LinkedIn Birthday Replies` with: what it does (one paragraph), safety notes
  (never sends without approval, never types passwords), a download link, install steps for
  claude.ai / desktop (zip the folder, Settings > Capabilities > Skills > Upload) and for Claude Code
  (`~/.claude/skills/linkedin-birthday-replies/SKILL.md`), how to use (a sample prompt plus what
  Claude asks and the approval checkpoints), and the full `SKILL.md` in a collapsible `<details>`
  code block so readers can copy it.
- Publish the skill file at `static/skills/linkedin-birthday-replies/SKILL.md` so the download link works.
- Rejected: committing a `.zip` (binary, harder to review); a separate Skills page (user asked for
  this page; can split later when there are more skills).

## Scope

- `docs/AI/prompt-library.mdx` — new Skills section and TOC entry
- `static/skills/linkedin-birthday-replies/SKILL.md` — new downloadable skill file (copy of the skill)
- `.claude/plans/content-prompt-library-skills.md` — this plan

## Out of scope

- Other skills, a standalone Skills page, sidebar or navbar changes.
- Changes to the skill's behaviour or wording (copied as-is).
- OG image or front-matter changes.

## Steps

1. Copy the skill `SKILL.md` to `static/skills/linkedin-birthday-replies/SKILL.md`.
2. Add the TOC entry and the `## Skills` section to `docs/AI/prompt-library.mdx`.
3. Run verification, then open a PR with the `open-pr` skill.

## Risks

- MDX parsing: `{first_name}` and `<name>` in the skill text would break MDX outside a code block.
  Mitigation: the skill text only appears inside a fenced code block; prose avoids bare braces/angles.
- Broken anchor/link: `onBrokenLinks` in the build catches it; the static file path is checked in the build output.
- Accuracy of Claude UI steps: keep steps generic (menu names as of late 2026) and link to Anthropic's skills help page.

## Verification

- `npm run typecheck`
- `npm run build` passes with no new broken-link warnings
- `build/skills/linkedin-birthday-replies/SKILL.md` exists
- `build/docs/AI/prompt-library/index.html` contains the "Skills" heading and the TOC link to `#skills`

## Rollback

Revert the squash commit; the section and the static file are self-contained.
