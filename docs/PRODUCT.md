# Product

## Register

brand

## Users

Hiring managers, founders, engineering leads, and potential collaborators evaluating Sai Bhanupalla for AI engineering work. They arrive skeptical and time-poor, usually from a link in an email, DM, or job application, often on mobile. The job to be done: within ~15 seconds, decide "is this person legit and interesting enough to keep reading / reach out?" The site has to answer "what do they make, how good is it, and what's it like to work with them" without making the visitor dig.

## Product Purpose

A personal portfolio that functions as proof, not a resume. The thesis is "I build AI that shows its work": every project leads with its outcome, then its evidence (CI gates, documented facts, honest pending markers), then its pipeline. Success = the visitor remembers it, believes the skill claims because the page demonstrates them, and takes one action (email, view a project, follow a link).

## Brand Personality

Confident, precise, and a little loud. A print proof sheet: bold misregistered poster type, crop marks, plate codes, and margin notes (see `DESIGN.md`). Never corporate or buzzword-y. Emotional goal: a jolt of energy from the type, then trust from the evidence.

## Anti-references

- Generic corporate / safe / forgettable portfolios: muted slate-and-white, centered hero with a stock gradient, three identical feature cards, a timeline, a contact form. Invisible by design.
- LinkedIn-as-a-website energy: dense, formal, achievement-listing, zero point of view.
- The over-used 2026 editorial-magazine look (display serif + italic + ruled columns + tiny tracked metadata) used as a default rather than a deliberate choice.
- AI-default palettes: cream/sand/beige body backgrounds, AI-purple-on-white, navy-cream-with-orange.
- Busy "look how many libraries I know" pages where every element animates on scroll.

## Design Principles

1. **The site is the portfolio.** Every interaction is an audition; craft the page to the standard of the best project on it.
2. **Show, don't list.** Demonstrate skill through the build quality, not adjectives. If a claim isn't backed by something on the page, cut it.
3. **Warmth is a choice, not a default.** Personality comes from voice, accent color, type character, and motion, never from a beige background.
4. **Commit to one strong idea per screen.** Long scroll, deliberate pacing, one dominant idea per fold. No clutter.
5. **Memorable beats safe.** Risk a little strangeness. Forgettable is the only failure mode that matters here.

## Accessibility & Inclusion

- Target WCAG 2.2 AA. Body text >= 4.5:1, large text >= 3:1; verify all text-on-color fills perceptually (white text on saturated fills).
- Full keyboard operability and visible focus states; semantic landmarks and heading order.
- `prefers-reduced-motion` honored everywhere: motion degrades to crossfade/instant, never removed entirely in a way that hides content.
- Color is never the only signal; reveal animations enhance already-visible content (never gate visibility on a transition).
