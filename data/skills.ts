import type { SkillGroup } from "@/lib/portfolio-types";

export const skillGroups: SkillGroup[] = [
  { label: "Languages", skills: ["Python", "Java", "JavaScript", "HTML", "CSS"] },
  {
    label: "Web & application",
    skills: ["Next.js", "React", "REST APIs", "WebRTC", "Tailwind CSS"],
  },
  {
    label: "Backend & data",
    skills: ["PostgreSQL", "Supabase", "Redis", "Sanity CMS"],
  },
  {
    label: "AI & data systems",
    skills: ["LLM integration", "MCP servers", "TF-IDF", "Retrieval", "Prompt engineering"],
  },
  {
    label: "Cloud & development",
    skills: ["AWS", "Vercel", "Git", "GitHub", "VS Code"],
  },
];
