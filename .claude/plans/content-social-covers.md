---
title: Use 15 new playlist covers as link previews on their matching pages
branch: content/social-covers
author: claude-opus-5-6 for Gaurav
risk: medium
status: approved
approved_by: udzialMeansShare
---

## Goal

When Gaurav shares a link to a course or series page, the preview shows the cover he designed for that
playlist, with his photo and headline, instead of a plain gradient card with the page title.

## Context

- Request in chat (2026-12-25): put the new AI A to Z and playlist thumbnails in one folder, use them where they
  fit, and keep the existing images where those are fine.
- Every docs page already sets `image:` in its frontmatter, pointing to a generated card in `static/img/og/`
  (`scripts/generate-og-images.mjs`).
- The channel's playlists page was checked on 2026-12-25. Of the 20 playlists it returned, 17 have a cover in the
  new house style. 15 of them are used here. Gaurav chose to keep the current card on the Agentic AI page, so
  "AI for Test Automation" is not used, and Schengen Visa has no matching page.

| Cover on YouTube            | Page                                                  | New file in `static/img/covers/`  |
| --------------------------- | ----------------------------------------------------- | --------------------------------- |
| AI, Simplified (A to Z)     | `docs/AI/ai-a-to-z.mdx`                               | `ai-a-to-z-cover.png`             |
| GitHub Copilot              | `docs/AI/github-copilot.mdx`                          | `github-copilot-cover.png`        |
| GH-600 Made Simple          | `docs/AI/gh-600-agentic-ai.mdx`                       | `gh-600-cover.png`                |
| Microsoft Foundry           | `docs/AI/microsoft-foundry.mdx`                       | `microsoft-foundry-cover.png`     |
| Azure AI Fundamentals       | `docs/AI/azure-ai-900.mdx`                            | `azure-ai-900-cover.png`          |
| AI Browser Automation       | `docs/AI/ai-browser-automation.mdx`                   | `ai-browser-automation-cover.png` |
| AI, Models, Agents & Tools  | `docs/AI/ai-models-concepts.mdx`                      | `ai-models-agents-tools-cover.png`|
| Azure DevOps for Testers    | `docs/AzureDevOps/azure-devops-complete-series.mdx`   | `azure-devops-cover.png`          |
| Selenium to Pipeline        | `docs/Automation/automation-basics-series.mdx`        | `selenium-to-pipeline-cover.png`  |
| Browser Superpowers         | `docs/Automation/browser-extensions.mdx`              | `browser-extensions-cover.png`    |
| Free Tools I Use Daily      | `docs/Tools/windows-best-software.mdx`                | `free-windows-tools-cover.png`    |
| Free Screenshot Tools       | `docs/Tools/best-screenshot-tools.mdx`                | `screenshot-tools-cover.png`      |
| Grow Your Testing Career    | `docs/IndustryInsights/career-tips.mdx`               | `testing-career-cover.png`        |
| Tips From 130+ Testers      | `docs/Testing/testing-tips-collection.mdx`            | `testing-tips-cover.png`          |
| Git Tips for Testers        | `docs/Git/git-commands.mdx`                           | `git-tips-cover.png`              |

- `ai-browser-automation.mdx` links to playlist `PLUlzmYT8n_5txvROIk7AAgkqcimUkMnBk`, which is now
  "AI, Models / Agents & Tools". All 6 videos of the actual "AI Browser Automation" playlist
  (`PLBVKOZFDVqZ8`) are on this page or on its `content/december-videos` version.

- The 1280x720 originals are in Gaurav's `Downloads` folder. All 15 were found and compared with the live covers on
  2026-12-25. 13 match. For AI A to Z and Browser Extensions the newest file has the same wording as the live
  cover with slightly different spacing; the newest file is used.

| New file                          | Original in `Downloads`                         |
| --------------------------------- | ----------------------------------------------- |
| `ai-a-to-z-cover.png`             | `AIAtoZ-Playlist-Thumbnail-v3.png`              |
| `github-copilot-cover.png`        | `Playlist-GitHubCopilot-Thumbnail.png`          |
| `gh-600-cover.png`                | `Playlist-GH600-Thumbnail.png`                  |
| `microsoft-foundry-cover.png`     | `Playlist-MicrosoftFoundry-Thumbnail.png`       |
| `azure-ai-900-cover.png`          | `Playlist-AzureAIFundamentals-Thumbnail.png`    |
| `ai-browser-automation-cover.png` | `Playlist-AIBrowserAutomation-Thumbnail.png`    |
| `ai-models-agents-tools-cover.png`| `Playlist-AIAgentsTools-Thumbnail-v2.png`       |
| `azure-devops-cover.png`          | `Playlist-AzureDevOps-Thumbnail.png`            |
| `selenium-to-pipeline-cover.png`  | `Playlist-SeleniumToPipeline-Thumbnail.png`     |
| `browser-extensions-cover.png`    | `Playlist-BrowserExtensions-Thumbnail-v4.png`   |
| `free-windows-tools-cover.png`    | `Playlist-FreeWindowsTools-Thumbnail.png`       |
| `screenshot-tools-cover.png`      | `Playlist-FreeScreenshotTools-Thumbnail.png`    |
| `testing-career-cover.png`        | `Playlist-CareerAdvice-Thumbnail.png`           |
| `testing-tips-cover.png`          | `Playlist-TestingTips-Thumbnail.png`            |
| `git-tips-cover.png`              | `Playlist-GitTips-Thumbnail.png`                |

## Approach

- **Separate folder** `static/img/covers/`. `generate-og-images.mjs` writes only to `static/img/og/` and leaves an
  existing `image:` field alone, so even `generate:og:force` cannot overwrite the covers.
- **Fit without cropping.** Covers are 16:9, but the site declares 1200x630 for every preview. Scale each cover to
  1120x630, align it right, and extend the cream background 80px on the left. Fill those 80px by
  mirroring the cover's own left edge, so the dot pattern continues. Save as a 256-colour PNG. A trial run on all
  15 kept the text and photo clear and gave files of about 170 KB.
- **One line per page**: only `image:` changes, plus the playlist link on the AI Browser Automation page.
- Rejected: cropping to 1200x630, because it pushes `gauravkhurana.com` to the bottom edge.
- Rejected: upscaling the 854x480 YouTube copies, because the text would look soft.
- Rejected: overwriting the files in `static/img/og/`, because `--force` would replace them, and an unchanged image
  URL is more likely to keep showing a cached old preview.
- Rejected: per-episode previews for AI A to Z. A page has one preview image, and `#section` links share it.

## Scope

- `static/img/covers/ai-a-to-z-cover.png` — new cover (created)
- `static/img/covers/github-copilot-cover.png` — new cover (created)
- `static/img/covers/gh-600-cover.png` — new cover (created)
- `static/img/covers/microsoft-foundry-cover.png` — new cover (created)
- `static/img/covers/azure-ai-900-cover.png` — new cover (created)
- `static/img/covers/ai-browser-automation-cover.png` — new cover (created)
- `static/img/covers/ai-models-agents-tools-cover.png` — new cover (created)
- `static/img/covers/azure-devops-cover.png` — new cover (created)
- `static/img/covers/selenium-to-pipeline-cover.png` — new cover (created)
- `static/img/covers/browser-extensions-cover.png` — new cover (created)
- `static/img/covers/free-windows-tools-cover.png` — new cover (created)
- `static/img/covers/screenshot-tools-cover.png` — new cover (created)
- `static/img/covers/testing-career-cover.png` — new cover (created)
- `static/img/covers/testing-tips-cover.png` — new cover (created)
- `static/img/covers/git-tips-cover.png` — new cover (created)
- `docs/AI/ai-a-to-z.mdx` — `image:` only
- `docs/AI/github-copilot.mdx` — `image:` only
- `docs/AI/gh-600-agentic-ai.mdx` — `image:` only
- `docs/AI/microsoft-foundry.mdx` — `image:` only
- `docs/AI/azure-ai-900.mdx` — `image:` only
- `docs/AI/ai-browser-automation.mdx` — `image:` and the playlist link
- `docs/AI/ai-models-concepts.mdx` — `image:` only
- `docs/AzureDevOps/azure-devops-complete-series.mdx` — `image:` only
- `docs/Automation/automation-basics-series.mdx` — `image:` only
- `docs/Automation/browser-extensions.mdx` — `image:` only
- `docs/Tools/windows-best-software.mdx` — `image:` only
- `docs/Tools/best-screenshot-tools.mdx` — `image:` only
- `docs/IndustryInsights/career-tips.mdx` — `image:` only
- `docs/Testing/testing-tips-collection.mdx` — `image:` only
- `docs/Git/git-commands.mdx` — `image:` only
- `.claude/plans/content-social-covers.md` — this plan

## Out of scope

- All other pages keep their existing card, including Agentic AI, individual tools, testing topics and self-mastery.
- New covers, for a later plan once Gaurav has agreed the text on each: site default (Home, Courses, Links,
  Practice, category pages), API Testing, Learn Automation, Playwright, AI Roadmap for SDETs, Claude,
  Mentorship and Resume, About.
- The "AI for Test Automation" and Schengen Visa covers.
- Deleting the 15 replaced cards in `static/img/og/`. Keeping them makes rollback simple.
- Changing any cover's text or design, or changing anything on YouTube.

## Steps

1. Wait for `content/december-videos` to merge, then bring this branch up to date with `origin/main`.
2. Get the 15 originals listed in Context. If one is missing or its text differs from the live cover, stop and ask.
3. Create the 15 files in `static/img/covers/` at 1200x630 as described in Approach. Look at every result.
4. Change `image:` on the 15 pages to `/img/covers/<file>` using the table in Context.
5. On `ai-browser-automation.mdx`, point the playlist link to
   `https://www.youtube.com/playlist?list=PLBVKOZFDVqZ8` and label it "AI Browser Automation".
6. Run Verification, then open the PR with the `open-pr` skill.

## Risks

- **Merge conflicts**: `content/december-videos` edits four of these pages, including the frontmatter of
  `ai-a-to-z.mdx`. Merging it first avoids this.
- **Old previews stay visible**: LinkedIn, WhatsApp and others cache previews. New file names help, but links that
  were already shared may keep the old card. After deploy, refresh key links in LinkedIn's Post Inspector.
- **Wrong cover on a page**: a mistyped path gives a broken preview without failing the build, because Docusaurus
  does not check `image:` paths. Verification compares every built page with the table and checks the file exists.
- **File size**: covers contain a photo, so they are larger than the current cards (37-91 KB). Keep each under
  300 KB. They load only for link previews, not when someone opens the page.

## Verification

- `npm run typecheck`
- `npm run test:seo`
- `npm run build`
- 15 covers, all 1200x630 and under 300 KB:
  `node -e "const s=require('sharp'),fs=require('fs'),d='static/img/covers/';const f=fs.readdirSync(d);console.log(f.length);f.forEach(async x=>{const m=await s(d+x).metadata();console.log(x,m.width,m.height,fs.statSync(d+x).size)})"`
- For each of the 15 pages, `og:image` and `twitter:image` in the built HTML match the table, and the file they
  name exists in `build/img/covers/`.
- `npm run generate:og:preview` lists no new images for these pages.
- After committing, `git diff --name-only origin/main...HEAD` lists only files in Scope.
- After deploy: check AI A to Z, GitHub Copilot and Azure DevOps in LinkedIn's Post Inspector, and send one link to
  yourself on WhatsApp.

## Rollback

Revert the squash commit. The 15 pages go back to their old cards, which are still in `static/img/og/`. Previews
may take time to change back because of the same caching.
