import type { Project } from "@/lib/portfolio-types";

// EtenMall is presented like the other live apps: its card leads straight into
// the product (no case-study page). Every statement was checked against the
// private EtenMall repository; the repository stays private and is not linked.

// The public demo entry (app.etenmall.com/demo, EtenMall PR #82) is live and
// verified. Set to false to show "Coming soon" and disable the button again.
export const etenMallDemoEnabled = true;
export const etenMallDemoUrl = "https://app.etenmall.com/demo";

export const etenMall: Project = {
  title: "EtenMall",
  slug: "etenmall",
  summary:
    "An e-commerce web app that helps businesses in Zimbabwe run their own online storefronts. Merchants manage products, categories, variants, branch inventory and orders from a dashboard, and customers browse each store by category or search. In development: online payments are not live yet.",
  year: 2026,
  categories: ["E-commerce", "Software engineering"],
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
  featured: true,
  featuredOrder: 4,
  status: "In development",
  caseStudyPage: false,
  demo: { url: etenMallDemoUrl, enabled: etenMallDemoEnabled },
  cardImage: {
    src: "/images/projects/etenmall/etenmall-storefront.webp",
    alt: "An EtenMall storefront for a fictional home-goods store: a hero with product photographs, category filters, search and a row of photographed products with prices in USD.",
    width: 1280,
    height: 1440,
    objectPosition: "50% 0%",
    caption: "Sample store with fictional data",
  },
  caseStudy: [],
};
