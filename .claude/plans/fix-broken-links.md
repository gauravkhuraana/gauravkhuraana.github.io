---
title: Fix broken links reported by the site link checker
branch: fix/broken-links
author: claude-opus-5-5 for Gaurav
risk: medium
status: approved
approved_by: udzialMeansShare
---

## Goal

Clear the 8 "Broken" entries from the link-checker report (553 links scanned) so readers stop
hitting dead pages and the site's outbound-link health looks clean to search engines.

## Context

Link-checker report shared in chat on 2026-12-07. Where each link lives today:

| Broken link | Error | Source |
| --- | --- | --- |
| `https://newsletter.gauravkhurana.com/` | DNS: domain not found | `blog/2025-07-08-first-blog-post.mdx:34`, `src/data/siteLinks.ts:802`, `src/pages/feeds.tsx:113` (3 pages) |
| `https://gauravkhurana.com/blog/rss.xml/` | 404 | `src/pages/feeds.tsx:39` — `<Link to="/blog/rss.xml">` gets a trailing slash added because `docusaurus.config.ts` sets `trailingSlash: true`; the real feed is at `/blog/rss.xml` |
| `https://gauravkhurana.com/blog/atom.xml/` | 404 | `src/pages/feeds.tsx:62` — same cause |
| `https://amzn.to/3qsBs4o` (Mouse Pad) | redirects to 404 store page | `docs/Recommendations/recommendations.mdx:62` |
| `https://amzn.to/3qp3RIT` (Peter England wallet) | redirects to 404 store page | `docs/Recommendations/recommendations.mdx:140` |
| `https://amzn.to/3deLAZe` (Ready-made Dhoti) | redirects to 404 product | `docs/Recommendations/recommendations.mdx:158` |
| `https://www.postman.com/postman/workspace/30-days-of-postman-for-developers/` | TLS handshake failure | `docs/API/learn-api-testing.mdx:151` |
| `https://mega.nz/file/WkQnlCBI` | TLS handshake failure | `docs/Tools/best-screenshot-tools.mdx:55` |

The Postman and Mega failures are TLS errors (`ERR_SSL_VERSION_OR_CIPHER_MISMATCH`); `curl` from this
machine fails the same way for both hosts while google.com works, which points at a network/TLS filter
on the checking machine rather than dead pages. The site already has its own `/newsletter/` page
(`src/pages/newsletter.tsx`), which `siteLinks.ts:836` and `ai-tests-ai.tsx` already use.

## Approach

- **Newsletter subdomain** → point the blog post and `feeds.tsx` references to the internal
  `/newsletter/` page (the subdomain no longer resolves). In `feeds.tsx` use `to="/newsletter/"`
  without `target="_blank"`. In `siteLinks.ts`, **delete** the external "Newsletter" entry (line ~799-805)
  rather than retarget it: "Newsletter Signup" (line 836) already links to `/newsletter/`, so
  retargeting would list the same page twice on `/links/`.
- **RSS/Atom** → change `to="/blog/rss.xml"` / `to="/blog/atom.xml"` to
  `to="pathname:///blog/rss.xml"` / `pathname:///blog/atom.xml`, Docusaurus's escape hatch for
  static files, so no trailing slash is appended.
- **Amazon (3 cards)** → remove the three `ProductCard`s; the products/stores are gone. No section
  ends up empty, but "Planning a Party/Engagement/Marriage" drops to one card (Photo Booth Props),
  which is acceptable. (If Gaurav prefers replacement products, he gives the new amzn.to links and
  this plan is amended.)
- **Postman 30 Days** → no change. Gaurav confirmed on 2026-12-07 that it opens fine in his browser;
  the report entry is a TLS false positive, same as Mega.
- **Mega download** → no change; treated as a checker false positive. Gaurav to confirm it opens.

Rejected: linking the newsletter to a third-party list (no known current URL); adding a redirect for
`/blog/rss.xml/` (fixes the symptom, not the link); touching `docusaurus.config.ts` (its feed hrefs
were not reported broken).

## Scope

- `blog/2025-07-08-first-blog-post.mdx` — newsletter link → `/newsletter/`
- `src/data/siteLinks.ts` — delete the dead external newsletter entry (internal one stays)
- `src/pages/feeds.tsx` — RSS/Atom links via `pathname://`; newsletter button → `/newsletter/`
- `docs/Recommendations/recommendations.mdx` — remove 3 dead Amazon product cards
- `.claude/plans/fix-broken-links.md` — this plan

## Out of scope

- `docs/Tools/best-screenshot-tools.mdx` (Mega link left as is, see Approach).
- `docs/API/learn-api-testing.mdx` (Postman link confirmed working).
- The 78 redirects and 1 blocked link in the report.
- `static/feed-info.html`, `static/robots.txt`, `scripts/validate-feeds.js` (plain hrefs/text, not broken).
- Any change to `docusaurus.config.ts` or link-checker tooling.

## Steps

1. `blog/2025-07-08-first-blog-post.mdx:34`: replace `https://newsletter.gauravkhurana.com` with `/newsletter/`.
2. `src/data/siteLinks.ts`: delete the `{ title: 'Newsletter', ... href: 'https://newsletter.gauravkhurana.com' ... }` object.
3. `src/pages/feeds.tsx`: RSS/Atom `to` → `pathname:///blog/rss.xml` / `pathname:///blog/atom.xml`;
   newsletter button `to="/newsletter/"`, remove its `target="_blank"`.
4. `docs/Recommendations/recommendations.mdx`: delete the Mouse Pad, Peter England wallet and
   Ready-made Dhoti `ProductCard` lines (and the blank line after each).
5. Grep the repo for `newsletter.gauravkhurana.com`, `3qsBs4o`, `3qp3RIT`, `3deLAZe` → no hits outside this plan.

## Risks

- **`siteLinks.ts` is shared** (link hub, JSON-LD in `links.tsx`). Deleting one object could leave
  a syntax error or an empty group; mitigated by `npm run typecheck`/`build` and by the group still
  containing its other entries. The `/links/` page loses one card that pointed to a dead domain.
- **`pathname://` links** skip client-side routing — intended, since the XML files are static output.
  Checked after build by confirming `build/feeds/index.html` contains `href="/blog/rss.xml"` with no slash.
- Removing product cards drops 3 affiliate links; they earn nothing while 404ing.

## Verification

- `npm run typecheck` passes.
- `npm run build` passes with no broken-link errors.
- `build/feeds/index.html` contains the button anchors `href="/blog/rss.xml"` and `href="/blog/atom.xml"`,
  and `grep -c 'xml/"' build/feeds/index.html` prints 0 (the head `<link rel="alternate">` tags are absolute URLs; ignore them).
- `npm run serve`: `/newsletter/` renders the subscription form; the Newsletter button on `/feeds/` lands there.
- `build/blog/rss.xml` and `build/blog/atom.xml` exist.
- Grep in Step 6 returns no hits in content/source.
- Manual (Gaurav): Mega link opens in a normal browser; re-run the link checker after deploy
  (Postman and Mega may still show as TLS errors from the same network).

## Rollback

Revert the squash commit. All changes are link/text edits in 5 files with no data or config migration.
