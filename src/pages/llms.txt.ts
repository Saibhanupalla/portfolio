import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site, formatUpdated } from "../data/site";

export const GET: APIRoute = async ({ site: origin }) => {
  const work = (await getCollection("work")).sort((a, b) => a.data.order - b.data.order);
  const base = origin?.href.replace(/\/$/, "") ?? "";

  const projects = work
    .map((p) => {
      const proof = p.data.proof
        .filter((x) => x.source !== "pending")
        .map((x) => {
          const kinds: Record<string, string> = { gate: "eval threshold", measured: "measured", fact: "in the code" };
          const kind = kinds[x.source];
          return `  - ${x.value}: ${x.label} (${kind}${x.method ? `; ${x.method}` : ""})`;
        })
        .join("\n");
      return [
        `### ${p.data.title} (${p.data.year})`,
        `${base}/work/${p.id}`,
        "",
        p.data.summary,
        "",
        `- Kind: ${p.data.kind}`,
        `- Role: ${p.data.role}`,
        `- Stack: ${p.data.stack.join(", ")}`,
        `- Pipeline: ${p.data.pipeline.map((s) => s.label).join(" -> ")}`,
        `- Source: ${p.data.repo}`,
        ...(p.data.live ? [`- Live: ${p.data.live}`] : []),
        proof && `- Evidence:\n${proof}`,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  const body = `# ${site.name}

> ${site.description}

${site.thesis}

## Availability

${site.availability.line} (updated ${formatUpdated(site.availability.updated)}). Based in ${site.location}.
Contact: ${site.email}

## Projects

${projects}

## Links

${site.links.map((l) => `- ${l.label}: ${l.href}`).join("\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
