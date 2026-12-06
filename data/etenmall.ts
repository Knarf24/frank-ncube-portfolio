import type { Project } from "@/lib/portfolio-types";

// EtenMall's homepage card leads straight into the public demo, and it also
// has a case-study page at /projects/etenmall. Every statement was checked
// against the private EtenMall repository; the repository stays private and
// is not linked.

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
  demo: { url: etenMallDemoUrl, enabled: etenMallDemoEnabled },
  cardImage: {
    src: "/images/projects/etenmall/etenmall-storefront.webp",
    alt: "An EtenMall storefront for a fictional home-goods store: a hero with product photographs, category filters, search and a row of photographed products with prices in USD.",
    width: 1280,
    height: 1440,
    objectPosition: "50% 0%",
    caption: "Sample store with fictional data",
  },
  caseStudy: [
    {
      heading: "Problem",
      body: [
        "Businesses in Zimbabwe that want to sell online need their own storefront, plus one place to keep their products, stock across branches and orders.",
      ],
    },
    {
      heading: "The system",
      body: [
        "EtenMall gives each business its own online storefront. Merchants manage products, categories, variants, branch inventory and orders from a dashboard, and customers browse each store by category or search.",
      ],
    },
  ],
  walkthrough: {
    heading: "Product walkthrough",
    intro: "The public demo store, which uses fictional data.",
    items: [
      {
        src: "/images/projects/etenmall/etenmall-storefront.webp",
        alt: "An EtenMall storefront for a fictional home-goods store: a hero with product photographs, category filters, search and a row of photographed products with prices in USD.",
        width: 1280,
        height: 1440,
        caption:
          "A sample storefront: category filters, search and products with prices in USD.",
      },
    ],
  },
  architecture: {
    caption:
      "How the product fits together, from the merchant's dashboard to the customer's storefront and back.",
    steps: [
      "Merchant dashboard",
      "Products, categories and variants",
      "Branch inventory",
      "Storefront: browse by category or search",
      "Orders back in the dashboard",
    ],
  },
  limits: [
    "In development: online payments are not live yet.",
    "The source repository is private, so this page links only to the public demo.",
  ],
};
