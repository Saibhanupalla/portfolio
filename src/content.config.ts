import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const work = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/work" }),
  schema: z.object({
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
    draft: z.boolean().default(false),
    proof: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
        // gate: a CI threshold the build enforces. fact: documented in the repo. pending: needs a measured number.
        source: z.enum(["gate", "fact", "pending"]),
      }),
    ),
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
