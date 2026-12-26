---
title: New default link preview, and links to the About page from the home page
branch: content/site-default-cover
author: claude-opus-5-6 for Gaurav
risk: high
status: approved
approved_by: udzialMeansShare
---

## Goal

Pages without their own preview image share a cover in the same style as the new playlist covers. Visitors on the
home page can also reach the About page in one click, so they can see who Gaurav is.

## Context

- Follow-up to PR #37, which gave 15 pages their playlist covers. Gaurav agreed the text of this cover in chat on
  2026-12-26: "Testing, Automation & AI", "FREE TUTORIALS", "Learn it. Use it at work.", photo, blue circle.
- The site default is `img/og/default-og.png`, set in `docusaurus.config.ts` (`themeConfig.image`). Home, Courses,
  Links, Practice and the category pages use it.
- `src/pages/about.tsx` and `src/pages/memes.tsx` set their own `og:image` to `img/gauravkhurana.png`, a 339x396
  photo that is the wrong shape for a 1200x630 preview.
- Gaurav asked in chat for a link to `/about/` on the home page. Today neither the home page body, the top menu nor
  the footer links to it.
- The highlight cards on the home page are laid out three per row on desktop. There are five, so the sixth slot is
  empty.
- Risk is `high` only because the repo requires it for any change to `docusaurus.config.ts`.

## Approach

- **Default cover**: add the finished 1200x630 image to `static/img/covers/` and point `themeConfig.image` to it.
- **About and Memes**: remove their own `og:image` line, so both use the site default.
- **Home page, top banner**: add a third button, "About Me", next to "Book 1:1 Mentorship" in the same outlined
  style, and make the photo link to `/about/` too.
- **Home page, cards**: add a sixth highlight card in the empty slot. Title "About Gaurav", text "Conference talks,
  hackathon wins, recognition and certifications.", button "Know More", link `/about/`.
- Both home page links use the existing `data-analytics-*` attributes, so clicks can be compared.
- Rejected: adding About to the top menu. It is already full; at 1280px "Start Here" and the site name do not fit on
  one line.
- Rejected: overwriting `static/img/og/default-og.png`, because `scripts/generate-default-og.mjs` would replace it.

## Scope

- `static/img/covers/site-default-cover.png` — new default cover (created)
- `docusaurus.config.ts` — `themeConfig.image` and the comment above it only
- `src/pages/about.tsx` — remove the `og:image` line
- `src/pages/memes.tsx` — remove the `og:image` line
- `src/pages/index.tsx` — "About Me" button, linked photo, sixth highlight card
- `src/pages/index.module.css` — focus and hover style for the linked photo
- `.claude/plans/content-site-default-cover.md` — this plan

## Out of scope

- Any page that already has its own cover or card.
- The content of the About page, the top menu and the footer.
- The "15+ years" wording on the home page and in the site description. The About page says "16+".
- The broken `#selenium-framework-with-agentic-ai` link on the Selenium page.
- Further covers (API Testing, Learn Automation, Playwright and others).

## Steps

1. Add `site-default-cover.png` (1200x630, under 300 KB).
2. Point `themeConfig.image` to `img/covers/site-default-cover.png` and update the comment above it.
3. Remove the `og:image` line from `about.tsx` and `memes.tsx`.
4. In `index.tsx`, add the "About Me" button, link the photo and add the sixth card. Add the photo's focus style.
5. Run Verification, then open the PR with the `open-pr` skill, with desktop and phone screenshots of the home page
   shared with Gaurav.

## Risks

- **Config change affects every page**: only one value changes. Verification checks pages that use the default and
  pages that have their own image.
- **Banner gets crowded on phones**: three buttons may wrap onto more lines. The button row already wraps; check at
  360px and 390px wide that nothing overflows.
- **Accessibility**: the linked photo needs a clear label ("About Gaurav Khurana") and a visible keyboard focus ring.
- **Old previews stay visible**: LinkedIn and WhatsApp cache previews. Refresh the home page link in LinkedIn's Post
  Inspector after deploy.

## Verification

- `npm run typecheck`
- `npm run test:seo`
- `npm run build`
- In the built HTML, `og:image` and `twitter:image` are the new cover, once each, on Home, Courses, Links, Practice,
  About, Memes and `/docs/category/ai/`.
- `/docs/AI/ai-a-to-z/` still uses its playlist cover and `/docs/AI/agentic-ai/` still uses its existing card.
- The home page shows six cards in two full rows at 1280px, and has no sideways scrolling at 360px and 390px, in
  light and dark mode.
- The photo, the "About Me" button and the new card all open `/about/`, and each can be reached with the keyboard.
- After committing, `git diff --name-only origin/main...HEAD` lists only files in Scope.

## Rollback

Revert the squash commit. The previous default image stays in `static/img/og/default-og.png`, so previews go back to
it, and the home page returns to five cards and two buttons.
