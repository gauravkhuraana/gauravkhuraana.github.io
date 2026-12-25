---
title: Add a free 7-Day API Testing Challenge with browser-saved progress
branch: feat/api-testing-challenge
author: claude-opus-5-6 for Gaurav
risk: medium
status: approved
approved_by: udzialmeansshare
---

## Goal

Give testers who are new to APIs a free, seven-day, hands-on path (about 20-30 minutes a day) using
Gaurav's own Bill Payment Practice API. Each day ends with something they built and a "mark day complete"
button. Day 7 points to the paid API Testing course and mentoring. For Gaurav, it is a cheap test of
whether this audience will follow a challenge and then buy.

Proposed success bar, for Gaurav to adjust: within 60 days of launch, 50 Day 1 completions, 10 Day 7
completions and at least 5 clicks to the course or mentoring from Day 7. This can only be measured once
`feat/umami-analytics` ships, so that should go live before the challenge is promoted.

## Context

- Conversation 2026-12-24: Gaurav reviewed a pitch for a paid creator app and chose to try its
  "7-Day API Testing Challenge" idea on this site first.
- Existing API pages: `docs/API/learn-api-testing.mdx`, `docs/API/postman-assertions.mdx`,
  `docs/API/HTTP-Status-Codes.mdx`. None is a day-by-day exercise path.
- Practice API: docs at https://gauravkhurana.com/practise-api, base URL
  `https://billpay-api.gauravkhurana-practice-api.workers.dev`, public demo key `demo-api-key-123`.
- Checked live on 2026-12-24 with GET requests: `/health` 200, `/v1/billers` without a key 401, unknown
  biller 404, `/v1/bills/restricted-xyz` 403, filter/sort/pagination, `/v1/simulate/status/418`,
  `X-Total-Count` and `X-RateLimit-*` headers.
- Read in the API source, not yet run live: validation 400s, duplicate-email 409, payments failing about
  10% of the time with `BANK_DECLINED`, amounts outside the biller's limits giving 400.
- The API's data is shared and editable by anyone. The seeded `biller-airtel-postpaid` is currently
  named `string`, and `user-demo-001` has been edited. Exercises cannot assert on seeded values.
- `src/pages/practice.mdx` promises "Weekly data reset", but the cron trigger is commented out in the
  API's `api/wrangler.toml`, and records from 2025 are still present.
- Every docs page already ends with the Brevo newsletter form (`src/theme/DocItem/Content/index.tsx`).
- `src/pages/cookies.tsx` says the site stores only the theme choice in local storage. Saving progress
  makes that statement incomplete.

## Approach

Eight docs pages in `docs/API/api-testing-challenge/`: an overview plus one page per day.

| Day | Topic | What the learner does |
|---|---|---|
| 1 | First requests | Call `/health`, list billers, see a 401, add the API key, read a response |
| 2 | Authentication | Same request with API key, bearer token and basic auth, then with bad credentials |
| 3 | Read and assert | Pagination, filters and sorting; first status, body and header assertions |
| 4 | Create and chain | Create own user, biller and bill; pass ids between requests with variables |
| 5 | Negative testing | Trigger 400, 401, 403, 404 and 409, and assert on the error body |
| 6 | Payment flow | Pay own bill, handle random declines, retry with `Idempotency-Key`, refund |
| 7 | Automate and share | Run the collection from the command line, write up findings, next steps |

- Each day has the same h2 sections: Goal, Steps, Assertions to write, Check your work, Go further.
- Postman is the main tool, with a curl equivalent for each key request so any tool works.
- Learners create their own data from Day 4, with unique `example.com` emails. Days 1-3 assert on status,
  structure and headers, never on seeded names. Days 4-6 must also work if started on a later date.
- A small `ChallengeProgress` component shows days completed and the "mark day complete" button. It saves
  to local storage under one key, works without JavaScript storage (falls back to in-memory), and renders
  safely during the static build.
- Completing a day calls the existing `trackEvent`, which does nothing until Umami is enabled.
- Update the cookie page to disclose the progress storage, and replace the incorrect "Weekly data reset"
  bullet with "Shared practice data that persists".
- The folder is not named `7-day-...` because Docusaurus strips leading number prefixes from paths.

Rejected:
- Accounts or synced progress: needs a backend and personal data for little benefit at this stage.
- Email-gating each day: hurts search traffic and adds friction before the idea is proven.
- A calling widget inside the page: needs a content security policy change; Postman is the skill to teach.
- One long page: weaker for search, sharing one day, and measuring where people drop off.

## Scope

- `docs/API/api-testing-challenge/_category_.json` — sidebar label and position, linked to the overview
- `docs/API/api-testing-challenge/index.mdx` — overview, setup, day list, rules for shared data
- `docs/API/api-testing-challenge/day-1-first-requests.mdx` — Day 1
- `docs/API/api-testing-challenge/day-2-authentication.mdx` — Day 2
- `docs/API/api-testing-challenge/day-3-read-and-assert.mdx` — Day 3
- `docs/API/api-testing-challenge/day-4-create-and-chain.mdx` — Day 4
- `docs/API/api-testing-challenge/day-5-negative-testing.mdx` — Day 5
- `docs/API/api-testing-challenge/day-6-payment-flow.mdx` — Day 6
- `docs/API/api-testing-challenge/day-7-automate-and-share.mdx` — Day 7
- `src/components/ChallengeProgress.tsx` — progress bar and "mark day complete" button
- `src/components/ChallengeProgress.module.css` — its styles, light and dark
- `static/img/og/api-api-testing-challenge-*-og.png` — eight social images from the existing script
- `docs/API/learn-api-testing.mdx` — one link to the challenge near the top; change "manual testing" to
  "exploratory testing" in the Pro Tips list, per the content rules
- `src/pages/practice.mdx` — link from the API card; correct the "Weekly data reset" bullet
- `src/pages/cookies.tsx` — disclose progress in "Necessary preference storage" and in the section on
  browser controls, add completion events to "Cookieless analytics", bump the last-updated date
- `src/data/siteLinks.ts` — add the challenge to the `/links` index
- `.claude/plans/feat-api-testing-challenge.md` — this plan

## Out of scope

- Daily reminder emails. Gaurav needs to create a Brevo list, form and automation first; a follow-up can
  then add that form. The existing newsletter form still appears on every page.
- Navbar and homepage changes, and Umami setup (`feat/umami-analytics` already changes
  `docusaurus.config.ts`).
- Changes to the practice API, including turning on its weekly reset.
- Certificates, leaderboards, videos and the 14-day Playwright challenge.
- The existing uncommitted `.claude/settings.json` change and the two other untracked plans. They will
  not be staged.

## Steps

1. Run every request planned for Days 1-6 against the live API, using invented `example.com` data. Record
   real status codes and correct the exercises where they differ from the source. This creates a few
   practice records in the public API; delete those that the API allows to be deleted.
2. Build `ChallengeProgress` and its styles.
3. Write `_category_.json` and the overview.
4. Write Days 1-3, then Days 4-7, using only behaviour confirmed in step 1.
5. Add the links in `learn-api-testing.mdx`, `practice.mdx` and `siteLinks.ts`; fix the reset bullet;
   update `cookies.tsx`.
6. Generate the social images with `npm run generate:og`; confirm only the eight new images and the new
   pages' `image:` fields changed.
7. Run verification, then open the PR with the `open-pr` skill.

## Risks

- **Shared API data changes or the API is down.** Learners create their own records, assertions avoid
  seeded values, and the overview starts with a `/health` check.
- **Random payment declines confuse learners.** Day 6 explains the roughly 10% decline rate up front and
  makes handling it part of the exercise.
- **Learners enter real personal data into a public API.** The overview and Day 4 warn that all records
  are public and give invented examples only.
- **Rate limit (100 requests a minute per IP).** Shared office networks may hit it; Day 3 shows the
  rate-limit headers and Day 7 adds a delay between requests.
- **CI secret scan flags the public demo credentials.** Use the exact demo values already published in
  the API's docs. If gitleaks still fails, stop and report it; do not work around the scan.
- **Stored progress breaks the static build or causes a hydration mismatch.** Read storage only in an
  effect after mount, and catch storage errors.
- **Broken links.** `onBrokenLinks: 'throw'` fails the build.
- **PR size.** Expected 11 new text files, 8 images, 4 edits and this plan, within 60 files. Keep day
  pages to about 110 lines so the total stays under the 1,500-line limit.

## Verification

Independent checks run in parallel; the build runs on its own because it is the heaviest.

- `npm run typecheck`
- `npm run test:seo`
- `npm run build`, then `npm run test:feeds:local`
- `git diff --name-only origin/main...HEAD` lists only files in Scope once committed.
- Every request in Days 1-6 has been run live and its documented status code matches.
- Day 7: build the Days 1-6 collection in the scratch folder and run
  `npx newman run <collection>.json --delay-request 700` against the live API. Put the command and result
  summary in the PR. The collection is not committed, because building it is the learner's exercise.
- In `npm run serve`: the overview and all seven days load and appear in order in the sidebar; marking
  Day 1 complete survives a reload and shows on the overview; un-marking works; no console errors.
- The challenge link works from `/practice/`, `/links/` and `/docs/API/learn-api-testing/`; `/cookies/`
  shows the new disclosure.
- At 375px wide and in dark mode: no horizontal page overflow, and the progress bar and button are readable.
- The button works by keyboard, and progress is announced as text, not by colour alone.
- Content rules on the eight new pages: h1/h2 only, no "Manual Testing", no emojis in headings; title,
  description and keywords set.

## Rollback

Revert the squash commit, but keep the `practice.mdx` reset correction, since the old text was wrong.
The revert removes the pages, component, images and links together. No redirects,
dependencies or config are involved. Any leftover progress value in a visitor's browser is unused and
harmless. If the pages have already been shared, add a redirect to `/docs/API/learn-api-testing/` in a
separate high-risk plan.
