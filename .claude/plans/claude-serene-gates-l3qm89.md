---
title: Improve the prompts on the Prompt Library page (accuracy, structure, safety, output formats)
branch: claude/serene-gates-l3qm89
author: claude-opus-5-5 for Gaurav
risk: low
status: approved
approved_by: udzialmeansshare
---

## Goal

Readers of `/docs/AI/prompt-library/` get prompts that produce better first answers: technically
correct API names, clear inputs (placeholders), an explicit output format, and safety guard-rails
on the browser-agent prompts. The page order also matches its own Table of Contents.

## Context

Gaurav asked (chat, 2026-11-30) to review every prompt on the prompt library page and improve the
ones that can be better. Review of `docs/AI/prompt-library.mdx` found:

- **Wrong / outdated APIs:** Playwright locator prompt asks for `getByLocator()` (does not exist;
  it is `page.locator()`); Playwright SPA prompt pushes `page.waitForSelector()` (discouraged in
  favour of auto-waiting locators and web-first assertions); Cypress prompt suggests `cy.wait()`
  strategies (fixed waits are an anti-pattern; wait on `cy.intercept` aliases); Selenium dynamic
  prompt names `ActionChains` only (Python; Java/C# use `Actions`); website-quality prompt uses
  TTI, which Lighthouse no longer reports (use LCP, CLS and TBT as lab thresholds; INP only as a
  field/CrUX metric, since a lab run does not report it).
- **Thin prompts with no context or output format:** API Testing Integration, Mobile Testing
  Addition, Comprehensive Test Scenarios, Data-Driven Test Creation, Code Quality Analysis, Test
  Maintenance, Test Failure Analysis, Performance Optimization, README Generation, Test Plan
  Documentation. They have no placeholders for the code/stack and no "how to answer" section.
- **Test Data Generation:** "accessibility testing data (screen reader compatibility)" is not
  test data; no place to paste the form fields; no expected-result column.
- **Safety gaps in browser-agent prompts:** WhatsApp cleanup deletes chats with no "list first and
  confirm" step; Amazon purchase prompt says "fill payment details" (an agent should never type
  card number/CVV) and has odd steps ("bypass cart conflicts", "notification system").
- **Typos / small fixes:** Selenium framework prompt ("a it should", "Github", Java 11 → 17+),
  "lambdatest" casing.
- **Layout:** "Playwright TypeScript Framework Creation" sits under Browser Automation but the TOC
  lists it under Test Automation Framework Development. The TOC order is Website Quality →
  Practice Website → Skills → Usage Tips → Contributing, but the body order is Skills → Usage Tips
  → Website Quality → Practice Website → Contributing.
- **Branch name:** this session must use the harness-assigned branch `claude/serene-gates-l3qm89`,
  which is not one of the CLAUDE.md types. Code owner: please confirm this is acceptable, or say
  so and I will move the work to `content/prompt-library-improvements`.
- **Website quality prompt** has no output format (report table, severity, Unverified handling).

## Approach

- Edit prompts in place, keeping each prompt's headings, anchors and intent so TOC links and
  existing shares keep working.
- Framework-creation prompts that have YouTube videos (Selenium, REST Assured, Playwright TS):
  only fix typos/versions and add an optional "tip" line under the prompt about using a practice
  site instead of google.com (CAPTCHA/bot checks). Keep the prompt body close to what the videos show.
- Thin prompts: rewrite to a consistent pattern: role line, `[PLACEHOLDERS]` for context
  (stack, code, logs), what to check, and an **Output** section (table/checklist format).
- Locator prompts: fix the wrong API names and anti-patterns listed above.
- Browser-agent prompts: WhatsApp gets "list the matching groups first and wait for my
  confirmation before deleting anything". Amazon: keep the Rs 3500 gift card and the "SBI card"
  selection (choose the saved card only), drop "bypass cart conflicts" and the notification
  system, and make the agent stop before entering any payment details (card number, CVV, OTP)
  and hand control to the user; stop on price change, out of stock or any unexpected screen.
- Website quality prompt: replace TTI with LCP > 2.5s, CLS > 0.1, TBT > 300ms (lab), mention INP
  only as a field/CrUX metric, add an Output section (issue table with category, severity,
  evidence, status) and an "if a tool can't be run, mark Unverified" rule.
- All placeholders use `[UPPER_CASE]` square brackets, never `<...>` or `{...}`.
- Move the Playwright TS framework section under Test Automation Framework Development, and move
  the Website Quality and Practice Website sections above `## Skills` (Skills and Usage Tips
  content unchanged), so the body order matches the TOC.
- Rejected: splitting the page into several pages (bigger change, breaks links); changing the
  Skills section or SKILL.md (just added and approved separately).

## Scope

- `docs/AI/prompt-library.mdx` — improve prompt texts, fix typos, reorder two sections to match the TOC
- `.claude/plans/claude-serene-gates-l3qm89.md` — this plan

## Out of scope

- Skills section and `static/skills/**` (unchanged).
- Front matter, OG image, sidebar, other pages, new prompts or new sections.
- YouTube embeds (kept as they are).

## Steps

1. Fix typos/versions in the Selenium framework prompt; add a short practice-site tip under the
   three framework prompts.
2. Move "Playwright TypeScript Framework Creation" under Test Automation Framework Development.
3. Fix the locator prompts (Playwright, Playwright SPA, Selenium dynamic, Cypress).
4. Rewrite Test Data Generation, WhatsApp cleanup and Amazon purchase prompts with the safety steps.
5. Rewrite these 10 thin prompts to the role / context / checks / output pattern: API Testing
   Integration, Mobile Testing Addition, Comprehensive Test Scenarios, Data-Driven Test Creation,
   Code Quality Analysis, Test Maintenance, Test Failure Analysis, Performance Optimization,
   README Generation, Test Plan Documentation. Not REST API Automation Framework Creation (video
   prompt, typo fixes only) and not Framework/System Wiki Documentation (already well structured).
6. Update the website-quality prompt (metrics, Output section, Unverified rule).
7. Move the Website Quality and Practice Website sections above `## Skills`.
8. Run verification, then open a PR with the `open-pr` skill.

## Risks

- MDX parsing: `{` or `<` in new prose outside code blocks would break the build. Mitigation: all
  placeholders are `[UPPER_CASE]`; braces/angle brackets only inside fenced code blocks; the build
  catches the rest.
- Broken anchors: headings are kept verbatim, so TOC and inbound links still resolve; the build's
  broken-anchor check confirms.
- Drift from the videos: framework prompts only get typo/version fixes and a tip outside the prompt.

## Verification

- `npm run typecheck`
- `npm run build` passes with no new broken-link or broken-anchor warnings
- `grep -c 'getByLocator\|waitForSelector\|TTI' docs/AI/prompt-library.mdx` returns 0
- `grep -n 'cy.wait(' docs/AI/prompt-library.mdx` shows only alias waits (`cy.wait('@...')`)
- `grep -n '^## ' docs/AI/prompt-library.mdx` lists H2s in TOC order: Table of Contents, Test
  Automation Framework Development, Browser Automation Prompts, Framework Enhancement Prompts,
  Test Case Generation Prompts, Code Review & Quality Prompts, Debugging & Troubleshooting
  Prompts, Documentation Prompts, Website Quality Analysis Prompts, Practice Automation Website
  Builder, Skills, Usage Tips, Contributing to the Library
- `git diff --stat origin/main...HEAD` lists only the two Scope files

## Rollback

Revert the squash commit; the change is limited to one content page.
