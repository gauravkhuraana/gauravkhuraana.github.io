---
title: Rename "Practice" to "Free Tools" and add Virasat to it
branch: feat/projects-hub-virasat
author: claude-opus-5-5 for Gaurav
risk: high
status: approved
approved_by: udzialMeansShare
---

## Goal

Make the "Practice" hub read as a home for everything Gaurav has built, not only testing
playgrounds, so more visitors click it. Rename the navbar dropdown and page heading to
**Free Tools** and add **Virasat** (https://gauravkhurana.com/virasat/) as a new entry.

## Context

- Gaurav asked (chat, 2026-12-14) to add Virasat under https://gauravkhurana.com/practice/ and to
  rename "Practice" to something more general ("my creations" or similar) so people click it.
- Today the hub is `src/pages/practice.mdx` (five cards styled by `src/pages/practice.module.css`),
  linked from the navbar dropdown "Practice" in `docusaurus.config.ts` (lines ~466-500) and from
  two groups in `src/data/siteLinks.ts` (the "Practice Sites" link at ~line 78 and the `practice`
  group at ~line 662), which feed the `/links` page.
- Virasat (विरासत, "heritage") is a free, open-source browser tool (repo
  github.com/gauravkhuraana/virasat) that helps a person build and keep a list of family people,
  numbers and policies, with claim notes. Nothing is saved on the site; you export your data and
  import it later. It has sample data to explore. It is not a testing tool, which is why the
  "Practice" label no longer fits.

## Approach

- New label **Free Tools** (navbar dropdown, page title/H1, siteLinks group title). It says what
  the visitor gets and that it costs nothing, which pulls clicks better than "Projects" or
  "My Creations". Alternatives if Gaurav prefers: "Projects", "Things I Built", "My Creations".
  Swapping the word later is a find-and-replace in the four Scope files that carry the label.
- Change the `practice` group icon from 🏋️ (gym) to 🧰, since the hub now holds more than drills.
- Keep the URL `/practice/`. Changing the slug would break existing inbound links and SEO and would
  need a redirect; not worth it for a label change.
- Rewrite the hero line so it covers testing playgrounds plus everyday tools.
- Add a Virasat card (new badge "Family & Finance" with a new `badgeLegacy` style, light + dark),
  buttons "Open Virasat" and "GitHub Repo". Add Virasat to the navbar dropdown and to the
  `practice` group in `siteLinks.ts`.
- Rename the navbar first item "All Practice Sites" → "All Free Tools"; keep the testing items'
  own labels unchanged.
- Rejected: a separate "/projects" page next to Practice (splits traffic, two hubs to maintain).

## Scope

- `src/pages/practice.mdx` — new title/description/H1/hero copy, add Virasat card
- `src/pages/practice.module.css` — add `.badgeLegacy` light and dark styles
- `docusaurus.config.ts` — rename navbar dropdown label and first item, add Virasat item
- `src/data/siteLinks.ts` — rename "Practice Sites" entry and group title/blurb/icon, add Virasat link
- `src/pages/links.tsx` — meta description "practice sites" → "free tools and practice sites"
- `.claude/plans/feat-projects-hub-virasat.md` — this plan

## Out of scope

- Changing the `/practice/` URL or adding redirects.
- `src/pages/ai-tests-ai.tsx` "Practice sites" link (it points at the testing playgrounds in a
  testing context, so the old wording still fits there).
- Docs/blog posts that mention practice sites in passing.
- Any change to the Virasat app itself.

## Steps

1. In `practice.mdx`: frontmatter `title: Free Tools`, broaden `description`; keep every existing
   testing keyword and append virasat, family records, free tools; H1 "Free Tools"; hero copy covering testing playgrounds
   and everyday tools; keep "No sign-ups, no paywalls".
2. Add the Virasat card after the Migrate Laptop card, using the facts in Context only.
3. Add `.badgeLegacy` and `[data-theme='dark'] .badgeLegacy` to `practice.module.css`.
4. In `docusaurus.config.ts`: dropdown `label: 'Free Tools'`, first item `'All Free Tools'`, append
   `{ label: 'Virasat', href: 'https://gauravkhurana.com/virasat/' }`.
5. In `siteLinks.ts`: entry at ~line 78 → title "Free Tools", desc mentions testing playgrounds and
   everyday tools; `practice` group title "Free Tools", blurb updated, first link "All Free Tools",
   add Virasat link (external, tags: family, records, finance, tool); group icon 🏋️ → 🧰.
6. In `links.tsx`: change "practice sites" in `PAGE_DESCRIPTION` to "free tools and practice sites".
7. Run verification.

## Risks

- Navbar config is site-wide (hence `risk: high`): a typo breaks the build. Mitigated by
  `npm run typecheck` and `npm run build`.
- Wrong description of Virasat: the card only states what the live page shows; Gaurav reviews copy
  in the PR.
- Search/SEO: URL unchanged, so no broken links; only title text changes; old keywords kept.
- Conflict with the draft `feat/umami-analytics` plan, which also edits `docusaurus.config.ts`
  (CSP region, not the navbar). If it merges first, rebase on `origin/main` and rerun the build.

## Verification

- `npm run typecheck` passes.
- `npm run build` passes with no new broken-link warnings.
- `rg -n "Practice Sites|All Practice Sites|label: 'Practice'" src docusaurus.config.ts` shows only
  the deliberately kept hits (testing item names, `ai-tests-ai.tsx`).
- `curl -sI https://gauravkhurana.com/virasat/` and `curl -sI https://github.com/gauravkhuraana/virasat`
  both return 200 (checked 2026-12-14 while planning); card copy matches the live Virasat page.
- `badgeLegacy` is spelled the same in the mdx and css; badge text has readable contrast in light
  and dark mode.
- `npm run serve` (or dev preview): `/practice/` shows H1 "Free Tools" and six cards including
  Virasat; badge readable in light and dark mode; navbar shows "Free Tools" with Virasat in the
  dropdown; `/links/` shows the renamed group with Virasat; mobile width (375px) cards stack.

## Rollback

Revert the squash commit; no URL, data or redirect changes to undo.
