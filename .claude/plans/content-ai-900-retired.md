---
title: Tell readers exam AI-900 is retired and AI-901 replaces it
branch: content/ai-900-retired
author: claude-opus-5-6 for Gaurav
risk: medium
status: approved
approved_by: udzialMeansShare
---

## Goal

Nobody lands on this site and starts preparing for an exam they can no longer book. The AI-900 page says at
the top that the exam is retired and AI-901 replaces it, shows which of its 15 videos still help, and points
to official AI-901 material. Other pages stop advertising AI-900 as a current exam;
the roadmap page is the one exception, handled on its own branch (see Out of scope).

## Context

Facts read on Microsoft Learn on 2026-12-29:

- [AI-900 exam page](https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-900/): retired on
  June 30, 2026 and replaced by AI-901. The
  [retired exams list](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams)
  gives the same date, and lists AI-102 as retired that day too.
- [Azure AI Fundamentals](https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/)
  is still a live certification. Its required exam is now AI-901.
- The retired exams page says a certification already earned stays on the Microsoft Learn transcript.
- [AI-901 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901):
  two skill areas, "Identify AI concepts and capabilities" (40-45%) and "Implement AI solutions by using
  Microsoft Foundry" (55-60%). It expects Python syntax knowledge and familiarity with Azure resources.
  AI-900 did not require software engineering experience. The guide's heading is "Skills measured as of
  April 15, 2026".

How the videos on `docs/AI/azure-ai-900.mdx` compare with the AI-901 study guide (judged from their titles and
page blurbs; the videos were not watched):

| Videos                                          | Use for AI-901                                                       |
| ----------------------------------------------- | -------------------------------------------------------------------- |
| 1 Certification overview                        | Out of date: describes the retired exam                              |
| 2 Cloud, 3 Azure account                        | Useful background: AI-901 expects familiarity with Azure             |
| 4, 5, 6 Machine learning                        | Background only: no machine learning objective in the study guide    |
| 7 Generative AI, 14 Responsible AI              | Direct match with the concepts area                                  |
| 8 ChatGPT deployment                            | Same idea as "deploy a model"; AI-901 does it in the Foundry portal  |
| 9, 10 Vision, 13 Language, 15 Services overview | Match the "identify AI workloads" concepts, not the Foundry building |
| 11 Document Intelligence                        | Same idea; AI-901 names Azure Content Understanding instead          |
| 12 Azure AI Search                              | Background only: not named in the study guide                        |

Not covered by this page: Foundry SDK apps, agents, speech apps, image generation, Content Understanding.
`docs/AI/microsoft-foundry.mdx` covers model deployment and building an agent, so it is the next step on site.

Every place on `origin/main` that mentions AI-900 or AI-102 (case-insensitive search, all tracked files):

| Place                                                                    | Decision                                               |
| ------------------------------------------------------------------------ | ------------------------------------------------------ |
| `docs/AI/azure-ai-900.mdx`                                               | Fix (main change)                                      |
| `docs/AI/ai-models-concepts.mdx:82`, `docs/AI/microsoft-foundry.mdx:134` | Fix: "AI fundamentals certification" link text         |
| `src/pages/index.tsx:37`                                                 | Fix: "AI Fundamentals certification prep"              |
| `src/pages/courses.tsx:92-103`                                           | Fix: "Prepare for the AI-900 exam"                     |
| `src/data/siteLinks.ts:159-161`                                          | Fix: "Certification prep for the ... exam"             |
| `src/data/achievements.ts:341-342`                                       | Fix: course card says "for the AI-900 exam"            |
| `src/data/achievements.ts:300`                                           | Keep: a certification Gaurav earned, still true        |
| `docs/AI/sdet-ai-roadmap.mdx:71,255`                                     | Not here: branch `content/ai-roadmap-gaps` corrects it |
| `GITHUB-PROFILE-README.md:61-63`                                         | Not here: see Out of scope                             |
| `internal/`, `video-integration-plan.md`, older plans, cover file names  | Keep: historical records and file names                |

## Approach

- **Keep the URL** `/docs/AI/azure-ai-900/`. It has inbound links, video descriptions may point to it, and
  people will keep searching for AI-900. That is exactly who needs the retirement notice.
- **Reposition the page** as an Azure AI Fundamentals concept series recorded for the retired AI-900. The
  cover image already says only "Azure AI Fundamentals", so it stays.
- **Notice first**: a `:::warning` box straight after the h1 with the retirement date, the successor, the
  AI-901 link, and a line that a certification already earned stays on the transcript.
- **New section "Using These Videos for AI-901"**: the two skill areas, the comparison above as a short table
  for readers, what the page does not cover, and a link to the Foundry series.
- **Keep all 15 videos**, their order, headings and embed titles (these are the real YouTube titles). The
  heading "1. AI-900 Certification Overview" stays on purpose, because that is what the video is; its blurb
  changes to say it describes the retired exam.
- Rejected: renaming to `azure-ai-901` with a redirect (the page is not an AI-901 course, so the URL would
  overpromise); deleting the page (most concepts still hold); only adding a notice (the rest of the page
  would still sell the retired exam).

## Scope

- `docs/AI/azure-ai-900.mdx` — frontmatter, notice, AI-901 section, contents list, stale exam wording
- `docs/AI/ai-models-concepts.mdx` — one Next Steps link
- `docs/AI/microsoft-foundry.mdx` — one Next Steps link
- `src/pages/index.tsx` — title and description of one home page item
- `src/pages/courses.tsx` — text of one course card
- `src/data/siteLinks.ts` — title, description and tags of one entry
- `src/data/achievements.ts` — title and description of one course card, not the earned certification
- `.claude/plans/content-ai-900-retired.md` — this plan

## Out of scope

- `docs/AI/sdet-ai-roadmap.mdx`: corrected on branch `content/ai-roadmap-gaps`, whose plan was still a draft on
  2026-12-29. Until that merges, lines 71 and 255 still recommend AI-900, so the Goal is fully met only when
  both PRs are in. AI-102 appears on no other site page.
- `GITHUB-PROFILE-README.md`: it looks like a copy of the GitHub profile, which this PR cannot update.
  Gaurav should change the AI-900 badge there and in the profile itself.
- "Azure Developer Associate" in `src/data/achievements.ts`: AZ-204 retired on July 31, 2026, but the entry
  records a certification earned and does not recommend the exam.
- New AI-901 videos or a full AI-901 course, YouTube playlist titles, and the cover image.
- Flattening this page's `###` headings or removing its existing emojis.

## Steps

1. In the frontmatter of `docs/AI/azure-ai-900.mdx`:

   - title: "Azure AI Fundamentals Videos (AI-900, Now Retired)"
   - sidebar_label: "Azure AI Fundamentals"
   - description: "Exam AI-900 retired on June 30, 2026 and AI-901 replaced it. Free Azure AI Fundamentals videos
     on AI concepts, and which ones still help you prepare for AI-901."
   - add `ai-901` to keywords and tags; keep the AI-900 ones.

2. Change the h1 to "🎓 Azure AI Fundamentals: Free Video Series", rewrite the intro, and add the `:::warning`
   notice after the h1. Relabel the playlist link "Azure AI Fundamentals playlist (recorded for AI-900)".

3. Add `## Using These Videos for AI-901 {#using-these-videos-for-ai-901}` before the video series, and add it
   to the contents list.

4. Reword the video 1 blurb, the first Key Takeaway, Next Steps (add Microsoft Foundry first), and the closing
   lines that mention AI-900 preparation.

5. Replace the "AI-900 Learning Path" and practice test bullets with the AI-901 exam page, study guide and
   course AI-901T00 (https://learn.microsoft.com/en-us/training/courses/ai-901t00).

6. Change these strings; links stay the same:

   | File                             | Field    | New text                                                                                                        |
   | -------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------- |
   | `src/pages/courses.tsx`          | title    | Azure AI Fundamentals                                                                                           |
   |                                  | desc     | Machine learning, computer vision, NLP and generative AI concepts. Recorded for AI-900, now replaced by AI-901. |
   |                                  | tags     | Azure, AI                                                                                                       |
   |                                  | audience | AI beginners                                                                                                    |
   |                                  | format   | Concept videos and no-code demos                                                                                |
   |                                  | outcome  | Understand core Azure AI concepts                                                                               |
   | `src/data/achievements.ts` (341) | title    | Azure AI Fundamentals                                                                                           |
   |                                  | desc     | Machine learning, computer vision, NLP and generative AI concepts on Azure.                                     |
   | `src/data/siteLinks.ts`          | title    | Azure AI Fundamentals                                                                                           |
   |                                  | desc     | Free concept videos, recorded for AI-900 (now replaced by AI-901)                                               |
   |                                  | tags     | azure, fundamentals, ai-901                                                                                     |
   | `src/pages/index.tsx`            | title    | Azure AI Fundamentals                                                                                           |
   |                                  | desc     | AI concepts on Azure, explained in free videos                                                                  |
   | Two docs Next Steps links        | text     | **Azure AI Fundamentals** - AI concepts on Azure in 15 free videos                                              |

7. Run Verification, then open the PR with the `open-pr` skill.

## Risks

- **Overpromising AI-901 coverage**: more than half of AI-901 is building with Foundry, which these videos do
  not teach. The page says so, and cards say "concepts", not "exam prep".
- **Search traffic for "AI-900"**: the title changes, but the URL stays and "AI-900" remains in the title,
  description, keywords and body.
- **Video fit judged without watching**: Gaurav should check the comparison table, especially videos 8 to 13.
- **Facts that age**: skill weights can change, so the page dates them ("as of April 15, 2026") and links to
  the study guide.
- **Merge conflicts**: the roadmap branch edits a different file. `src/data/siteLinks.ts` is edited often, but
  this changes only one entry.
- **Broken links**: `onBrokenLinks: 'throw'` fails the build on a wrong page link. The new anchor is checked
  by hand because broken anchors only warn.

## Verification

- `npm ci` first (this worktree has no `node_modules`), then `npm run typecheck`, `npm run test:seo` and
  `npm run build`; no new broken link or anchor warnings for the changed pages
- `grep -c "<YouTubeEmbed" docs/AI/azure-ai-900.mdx` still prints 15
- `git grep -n -i -E "fundamentals.*(prep|exam)|certification (prep|guide|candidates)" -- src` shows only GH-300 and
  GH-600 entries
- `git grep -n -i -E "ai[- ]?900|ai-102" -- docs src` shows only: the retired-exam wording, video titles, URLs and
  file names, the earned certification in `achievements.ts`, and `sdet-ai-roadmap.mdx`
- Open every new Microsoft Learn link and confirm it loads
- `npm run serve`: `/docs/AI/azure-ai-900/` shows the notice above the videos, the contents link jumps to the
  new section, and the table causes no sideways page scroll at 375px; check the changed cards on `/`,
  `/courses/`, `/links/` and `/about/`
- `git diff --name-only origin/main...HEAD` lists only files in Scope

## Rollback

Revert the squash commit. No URL, redirect, image or dependency changes, so nothing else needs undoing.
