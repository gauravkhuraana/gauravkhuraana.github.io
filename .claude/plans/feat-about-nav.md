---
title: Link /about/ from the navbar and footer, and ship the /about/ updates that missed PR #24
branch: feat/about-nav
author: claude-opus-5-5 for Gaurav
risk: high
status: approved
approved_by: udzialmeansshare
---

## Goal

Make `/about/` easy to find. Today the only link to it is one entry on `/links/`. Add an "About Me"
link to the navbar and the footer so visitors, organisers and recruiters can reach the page from
anywhere on the site. In the same PR, ship the `/about/` updates Gaurav asked for that were pushed
after PR #24 had already merged, so they never reached `main`.

## Context

- PR #24 (`content/about-achievements`, plan `.claude/plans/content-about-achievements.md`) merged at
  2026-10-19 12:29 UTC with head `3a1c05f`. Commit `8893b8e` was pushed to that branch at 13:11 UTC,
  after the merge, so it is not on `main`. It contains Gaurav's requested changes from chat on
  2026-10-19:
  - Tester of the Year 2022 shown as a highlight banner under the stats.
  - International conferences (TestMu Conf, Breakpoint, Automation Guild, AutomationSTAR) listed
    first, each with an "International" badge.
  - A Courses section with nine tiles (the same nine courses as `/courses/`), each linking to its course.
  - GH-300 (GitHub Copilot) added to Certifications.
  - The hero intro rewritten from Gaurav's own bio text (16+ years; the telecom and insurance line removed).
  It was cherry-picked onto this branch as `0a3dd12`. It touches only `src/pages/about.tsx`,
  `src/pages/about.module.css` and `src/data/achievements.ts`. It already passed `npm run typecheck`,
  `npm run build` and a browser check at desktop and 375 px, light and dark, on 2026-10-19.
- Navigation lives in `docusaurus.config.ts`:
  - Navbar: the right-hand "Connect" dropdown (about line 497) holds Mentorship, YouTube, All Links and
    Contact.
  - Footer: the "Connect With Me" column (about line 564).
- Gaurav chose "Navbar and footer" in chat on 2026-11-28.

## Approach

- Navbar: add `{to: '/about/', label: 'About Me'}` as the **first** item of the existing "Connect"
  dropdown. The navbar already has eight top-level items, and a new top-level item would crowd it on
  laptop widths. "About Me" next to Mentorship and Contact is where people look for it.
- Footer: add `{label: 'About Me', to: '/about/'}` as the first item of the "Connect With Me" column.
- No other config keys change. `onBrokenLinks: 'throw'` validates both links at build time.
- Rejected:
  - A new top-level navbar item. It crowds the bar and pushes items into the mobile menu earlier.
    It is easy to promote later if Gaurav wants it more prominent.
  - Linking from the homepage hero. That is a separate content decision about `src/pages/index.tsx`,
    so it is not part of this plan.

## Scope

- `docusaurus.config.ts`: two new link items (navbar Connect dropdown, footer Connect With Me column)
- `src/pages/about.tsx`: carried-over commit `8893b8e` (highlight banner, International badge, courses, intro)
- `src/pages/about.module.css`: carried-over styles for the highlight banner and badges
- `src/data/achievements.ts`: carried-over talk order, `featuredRecognition`, `courses`, GH-300
- `.claude/plans/feat-about-nav.md`: this plan

## Out of scope

- Any other navbar or footer change, including reordering or renaming existing items.
- Homepage changes, and any change to `/courses/` or `/links/`.
- New content on `/about/` beyond the carried-over commit.

## Steps

1. Cherry-pick `8893b8e` onto `feat/about-nav` (done before this plan was written: `0a3dd12`, no conflicts).
2. In `docusaurus.config.ts`, add "About Me" as the first item of the navbar "Connect" dropdown.
3. In `docusaurus.config.ts`, add "About Me" as the first item of the footer "Connect With Me" column.
4. Run the checks in Verification.
5. Open the PR with the `open-pr` skill.

## Risks

- **Build break from a config typo.** `docusaurus.config.ts` is used by every page. Mitigation: only two
  object literals are added, and `npm run typecheck` plus `npm run build` must pass.
- **Broken link.** Mitigation: `/about/` exists on `main`, and `onBrokenLinks: 'throw'` fails the build
  if it does not resolve.
- **Mobile menu.** Mitigation: a dropdown item does not change the top bar's width. Check the mobile
  sidebar menu shows "About Me" under Connect.
- **Carried-over commit.** Mitigation: it is the exact commit reviewed and tested on 2026-10-19, and it
  touches only the three `/about/` files.

## Verification

- `npm run typecheck` passes.
- `npm run build` passes, with no new broken-link errors.
- `(Select-String -Path build/index.html -Pattern 'href="/about/"' -AllMatches).Matches.Count` is 2
  (the navbar link and the footer link on the homepage).
- `Test-Path build/about/index.html` is True.
- `(Select-String -Path build/about/index.html -Pattern '<h1' -AllMatches).Matches.Count` is 1.
- `git diff --stat origin/main...HEAD` lists only the files in Scope.
- In the browser preview (`npm run serve`, then open `http://localhost:3000/`):
  - At desktop width, Connect → About Me opens `/about/`.
  - At 375 px, the mobile menu shows About Me under Connect.
  - The footer shows About Me under Connect With Me.
  - `/about/` shows the Tester of the Year banner, the International badges, nine course tiles and GH-300.

## Rollback

Run `git revert <squash-sha>` on a new `fix/` branch and merge it through a PR. That removes both links
and also returns `/about/` to the version merged in PR #24. If only the links need to go, remove the two
items from `docusaurus.config.ts` in that PR instead. No data, redirects or URLs change.
