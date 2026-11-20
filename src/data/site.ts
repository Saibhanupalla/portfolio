export const site = {
  name: "Sai Bhanupalla",
  short: "SB",
  role: "AI Engineer",
  thesis: "I build AI that shows its work.",
  description:
    "Sai Bhanupalla is an AI engineer building grounded, verifiable, local-first AI systems: RAG pipelines, LLM gateways, voice agents, and eval-gated products.",
  location: "India",
  availability: {
    open: true,
    line: "Open to AI engineering roles and collaborations",
    updated: "2026-11",
  },
  email: "saibhanupalla564@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/Saibhanupalla", handle: "@Saibhanupalla" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/saibhanu-palla/", handle: "/in/saibhanu-palla" },
    { label: "X", href: "https://x.com/saibhanupalla", handle: "@saibhanupalla" },
  ],
} as const;

export function formatUpdated(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
