# CLAUDE.md

Guidance for AI coding agents working in this repository.

## Project

Sai Bhanupalla's portfolio, built with Astro (see the root `README.md`).

- `DESIGN.md`: the current visual system (Proof Sheet). Read before any UI work.
- `PRODUCT.md`: audience, purpose, principles, accessibility targets.
- `PORTFOLIO_DESIGN_SPEC.md`: the original anime/zine spec. Superseded; kept for history only.

## Installed Skills

### impeccable
- Location: `.cursor/skills/impeccable/` and `.claude/skills/impeccable/`
- Use for: designing, critiquing, auditing, and polishing frontend interfaces. Invoke with `/impeccable <command> [target]`.
- It enforces anti-AI-slop rules (no overused fonts, no gradient text, no side-stripe borders, no nested cards).

### emil-design-eng
- Location: `.agents/skills/emil-design-eng/`
- Use for: animation and interaction details.
  - Animate `transform`, `opacity`, `clip-path`; custom ease-out curves, never `ease-in` on UI.
  - Never animate keyboard-initiated actions; respect `prefers-reduced-motion`.

## Working Conventions

- Case studies live in `src/content/work/*.mdx`. Never invent metrics: use `source: pending` until a number is measured.
- Display type must use `cqi` sizing inside a `container-type: inline-size` parent and `minmax(0, 1fr)` grid columns.
- Run `npm run lint` and `npm run build` (includes `astro check`) before committing.
