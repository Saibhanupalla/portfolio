# Changelog

All notable changes to this portfolio, newest first. Dates are commit dates. Short hashes link each entry to the commit.

## 2026-11-30

### Added

- Optional `live` URL on case studies, shown beside the GitHub link and in `llms.txt`. The AI News Agent now links to its live site, ai-news-agent-5ad.pages.dev. (6a83185)
- Vercel Analytics on every page. It records data only once enabled in the Vercel dashboard. (6a83185)
- `/cv`: a printable CV page built from the résumé, without a phone number, with a "Print or save as PDF" button and linked in the nav. (9f48b75)
- A "measured" proof source with a method note, alongside "Eval gate", "In the code" and "Pending measurement". (9f48b75)
- A Captures section on case studies, with two real screenshots of the News Agent site. (9f48b75)

### Changed

- **Code Debugging Assistant.** Published the live repair benchmark and removed the draft banner: verified fixes went from 7 of 45 to 35 of 45 after fixing citation, patch-format, lint and timeout bugs, and 30 of those 35 pass the hidden tests.
- **Domain.** The site moved to saibhanu.vercel.app; canonical URLs, sitemap, robots.txt and social cards use it.
- **Talecraft.** The CI eval job now runs after the pgvector fix (retrieval 13/15, intents 17/18 on CI models), with the flaky intent gate disclosed. Corrected the "hide behind the barrels" miss description.
- **AI News Agent.** Corrected the publish-time range (06:39–15:06 IST) and the Nov 29 funnel, and reported the clustering and Gemini retry fixes: the biggest story fell from 81 sources to 4.
- **AI Gateway.** The case study now reports the fixes made in the gateway repo: added latency fell from 513 ms to 9 ms at p95, and masking now fails closed.
- **Talecraft.** Published its first recorded eval scores, from local runs:
  - retrieval: 15/15 plot points in the top 5, using bge-m3;
  - intents: 16/18;
  - canon: 6/6, and state: 24/24.

  Removed the unmeasured "< 2.5 s" latency claim, and noted that the CI eval job has never finished. (292f09b)
- **LocalFlow.** Published release-to-text latency measured on an Apple M5: 1.2 s median for 3.6 s of speech, 2.5 s for 16 s. The 71 s cold model load is called out. (292f09b)
- **AI Gateway.** Published the latency the gateway adds per request: 513 ms at p95, against a mock provider. About 95% of it comes from rebuilding the Presidio analyzer on every request. (2c10205, d48d275)
- **Claims audit.** Checked every case-study claim against each project's source code. (9f48b75)
  - **AI Gateway:** corrected the model count (9, not 11), the auth description, and the redaction failure mode (it fails open).
  - **Code Debugging Assistant:** rewrote the case study for the Sep 2026 rebuild.
  - **AI News Agent:** replaced unmeasured cost and publish-time claims with its GitHub Actions run history (88 editions, 89 of 101 runs succeeded), and documented the clustering bug found in the archive.
- The Debugging Assistant draft banner no longer says the rebuild is unpushed. (6a83185)

### Fixed

- **Home page canonical URL.** It pointed to `/index` instead of `/`, which also affected the Open Graph URL.
- **Mobile overflow at 434 px.** The pipeline step-through rail and the case-study pager titles no longer push the page wider than the screen. (9f48b75)
- **Hero underline.** It drew only partway because of `non-scaling-stroke` with a dash array; it now uses a clip-path reveal. (9f48b75)
- **Printed CV.** Dates no longer get clipped. (9f48b75)

## 2026-11-20

### Changed

- **Migrated from a Vite single-page app to Astro, with React islands.** (e162383)
  - Static output, clean URLs, prefetch, MDX, sitemap, and the Vercel preset.
  - Removed the old React components and the AI-generated project art.

### Added

- **Proof Sheet redesign.** (86fa967)
  - Type and colour: Archivo variable and JetBrains Mono type, OKLCH colour tokens, plate-print misregistration and crop marks.
  - Plate numbers and project codes such as TC-01 replace the kanji.
  - Home page: kinetic hero, a scannable work index, a yellow Method section with evidence links, About, and Contact with copy-to-clipboard.
  - Case studies as an MDX collection with sourced proof metrics, an accessible pipeline step-through, and view transitions.
  - A "show your work" annotation toggle, a 404 page, JSON-LD, `llms.txt`, `robots.txt`, a sitemap, and a new Open Graph image.
- Docs describing the Proof Sheet system and the Astro setup. (4f96e2b)

## 2026-09-02

### Changed

- Refreshed the work carousel with current projects, aligned the hero and About copy with a LangGraph and RAG focus, and added design docs. (3487341)

## 2026-06-27

### Fixed

- **Full-site audit pass.** (bac7a90)
  - Kanji font subset, cutting the build from 25 MB to 2.2 MB.
  - Carousel ARIA pattern, live announcements and a pause control.
  - Focus trap in the mobile nav, and a canonical URL.
  - Reduced-motion site reveal, responsive carousel height, email wrapping, and an Open Graph JPEG.

## 2026-06-23

### Added

- Open Graph and Twitter social previews. (c3f2d3c)

### Fixed

- External links opening two tabs, and an incorrect LinkedIn URL. (881480b)
- Restored the spacing between page sections after the interactive section was removed. (a7bb1fe)

## 2026-06-20

### Added

- **Initial site:** Vite, React and TypeScript. (db9c2b2)
- **Design system:** tokens and global styles. (9ccff3e)
- **Motion:** easing constants and a reduced-motion hook. (1d6cb98)
- **Project data:** case-study data and optimised images. (1d6cb98)
- **Loader and page transitions:** a loader sequence and a torn-paper transition overlay. (6f11b4a)
- **App shell:** nav with an accessible mobile menu, hero, swipeable work carousel, About, and Contact. (2399597)
- **README and contact:** a README with the live URL, and real contact links. (51ed3bf, ed46a70, 58b532f)
