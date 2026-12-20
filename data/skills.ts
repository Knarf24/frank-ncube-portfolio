import type { SkillGroup } from "@/lib/portfolio-types";

export const skillGroups: SkillGroup[] = [
  { label: "Languages", skills: ["Python", "Java", "JavaScript", "HTML", "CSS"] },
  {
    label: "Web & application",
    skills: ["Next.js", "React", "REST APIs", "Tailwind CSS"],
  },
  {
    label: "Backend & data",
    skills: ["PostgreSQL", "Supabase", "Sanity CMS"],
  },
  {
    label: "AI & data systems",
    skills: ["LLM integration", "TF-IDF", "Retrieval", "Prompt engineering"],
  },
  {
    label: "Cloud & development",
    skills: ["AWS", "Vercel", "Git", "GitHub", "VS Code"],
  },
];
