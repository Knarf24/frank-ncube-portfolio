import type { Project } from "@/lib/portfolio-types";

// EtenMall is presented as a project card that opens the deployed application;
// it has no case-study page. Every statement was checked against the private
// EtenMall repository and the live app (read-only). The repository stays
// private and is deliberately not linked. Payments are not live, so no claim
// about payments working is made here.
export const etenMall: Project = {
  title: "EtenMall",
  slug: "etenmall",
  summary:
    "An e-commerce web app that helps businesses in Zimbabwe run their own online storefronts. Merchants sign in to a dashboard to manage products, categories, variants, branch inventory and orders, and customers browse each store's products by category or search. In development: online payments are not live yet.",
  year: 2026,
  categories: ["E-commerce", "Software engineering"],
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
  featured: true,
  featuredOrder: 4,
  status: "In development",
  liveUrl: "https://app.etenmall.com",
  liveKind: "app",
  caseStudyPage: false,
  cardImage: {
    src: "/images/projects/etenmall/etenmall-sign-in.webp",
    alt: "The EtenMall sign-in page, with the EtenMall logo, a short platform introduction and the sign-in form.",
    width: 1600,
    height: 1000,
    objectPosition: "50% 50%",
  },
  caseStudy: [],
};
