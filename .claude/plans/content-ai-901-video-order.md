---
title: Put the AI-901 videos first and keep readers on the site
branch: content/ai-901-video-order
author: claude-opus-5-6 for Gaurav
risk: medium
status: approved
approved_by: udzialMeansShare
---

## Goal

Someone preparing for AI-901 opens the Azure AI Fundamentals page, starts watching a relevant video straight away,
understands why each video matters, and then sees which topics to learn next, all without being sent to another site.

## Context

- PR #39 (merged) put a retirement warning above the videos in `docs/AI/azure-ai-900.mdx` and linked to the AI-901 pages
  on Microsoft Learn six times. Gaurav's feedback (2026-12-30): this sends people away. Put the AI-901 videos at the top,
  move the message to the bottom, explain why the videos matter, and list the remaining topics after them.
- The 15 videos are still in their old AI-900 order, starting with the retired exam's overview.
- The site already has videos that fit AI-901 but are not on this page: Foundry videos 1 to 3
  (`docs/AI/microsoft-foundry.mdx`) and tokens, context window and temperature (`docs/AI/ai-a-to-z.mdx`).
- AI-901 skills come from Microsoft's study guide (skills measured as of April 15, 2026; read again 2026-12-30):
  AI concepts 40-45%, implementing solutions with Microsoft Foundry 55-60%.
- `docs/AI/sdet-ai-roadmap.mdx` also links AI-901 to Microsoft Learn. The branch that was changing it has merged (PR #40).

## Approach

- **Same URL**, `/docs/AI/azure-ai-900/`, so existing links and search results keep working.
- **New front matter and h1.** Title "Azure AI Fundamentals (AI-901): Free Video Series", h1 "🎓 Azure AI Fundamentals (AI-901):
  Free Video Series", sidebar label unchanged. Description: "Free videos on the AI-901 topics: generative AI, responsible AI,
  Microsoft Foundry, agents, vision and language, plus the topics to learn next." `ai-900` stays in the keywords and tags.
- **Short intro, no warning box.** It says the page starts with the videos closest to AI-901, that a list of remaining
  topics follows, and has one plain sentence that many videos were recorded for the earlier AI-900 exam, with an in-page
  link to the note at the bottom. That sentence stays because video titles and thumbnails say "AI900".
- **Videos in two groups, 18 in total** (15 existing plus Foundry videos 1 to 3):
  - *Start here: videos for AI-901 topics*
    1. Responsible AI Principles
    2. Basics of Generative AI
    3. What is Microsoft Foundry? (added)
    4. 10,000+ AI Models and 2 Ways to Deploy Them (added)
    5. Create Your Own ChatGPT Deployment
    6. What Are AI Agents? Build Your First Agent (added)
    7. Azure AI Services Overview
    8. Azure AI Vision Overview
    9. Computer Vision Capabilities
    10. Spell Check and Language Services
    11. Document Intelligence
  - *Background: new to Azure or machine learning?*
    12. What is Cloud Computing?
    13. Azure Cloud Account Creation
    14. Introduction to Machine Learning
    15. Machine Learning Workflow
    16. Hands-on: Running ML Algorithms
    17. Azure AI Search
    18. AI-900 Certification Overview, labelled as the earlier exam
- **"Why it matters" line** on each video in the first group, naming the AI-901 skill it helps with. The caveats from the
  current table stay with their videos: video 5 predates the Foundry portal steps, and video 11 shows Document
  Intelligence while the exam names Content Understanding.
- **"Topics to learn next" after the videos.** A table with the topic, a one-line plain explanation, and a link only when
  this site has something on it. Topics: how models work and their settings (links to AI A to Z), choosing a model,
  system and user prompts, a chat app with the Foundry SDK, a client app for an agent, text analysis, speech recognition
  and synthesis, spoken prompts, image prompts, image generation, Content Understanding for documents and images,
  Content Understanding for audio and video, and basic Python. It says plainly that the videos alone do not cover the
  whole exam, and invites readers to subscribe for new ones.
- **"About the exam" at the bottom**, a normal section and not a warning: AI-900 retired on June 30, 2026, AI-901 is the
  exam to book, and existing AI-900 certifications stay on the transcript. Microsoft's study guide is named in plain text.
- **No Microsoft Learn links on this page.** The "Additional Resources" section goes completely (three of the six links, plus
  the unlinked "Azure Free Account" and "Community" bullets). Links to Gaurav's YouTube, LinkedIn, Medium and Topmate stay.
- **Playlist link** moves below the videos, labelled "Original fundamentals playlist (recorded for AI-900)", next to a link to
  `./microsoft-foundry.mdx` for the rest of that series.
- **Cards and links** that say "recorded for AI-900, now replaced" describe the topics instead.

Rejected:

- Removing the retirement facts completely: a reader could try to book AI-900, and the video titles would be confusing.
- Claiming the series is a complete AI-901 course: more than half the exam is hands-on Foundry work it only partly covers.
- A new `/ai-901/` page with a redirect: it gives up the current page's search history for little gain.
- Committing the video to-do list: this repository is public. Gaurav has it as a separate file.

## Scope

- `docs/AI/azure-ai-900.mdx` — new order, intro, reasons, topic list, bottom note, no Microsoft Learn links
- `docs/AI/ai-models-concepts.mdx` — Next Steps line says "15 free videos"; the number changes
- `docs/AI/microsoft-foundry.mdx` — same Next Steps line
- `docs/AI/sdet-ai-roadmap.mdx` — line 96 AI-901 link points to our page; line 328 wording
- `src/pages/courses.tsx` — card description
- `src/data/siteLinks.ts` — link description

## Out of scope

- Recording new videos, or reordering the YouTube playlist (Gaurav's account; the page order will differ from the playlist).
- The AI-103 link and other external links in the roadmap.
- `src/pages/index.tsx` and `src/data/achievements.ts`: their text already fits, and the AI-900 certification was earned.
- Cover image and URL.
- `GITHUB-PROFILE-README.md`: its link to this page still works and its text is not wrong.

## Steps

1. Rewrite `docs/AI/azure-ai-900.mdx`: front matter, h1, intro, table of contents, both video groups, topic list, takeaways,
   next steps and the exam note. Copy the three Foundry embeds exactly from `microsoft-foundry.mdx`.
2. Change the Next Steps line in `ai-models-concepts.mdx` and `microsoft-foundry.mdx` to
   "Free videos on AI-901 topics, from generative AI to agents".
3. In `sdet-ai-roadmap.mdx`, point the AI-901 link to `./azure-ai-900.mdx`, shorten the last sentence of
   that bullet to "The older AI-900 and AI-102 exams retired on June 30, 2026.", and reword line 328 to "Azure AI Fundamentals videos — background for Phase 1".
4. In `courses.tsx` and `siteLinks.ts`, replace the "recorded for AI-900, now replaced" text with the topics covered.
5. Run the checks below, then open the PR with the `open-pr` skill.

## Risks

- **Readers think the videos cover the whole exam.** The intro and the topic list say they do not.
- **Wrong match between a video and a skill.** The matches come from titles and descriptions, not from watching. Gaurav
  checks each "Why it matters" line in the PR, especially videos 5 and 7 to 11.
- **Readers miss that AI-900 is retired.** The intro links to the note, and video 18 is labelled as the earlier exam.
- **Old in-page anchors change** because the numbers change. No page in the repo links to them; an outside link would
  open the top of the page.
- **Search.** The title moves from AI-900 to AI-901. The URL, keywords and the note keep AI-900 on the page.

## Verification

- `npm run typecheck`, `npm run test:seo` and `npm run build` pass, with no new broken-link or anchor warnings.
- `grep -c "videoId=" docs/AI/azure-ai-900.mdx` gives 18. Comparing sorted `videoId` values with
  `git show origin/main:docs/AI/azure-ai-900.mdx` shows only three additions: `BUiTlyGgQJk`, `1NCp3iDOhmg`, `pY2y9G7a_mE`.
- `grep -n "learn.microsoft.com" docs/AI/azure-ai-900.mdx` finds nothing.
- `grep -rn "replaced by AI-901" docs src` and `grep -rn "15 free videos" docs` find nothing.
- In the built page, at desktop and 375px width: the first video comes before any retirement text other than the one intro
  sentence, contents links work, and nothing scrolls sideways.
- `/courses/`, `/links/` and the roadmap show the new text, and the roadmap's AI-901 link opens our page.

## Rollback

Revert the squash commit. No URL, redirect, dependency or config changes, so nothing else needs undoing.
