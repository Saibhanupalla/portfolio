export const cv = {
  fullName: "Sai Bhanu Prakash Reddy Palla",
  summary:
    "AI engineer, B.Tech IT 2026. I build LangGraph agents, retrieval pipelines, and LLM infrastructure on hosted and self-hosted models, with evals and verification built in rather than bolted on.",
  experience: [
    {
      org: "Vialto Partners (Galaxy India OpCo Pvt. Ltd.)",
      role: "Enterprise Application Developer Intern",
      place: "Hyderabad, hybrid",
      dates: "Dec 2025 – Jun 2026",
      points: [
        "Supported the M-Files document management system: workflows, metadata, user permissions, and daily administration.",
        "Worked on enterprise SaaS application support, research, and documentation with cross-functional teams.",
      ],
    },
  ],
  education: [
    {
      org: "VNR Vignana Jyothi Institute of Engineering and Technology",
      role: "B.Tech, Information Technology",
      place: "Hyderabad",
      dates: "Graduated May 2026",
      points: [
        "CGPA 8.53 / 10.",
        "Coursework: data structures, algorithms, OOP, operating systems, DBMS.",
      ],
    },
  ],
  leadership: [
    {
      org: "ACM Student Chapter, VNRVJIET",
      role: "Creative Head",
      points: [
        "Led four volunteers producing chapter content; follower engagement rose 50%.",
        "Ran the campaign for a national coding contest (WCC) that doubled registrations.",
      ],
    },
  ],
  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "SQL", "Swift"] },
    { group: "LLMs and agents", items: ["LangGraph", "LangChain", "RAG", "pgvector", "Evals", "Ollama", "WhisperKit"] },
    { group: "Backend and infra", items: ["FastAPI", "PostgreSQL", "SQLite", "WebSockets", "JWT / RBAC", "Docker", "GitHub Actions"] },
  ],
} as const;
