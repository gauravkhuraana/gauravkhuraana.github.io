---
title: Add 11 missing YouTube videos to the site, with a new Claude page and a 2027 prediction page
branch: content/december-videos
author: claude-opus-5-6 for Gaurav
risk: medium
status: approved
approved_by: udzialMeansShare
---

## Goal

Every recent AI/testing video on the Udzial channel has a home on the site, on the page where a visitor
would look for it. Claude product videos get their own page.

## Context

- Request in chat (2026-12-25): new videos need adding to some page, or a new page for Claude if required;
  some fit AI A to Z, some Industry Insights, two are Claude related, "you can decide where they should go".
- The 30 newest uploads on https://www.youtube.com/@Udzial/videos were checked by video id against `docs/`,
  `blog/` and `src/` on `origin/main`. 13 are missing: the 11 below and 2 Schengen visa videos (Out of scope).
- Titles, publish dates and descriptions were read from each YouTube watch page on 2026-12-25.

| Video                                                               | Id            | Length    | Goes to                                           |
| ------------------------------------------------------------------- | ------------- | --------- | ------------------------------------------------- |
| What Is a Context Window in LLMs? Explained Simply - Ep 2           | `kh5PwDKZ3WY` | 8:01      | `docs/AI/ai-a-to-z.mdx`                           |
| AI Temperature Explained: Why ChatGPT Gives Different Answers - Ep3 | `D-Mp0iUgRZE` | 9:33      | `docs/AI/ai-a-to-z.mdx`                           |
| Claude Duet vs Claude Chat: What's the Difference?                  | `Dt58-F3Ru2Q` | 9:50      | new `docs/AI/claude.mdx`                          |
| Claude Artifacts Explained with a Real Home Tracker App             | `jIMIZZwPwJY` | 9:44      | new `docs/AI/claude.mdx`                          |
| Claude Academy: Free AI Courses Hidden Inside Your Claude Account   | `W8bA82lFYJc` | not noted | new `docs/AI/claude.mdx`                          |
| AI Won't Take Your Job. This One App Might                          | `0qjbAZMwNNo` | 14:43     | new `docs/IndustryInsights/ai-replacing-apps.mdx` |
| Reply to LinkedIn Birthday Wishes with AI \| Claude in Chrome       | `sdUNiO7lMm4` | 7:58      | `docs/AI/ai-browser-automation.mdx`               |
| I Talked an AI Refund Agent Into Breaking Its Policy                | `uACOw8cHCbQ` | 5:05      | `docs/AI/agentic-ai.mdx`                          |
| Microsoft Decision-1 vs Jev: Which Decision Model to Use?           | `1eIPVi-3FZQ` | 8:07      | `docs/AI/ai-models-concepts.mdx`                  |
| Run Jev-Style Decision Models Locally with Ollama (Free)            | `_9U4DBDfJ8Q` | 9:19      | `docs/AI/ai-models-concepts.mdx`                  |
| More Than a JSON Viewer: Schema, POJO Code, Compare, Query          | `z8gcs1rLY8g` | 9:30      | `docs/Automation/browser-extensions.mdx`          |

## Approach

- **New Claude page** (`/docs/AI/claude/`), flat numbered `## N. Title {#n-...}` like `ai-a-to-z.mdx`:
  1. Duet vs Chat, 2. Artifacts, 3. Claude Academy. A "More Claude videos" section links to the LinkedIn
     birthday video, the birthday skill in the Prompt Library, and the usage tracker on Browser Extensions,
     so nothing is embedded twice.
- **New Industry Insights page**, modelled on `layoffs-reasons.mdx`: what the video argues, what to learn
  now, link to the 13 layoffs reasons page. It is presented as Gaurav's own prediction, not as fact.
- **AI A to Z**: add `## 2.` and `## 3.` in the existing format; update TOC, description, keywords and tags.
- **Other pages**: follow the structure each page already has, including `###` video headings where the page
  uses them, and update its table of contents or jump list. No restructuring.
- **Birthday video**: `ai-browser-automation.mdx` already has last year's version (`Alm4g55WBzA`, Comet browser).
  The new section follows it as "Reply to LinkedIn Birthday Wishes with Claude in Chrome" and says what differs:
  a reusable skill, personal replies to custom wishes, and approval before anything is sent.
- **Blurbs** are 2-4 sentences based only on the video's own YouTube description. Numbers from a video
  (such as $10 vs $1,100 per million triages) are written as "in this demo".
- **`/links` catalogue**: add the two new pages, and AI A to Z, which is missing there today.
- Rejected: putting Claude videos on `agentic-ai.mdx` (Artifacts and Academy are not agent topics); putting
  the refund agent video on GH-600 (it is not an episode of that series).

## Scope

- `docs/AI/claude.mdx` — new page, 3 videos (created)
- `docs/IndustryInsights/ai-replacing-apps.mdx` — new page, 1 video (created)
- `docs/AI/ai-a-to-z.mdx` — add episodes 2 and 3
- `docs/AI/ai-browser-automation.mdx` — add the Claude in Chrome birthday video, link to the skill
- `docs/AI/agentic-ai.mdx` — add video 8, red teaming a refund agent
- `docs/AI/ai-models-concepts.mdx` — add Decision-1 vs Jev and the local Ollama video
- `docs/Automation/browser-extensions.mdx` — add the Captain JSON video
- `src/data/siteLinks.ts` — add Claude, AI A to Z and the new Industry Insights page
- `static/img/og/ai-claude-og.png` — new social image (created)
- `static/img/og/industryinsights-ai-replacing-apps-og.png` — new social image (created)
- `.claude/plans/content-december-videos.md` — this plan

## Out of scope

- The 2 Schengen visa videos (`8Lnq1N-M3JQ`, `l45xtmSod6g`): travel content with no matching section.
- Uploads older than the newest 30.
- A navbar item for Claude: it needs `docusaurus.config.ts` and `risk: high`. The page is still reachable
  from the AI sidebar, the AI category page and `/links`.
- Flattening headings on existing pages (draft plan `content-video-series-indexing`).
- The existing local edit to `.claude/settings.json` and the two other untracked plan files: not staged.

## Steps

1. Add episodes 2 and 3 to `docs/AI/ai-a-to-z.mdx`; update TOC and frontmatter.
2. Create `docs/AI/claude.mdx` (`sidebar_position: 2.7`) with full frontmatter including `image`.
3. Create `docs/IndustryInsights/ai-replacing-apps.mdx` (`sidebar_position: 1.5`) with full frontmatter.
4. Add the videos to `ai-browser-automation.mdx`, `agentic-ai.mdx`, `ai-models-concepts.mdx` and
   `browser-extensions.mdx`, updating the contents list on the pages that have one.
5. Add three entries to `src/data/siteLinks.ts`.
6. Run `npm run generate:og:preview`. If it lists only the two new images, run `npm run generate:og`.
   If it lists anything else, stop and report.
7. Run Verification, then open the PR with the `open-pr` skill.

## Risks

- **Merge conflicts**: draft PR 35 (`feat/api-testing-challenge`) also edits `src/data/siteLinks.ts`, in the
  API group; this plan edits the AI and Career groups, so Git should merge both. The draft indexing plan also
  flattens `agentic-ai.mdx` and expects exactly 7 videos there. Proposed order: this plan lands first, then that
  plan is updated to 8 videos before it is approved.
- **Heading rule exception**: `.github/copilot-instructions.md` says h1/h2 only, but `agentic-ai.mdx`,
  `ai-models-concepts.mdx` and `ai-browser-automation.mdx` already list videos as `###`. New videos there match
  their neighbours; approving this plan accepts that. Both new pages use h1/h2 only.
- **Broken links**: `onBrokenLinks: 'throw'` fails the build on a wrong page link. Broken in-page anchors only
  warn, so the build output is checked for those warnings.
- **Claims that age** (Claude plans, prices, model behaviour): blurbs avoid plan and price details other than
  those a video states, and attribute them to the video.
- **Accuracy**: text comes from descriptions, not from watching the videos. Gaurav should skim the blurbs in
  the PR, especially the prediction page.

## Verification

- `npm run typecheck` — memory of earlier work notes existing errors in `SocialIcons.tsx` and
  `newsletter.tsx`; if any appear, confirm they also occur on `origin/main` and report them
- `npm run test:seo`
- `npm run build` — succeeds, with no broken link or anchor warnings for the changed pages
- Each id is embedded exactly once (every line must end in 1):
  `for id in kh5PwDKZ3WY D-Mp0iUgRZE Dt58-F3Ru2Q jIMIZZwPwJY W8bA82lFYJc 0qjbAZMwNNo sdUNiO7lMm4 uACOw8cHCbQ 1eIPVi-3FZQ _9U4DBDfJ8Q z8gcs1rLY8g; do echo "$id $(grep -rhoF "videoId=\"$id\"" docs | wc -l)"; done`
- `npm run serve`, then open the 7 changed or new docs pages and `/links/`: thumbnails load, contents links
  jump correctly, both new pages show in the sidebar, no sideways scroll at 375px
- After committing, `git diff --name-only origin/main...HEAD` lists only files in Scope

## Rollback

Revert the squash commit. Both new pages, their links and images disappear together; no redirects are needed
because no existing URL changes.
