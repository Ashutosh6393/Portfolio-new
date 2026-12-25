// Site-wide profile. Placeholder content — edit freely; layout won't break.

export type SocialLink = {
  label: string;
  href: string;
};

export const profile = {
  name: "Ashutosh Verma",
  role: "AI + Full-stack Engineer",
  // Used for metadataBase / OpenGraph. Swap for the real domain.
  url: "https://ashutoshverma.dev",
  tagline:
    "AI + full-stack engineer. RAG pipelines, LLM agents and MCP servers.",
  bio: "I build AI systems that can show their work: RAG that respects document permissions, research agents that cite their sources and stop at a budget, and MCP servers. By day I'm a full-stack developer at HCLTech, working on Node.js APIs and React. Mostly Python and TypeScript, from the data model to deploy. I learn in public and believe in first principles thinking.",
  resumeUrl: "https://drive.google.com/drive/folders/1JHFOmfOWvgiIrgedExhlJTs44-DUwqiT?usp=drive_link",
  socials: [
    { label: "GitHub", href: "https://github.com/Ashutosh6393" },
    { label: "Twitter", href: "https://x.com/Ashutshv19" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ashutoshv19/" },
    { label: "Instagram", href: "https://www.instagram.com/ashutoshv.19/" },
    { label: "Email", href: "mailto:ashutoshv262@gmail.com" },
  ] satisfies SocialLink[],
};
