# Design

Visual system for the Sai Bhanupalla portfolio. Direction: **Proof Sheet**. Register: brand. Black / yellow / red, all colour in OKLCH. Source of truth for tokens: `src/styles/global.css`.

## Theme

A print proof sheet for an AI engineer whose thesis is "I build AI that shows its work". The page behaves like a press proof: plates printed slightly out of register, crop marks around evidence, plate numbers and project codes as wayfinding, and margin annotations in non-photo blue. The metaphor is the argument: a proof is the stage where work is checked before it ships.

No kanji, anime art, torn paper, loaders, or carousels. Those belonged to the previous direction and were removed on purpose.

## Color

```css
--black:  oklch(0.16 0.01 80);   /* page */
--white:  oklch(0.97 0 0);       /* primary type on black */
--muted / --dim                  /* secondary text, labels */
--yellow: oklch(0.86 0.18 95);   /* plate 1, highlights, the Method drench */
--red:    /* plate 2, CTAs, underline, accent rules */
--ink:    /* text on yellow */
--blue:   oklch(0.8 0.1 228);    /* non-photo blue: annotations ONLY */
```

Rules:
- Black dominant. Yellow is the one full-section drench (Method) and the hover fill on index rows; text on yellow is `--ink`.
- Red is for large type, plates, rules, and CTAs, never small body text on yellow or black.
- Blue is reserved for "show your work" notes and pending metrics. Nothing else may use it.

## Typography

- **Archivo Variable** for everything set in sans. The width axis (62–125%) is the kinetic tool: display at 900 weight / 125% stretch, uppercase; the hero name squeezes toward 70% as it scrolls out; index titles widen on hover.
- **JetBrains Mono Variable** for labels, codes (TC-01), plate numbers, and notes.
- Display sizes use container query units (`cqi`) with `min()` caps so they can never overflow their container. Grids holding display type use `minmax(0, 1fr)`.

## Primitives

- `PlateText`: key text plus two `aria-hidden` plate copies (yellow, red) with a small residual offset. They register in on load and drift apart slightly on scroll exit (scroll-driven, `@supports`-gated).
- `.crops`: corner crop marks around evidence blocks.
- `.plate-head`: section header with index letter/number, title, and right-hand meta, on a hairline rule.
- `ColorBar`: registration mark, swatches, and "PLATE xx / label" footer strip.
- `.note`: dashed blue margin note, hidden until `html[data-proof="on"]`.
- `ProofStrip`: metrics labelled CI gate / Documented / Pending measurement. Pending items are dashed and blue, never invented.
- `StepThrough` (React island): pipeline rail with roving tabindex, arrow/Home/End keys, live region panel.

## Motion

- Curves: `--ease-out cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out cubic-bezier(0.77, 0, 0.175, 1)`. No bounce.
- Page transitions: native cross-document View Transitions; project titles morph between index and case study via `view-transition-name`.
- Scroll effects use CSS scroll-driven animations only, no JS scroll listeners.
- Every effect sits inside `prefers-reduced-motion: no-preference`; reduced motion shows the final state.
- Motion must carry meaning (registration, progress, focus). No decorative scroll reveals.

## Content rules

- Every claim links to the project that proves it.
- Numbers state their source. Unmeasured numbers are shown as pending, not estimated.
