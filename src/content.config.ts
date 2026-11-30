import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    code: z.string().regex(/^[A-Z]{2}-\d{2}$/),
    order: z.number().int(),
    year: z.string(),
    role: z.string(),
    kind: z.string(),
    outcome: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    repo: z.url(),
    live: z.url().optional(),
    draft: z.boolean().default(false),
    draftNote: z.string().optional(),
    proof: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
        // gate: a pass/fail threshold the project's evals enforce. measured: a recorded run, described in `method`.
        // fact: true by construction in the code. pending: not measured yet.
        source: z.enum(["gate", "measured", "fact", "pending"]),
        method: z.string().optional(),
      }),
    ),
    shots: z
      .array(
        z.object({
          src: image(),
          alt: z.string(),
          caption: z.string(),
        }),
      )
      .default([]),
    pipeline: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
        detail: z.string(),
        note: z.string().optional(),
      }),
    ),
  }),
});

export const collections = { work };
