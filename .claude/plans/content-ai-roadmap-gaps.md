---
title: Fill the topic gaps in the AI Roadmap for SDETs
branch: content/ai-roadmap-gaps
author: claude-opus-5-6 for Gaurav
risk: low
status: approved
approved_by: udzialMeansShare
---

## Goal

Make `/docs/AI/sdet-ai-roadmap/` a complete path for a tester who starts with little Python and wants to
finish with a portfolio project. Today it is strong on AI concepts and on testing AI systems, but thin on
using AI inside everyday test automation, and nothing ties the phases together at the end.

## Context

- Gaurav asked in chat (2026-12) whether the page covers two AI-for-QA course outlines he shared, and then
  to use them to shape the roadmap. They are used only as a topic checklist.
- The page is `docs/AI/sdet-ai-roadmap.mdx`: 20 phases, an at-a-glance table, a 13-week plan, one section
  per phase with a Focus line and four bullets (What to learn, Tools, Hands-on, Why it matters), and a "Where to Go Next" list.
- Gaps found, by where they appear:

| Gap                                                        | Outline A           | Outline B                   | Handling                |
| ---------------------------------------------------------- | ------------------- | --------------------------- | ----------------------- |
| Python basics for testers                                  | yes                 | no (used only for DeepEval) | New Phase 0             |
| Who it is for, prerequisites                               | yes                 | no                          | New short section       |
| Prompt techniques and QA uses                              | yes                 | yes                         | Expand Phase 2          |
| Streaming, vision, rate limits, Gemini API                 | yes                 | no                          | Expand Phase 3          |
| LangChain building blocks                                  | yes                 | partly                      | Expand Phase 5          |
| Agent reflection                                           | yes                 | no (reasoning loops)        | Expand Phase 6          |
| Low-code builders (Langflow, n8n)                          | Langflow            | both                        | New Phase 6.3, optional |
| MCP parts and ready-made servers                           | yes                 | partly                      | Expand Phase 7          |
| AI in UI automation: locators, self-healing, visual checks | yes                 | yes, plus mobile            | New Phase 8.1           |
| AI for API testing: OpenAPI to tests, contracts, mock data | yes                 | yes                         | New Phase 8.2           |
| Named quality metrics, toxicity, bias                      | yes                 | partly                      | Expand Phase 9          |
| AI failure triage in CI                                    | GitHub Actions only | yes                         | Expand Phase 9.3        |
| FastAPI, secrets, prompt and model versioning              | yes                 | no                          | Expand Phase 11         |
| End-to-end project                                         | yes                 | yes (as a product)          | New Phase 13 capstone   |

- Gaurav then shared a third source: an article on moving from QA to forward deployed engineer (FDE), the
  engineer who gets a product working inside a customer's environment. It adds little on AI tools but is
  strong on proof and communication. Taken from it, as topics only:

| Gap                                                                                                 | Handling  |
| --------------------------------------------------------------------------------------------------- | --------- |
| Code others can run: type hints, logging, clear errors, tests for your own tool                     | Phase 0   |
| API pagination, timeouts and retries; basic SQL; proving no records were lost                       | Phase 0   |
| Write expected answers first, agree the pass bar, score each category separately                    | Phase 9   |
| Run the real model several times and report the spread; use a scripted fake model for fast CI tests | Phase 9.2 |
| Cloud permissions and logs; break a deployed service on purpose and diagnose it                     | Phase 11  |
| One-page go/no-go report that a non-technical person can repeat back                                | Phase 13  |

- A fourth source is the public code repository that goes with Outline B. It confirms the phases already
  planned and adds practical detail. It has no licence, so nothing is copied from it. Topics only:

| Gap                                                                                            | Handling         |
| ---------------------------------------------------------------------------------------------- | ---------------- |
| Saving proven prompts as reusable agent skills                                                 | Phase 2          |
| Chunk by record, so one test case stays whole; hybrid keyword and vector search for ticket ids | Phases 5 and 5.1 |
| Search results show what was found, not what is missing, so they cannot prove a coverage gap   | Phase 5          |
| Branching, retry loops, checkpoints and a human approval step in agent graphs                  | Phase 6          |
| An agent saying "passed" is a claim: check it against tool results and screenshots             | Phase 6.2        |
| MCP Inspector; servers that are read-only by default                                           | Phase 7          |
| Finding flaky tests by running the same build several times with retries off                   | Phase 8.1        |
| Voice agents as something to test; scoring retrieval and answer separately                     | Phase 9          |
| Agents given more tool access than they need                                                   | Phase 9.1        |
| Calibrating an LLM judge with one known-good and one known-bad answer                          | Phase 9.2        |

- Inbound links use the page URL only (`docs/AI/ai-a-to-z.mdx`, `docs/AI/gh-600-agentic-ai.mdx`,
  `docs/IndustryInsights/ai-replacing-apps.mdx`, `docusaurus.config.ts`, `src/data/siteLinks.ts`,
  `src/pages/ai-tests-ai.tsx`), so none needs a change while the URL and title stay the same.

## Approach

- Keep the URL, title, OG image, all existing phase numbers and all existing anchors. New phases take free
  numbers: 0, 6.3, 8.1, 8.2 and 13. The total goes from 20 to 25 phases.
- Keep the 13-week plan. Phase 0 sits before Week 1 and is skipped by anyone who knows Python; the capstone
  sits after Week 13 as a two to three week project. Week 9 becomes Phases 8, 8.1 and 8.2. Phase 6.3 is an
  optional detour.
- New phases, each with the existing Focus line and four bullets. Track and Week cells: 0 = blank, "Before 1";
  6.3 = Optional, "7*"; 8.1 and 8.2 = Core, "9"; 13 = Core, "After 13".
  - **Phase 0, Python, API and SQL Basics** (skip if known): functions, classes, exceptions, type hints,
    logging, files and JSON, virtual environments and `requirements.txt`; API calls with auth, pagination,
    timeouts and retries; SQL joins and grouping. Tools: Python, pytest, httpx, SQLite. Hands-on: pull every
    page from a public API into SQLite, then write a test proving no record was lost.
  - **Phase 6.3, Low-code AI Workflows** (optional): triggers, AI nodes, memory, when to move to code.
    Tools: Langflow, n8n. Hands-on: a ticket goes in, draft test cases come out for a person to review.
  - **Phase 8.1, AI in UI Automation** (core): locator suggestions, self-healing and its danger of hiding
    real bugs, screenshot analysis, failure-driven maintenance, spotting flaky tests, the same ideas on mobile with
    Appium. Tools: Playwright, Playwright MCP, Selenium, Stagehand. Hands-on: a healer that proposes a locator fix as a pull
    request instead of silently passing.
  - **Phase 8.2, AI for API Testing** (core): OpenAPI to test cases, schema and contract checks, negative
    cases, mock data, reviewing generated tests. Tools: OpenAPI, Postman, REST Assured, Playwright API
    testing. Hands-on: generate tests from a spec, then seed a bug to prove they catch it.
  - **Phase 13, Capstone** (core): requirements, analysis, test cases, Playwright scripts, run, report,
    Slack or Teams message, with human review after the test-case and script steps. Shown as a numbered
    flow. It also asks the reader to evaluate the pipeline itself with Phase 9 skills, and to publish it
    with a README, architecture diagram and sample report. It ends with a one-page go/no-go summary
    explained to a non-technical person.
- Expand the existing phases listed in the Context tables with short additions to their bullets, not new
  sections.
- Add a "Who This Is For" section near the top: roles, what to know first, and what can be skipped.
- Extend "Where to Go Next" with existing pages: Playwright, Selenium, Learn API Testing, the 7-day API
  testing challenge, AI browser automation, and the resume page for the career step
  (`docs/Automation/playwright.mdx`, `docs/Automation/selenium.mdx`, `docs/API/learn-api-testing.mdx`,
  `docs/API/api-testing-challenge/index.mdx`, `docs/AI/ai-browser-automation.mdx`,
  `docs/Mentorship/resume.mdx`).
- All text is written fresh in the page's voice. No wording, project names or prompt-framework lists are
  taken from the outlines, and none of the four sources is named or linked.
- Rejected: renumbering phases in order, because it breaks shared deep links such as `#phase-9`.
- Rejected: stretching to 16 weeks, because the 13-week plan is in the meta description and an anchor.
- Rejected: adding every tool the outlines name (Blackbox AI, Augment, Amazon Q, AutoGen, TruLens and
  others). One to four tools per phase keeps the page usable.

## Scope

- `docs/AI/sdet-ai-roadmap.mdx` — the content changes above
- `.claude/plans/content-ai-roadmap-gaps.md` — this plan

## Out of scope

- New pages or tutorials for the new phases, and any change to pages that link here.
- Resume, LinkedIn and interview coaching beyond one link to the existing Mentorship page.
- A full QA-to-FDE career path (customer discovery, job requirements, interview preparation). It serves a
  different goal and would suit its own page.
- Navigation, `src/data/siteLinks.ts`, OG image, sidebar order and `docusaurus.config.ts`.
- `docs/AI/azure-ai-900.mdx`. The exam is retired, so that page needs its own plan.
- Restyling the page or removing its existing emojis.

## Steps

1. Apply the facts checked on 2026-12-29:
   - Microsoft Learn lists AI-900 and AI-102 as retired on June 30, 2026. Replace them on this page, in
     Phase 1 and "Where to Go Next", with AI-901 (Azure AI Fundamentals) and AI-103 (Azure AI Apps and
     Agents Developer Associate). Keep the link to the AI-900 notes, described as background reading.
   - The repositories for Langflow, n8n, Playwright MCP, Stagehand, Appium and REST Assured show no archive
     or deprecation notice. Playwright MCP's README suggests the Playwright CLI for coding agents, so
     Phase 8.1 mentions it. Gemini CLI is left out: free individual access moved to Antigravity CLI.
2. Update the frontmatter `description` and `keywords`, the intro phase count, and add "Who This Is For". Reword
   the "cover it all in about 3 months" sentence: 13 weeks for the main plan, plus optional Python prep
   before it and a two to three week capstone after it.
3. Add the five new rows to the at-a-glance table and update the 13-week table (before Week 1, Week 7
   detour, Week 9, after Week 13).
4. Add Phases 0, 6.3, 8.1, 8.2 and 13 with explicit `{#phase-…}` anchors.
5. Expand Phases 2, 3, 5, 5.1, 6, 6.2, 7, 9, 9.1, 9.2, 9.3 and 11, using the Context tables. Add at most
   one or two short sentences per phase.
6. Extend "Where to Go Next".
7. Run the Verification checks, then open the PR with the `open-pr` skill.

## Risks

- **Page gets too long.** Twelve existing phases grow, so Step 5 caps each addition. Each new phase keeps the existing short format, and the table stays the main way
  to navigate.
- **Week 9 is overloaded.** Its goal asks for one hands-on (UI or API), with the other as a follow-up.
- **Phase 0 puts beginners off.** It is marked as skippable, and says that basics are enough to start Week 1.
- **Broken anchors.** Existing ids are untouched; every table link is checked against a heading id.
- **Tool facts go stale.** Checked in Step 1, and no prices or version numbers are added.
- **Too close to someone else's material.** Mitigated by the fresh-wording rule in Approach; Gaurav
  compares the diff with the four sources, which are not in the repo.
- **Search snippet.** The description changes slightly; it stays at 160 characters or fewer.

## Verification

Run the shell checks in Git Bash.

- `npm run typecheck`: no errors beyond any already present on `main`.
- `npm run build` passes with no new broken-link or broken-anchor warnings.
- `npm run test:seo` gives no new failure for this page.
- Description length prints 160 or less:
  `node -e "console.log(require('gray-matter').read('docs/AI/sdet-ai-roadmap.mdx').data.description.length)"`
- With `F=docs/AI/sdet-ai-roadmap.mdx`:
  - `grep -c '^## .*Phase ' $F` returns 25, matching the count in the intro.
  - `grep -oE '\{#phase-[0-9-]+\}' $F | sort -u | wc -l` returns 25.
  - `comm -23 <(git show origin/main:$F | grep -oE '\{#[a-z0-9-]+\}' | sort -u) <(grep -oE '\{#[a-z0-9-]+\}' $F | sort -u)`
    prints nothing: every original id survives, including `{#13-week-fast-track-plan}`.
  - `grep -nE '^#{3,} ' $F` and `grep -ni 'manual testing' $F` print nothing.
- The build only warns on bad anchors, so read its output for them as well as its exit code.
- On the served page (`npm run serve`), both tables and the capstone flow read well at desktop and 375px, in light and dark.

## Rollback

Revert the squash commit. It is one content file with an unchanged URL, so no redirect is needed.
