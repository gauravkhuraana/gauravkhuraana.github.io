---
title: Add "AI A to Z" page under AI for the new short-video basics playlist (EP1)
branch: content/ai-a-to-z
author: claude-opus-5-5 for Gaurav
risk: high
status: approved
approved_by: udzialMeansShare
---

## Goal

Give Gaurav's new YouTube playlist "AI A to Z" (AI basics, each video under 10 minutes) a home on the site,
under the AI section, starting with EP1. The page is built so later episodes are appended as
`## N. Title` blocks without restructuring, as Gaurav shares them.

## Context

- Request in chat (2026-12-08): "under AI create a page for AI - A to Z ... we will keep on adding video".
- Playlist link given: `https://www.youtube.com/watch?v=DwcyoAqOWj0&list=PLNaaXc5eAqzM`. The `list=` id looks
  truncated (YouTube playlist ids are ~34 chars); see Risks.
- EP1: https://www.youtube.com/watch?v=DwcyoAqOWj0, title from YouTube oEmbed:
  "AI Tokens Explained: Why AI Can't Count R's in Strawberry - EP1" (channel Gaurav Khurana | Udzial).
  The description could not be fetched, so the page blurb is written from the title only.
- Existing AI pages live in `docs/AI/*.mdx`; `docs/AI/_category_.json` builds the AI sidebar and the
  `/docs/category/ai` index automatically. The navbar "AI" dropdown in `docusaurus.config.ts` lists 7 pages
  by hand.
- House style (`.github/copilot-instructions.md`): h1/h2 only, `YouTubeEmbed` with `videoId` and `title`,
  frontmatter `sidebar_position`, `title`, `description`, `keywords`. Multi-video pages follow
  `docs/AI/github-copilot.mdx`: playlist link, manual numbered TOC, flat `## N. Title` per video.
- OG images: other AI pages use `/img/og/ai-<slug>-og.png`, produced by `npm run generate:og`.

## Approach

- New page `docs/AI/ai-a-to-z.mdx` (URL `/docs/AI/ai-a-to-z`), title "AI A to Z: AI Basics in Under 10
  Minutes", `sidebar_position: 1.5` (right after the SDET roadmap, before Copilot).
- Content: short intro (who it is for, the under-10-minute promise, new episodes added as released),
  playlist link, numbered TOC, then `## 1. AI Tokens Explained: Why AI Can't Count R's in Strawberry
  {#1-ai-tokens-explained}` with a 2-3 sentence blurb and `<YouTubeEmbed videoId="DwcyoAqOWj0" .../>`,
  a "Coming next" note, and a link to the related `AI Roadmap for SDETs` page (phase 1 covers tokens).
- Explicit `{#n-...}` anchor ids on each episode heading so TOC links survive punctuation in titles.
- Add one item, "AI A to Z", to the navbar AI dropdown right after "AI Roadmap for SDET", so the series is
  findable from the top menu.
- Generate the OG image with the existing script and commit only the new file.
- Rejected: a blog post per episode (the request is one growing page); h3 per episode (breaks h1/h2 rule).

## Scope

- `docs/AI/ai-a-to-z.mdx` — new page (created)
- `docusaurus.config.ts` — add one "AI A to Z" item to the AI navbar dropdown
- `static/img/og/ai-ai-a-to-z-og.png` — new OG image from `npm run generate:og` (created)
- `.claude/plans/content-ai-a-to-z.md` — this plan

## Out of scope

- Episodes 2+ (added later in follow-up PRs as Gaurav shares them, each a small amended plan or new branch).
- Changes to other AI pages, the AI category index text, or the homepage.
- The unrelated local edit to `.claude/settings.json` already in the working tree (not mine; not staged).

## Steps

1. Create `docs/AI/ai-a-to-z.mdx` with frontmatter, intro, playlist link, TOC, EP1 section and footer links.
2. Add the navbar item in `docusaurus.config.ts`.
3. Run `npm run generate:og` and keep only `static/img/og/ai-ai-a-to-z-og.png`; set `image:` in frontmatter.
4. Run verification; open the PR with the `open-pr` skill.

## Risks

- **Playlist id may be truncated** (`PLNaaXc5eAqzM`): the link would open the video but not the playlist.
  Mitigation: reviewer supplies the full playlist URL before approval; until then the page links the EP1
  watch URL with the list id as given.
- **Config change** (`docusaurus.config.ts`, hence risk: high): a typo breaks the build. One array item,
  copied from the neighbouring item; `npm run build` catches it.
- **Blurb accuracy**: description not fetched, so the blurb only states what the title says (tokenization,
  why letter counting fails). Reviewer can paste the YouTube description to enrich it.
- **OG script touching other images**: discard any other changed files before commit.

## Verification

- `npm run typecheck`
- `npm run build` (fails on broken links; `onBrokenLinks: 'throw'`)
- `node scripts/validate-seo-metadata.mjs` if it runs without extra setup
- Local preview: `/docs/AI/ai-a-to-z` renders the embed, TOC anchor jumps to EP1, page appears in the AI
  sidebar and the navbar AI dropdown, mobile width (375px) has no overflow.

## Rollback

Revert the squash commit; the page, nav item and OG image disappear together. No other page links to it yet.
