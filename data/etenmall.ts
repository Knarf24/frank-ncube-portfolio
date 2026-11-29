import type { Project } from "@/lib/portfolio-types";

// Every statement below was checked against the private EtenMall repository
// (README, architecture notes, migrations and source) in read-only mode. The
// repository stays private and is deliberately not linked. No customers,
// usage figures or launch claims are made: EtenMall is in development and
// online payments are not live.

// The public read-only demo is built (EtenMall PR #82) but not yet deployed or
// configured. While false, "Try live demo" shows "Coming soon" and is
// disabled. Set to true only once the demo works at the URL below.
export const etenMallDemoEnabled = false;
export const etenMallDemoUrl = "https://app.etenmall.com";

export const etenMall: Project = {
  title: "EtenMall",
  slug: "etenmall",
  summary:
    "A multi-tenant e-commerce platform I am developing to help businesses in Zimbabwe run their own online storefronts and manage products, stock and orders from one dashboard. It is in development: it has not launched commercially, and online payments are not live.",
  year: 2026,
  categories: ["E-commerce", "Software engineering"],
  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
  featured: true,
  featuredOrder: 4,
  status: "In development",
  caseStudyLinkLabel: "View project",
  demo: { url: etenMallDemoUrl, enabled: etenMallDemoEnabled },
  cardImage: {
    src: "/images/projects/etenmall/etenmall-storefront.webp",
    alt: "An EtenMall storefront for a fictional home-goods store, showing category filters, search and a grid of products with prices in USD.",
    width: 1280,
    height: 1300,
    objectPosition: "50% 0%",
    caption: "Sample store with fictional data",
  },
  glance: [
    { label: "Role", value: "Founder; requirements, architecture, and releases" },
    { label: "Market", value: "Small businesses in Zimbabwe" },
    { label: "Payments", value: "Not live yet" },
  ],
  caseStudy: [
    {
      heading: "What EtenMall does",
      body: [
        "EtenMall runs many independent stores on one codebase and one database. Each business gets its own branded storefront on its own subdomain, and its owner and staff manage the store from a merchant dashboard. Customers browse and check out as guests, without creating an account.",
      ],
    },
    {
      heading: "The problem",
      body: [
        "Small retailers in Zimbabwe who want to sell online usually choose between generic global website builders, which are priced in hard currency and not built for local payment methods or local delivery, custom software that is too costly for a single shop, or having no online presence at all. EtenMall explores one shared platform built for those conditions.",
      ],
    },
    {
      heading: "Main features",
      body: ["These exist in the code today. They describe the software, not a commercial service in use."],
      items: [
        "A branded storefront for each business, with categories, search, product images, variants such as size or colour, and prices in USD.",
        "A cart and guest checkout for in-store pickup or delivery, with prices re-checked on the server.",
        "Order confirmation and guest order lookup, and single-use QR pickup codes that branch staff verify.",
        "A merchant dashboard with a business overview, products and categories, stock per branch with low-stock alerts, and orders that move only through the steps their fulfilment method allows.",
        "Branches, branding, store setup and staff roles, with each business's data kept separate.",
        "A platform-operator console for overseeing merchants.",
      ],
    },
    {
      heading: "Technology",
      body: [
        "A Next.js, React and TypeScript application styled with Tailwind CSS and deployed on Vercel. Supabase provides authentication, file storage and a PostgreSQL database. Vitest runs the automated unit, component and real-database tests.",
      ],
    },
    {
      heading: "My role",
      body: [
        "I am the founder of EtenMall. I define the requirements, make the architectural decisions, direct development, review the results and authorise releases.",
        "Development is assisted by AI coding tools working inside written specifications and approval steps that I define and review. I did not personally implement every component.",
      ],
    },
    {
      heading: "Current status",
      body: [
        "EtenMall is in development. A first version has been released to a production environment for testing, but it has not launched commercially and is not serving paying businesses. Online payments are not live: the Paynow payment integration is still being completed.",
        "A public, read-only demo with a fictional store is being prepared. Until it is ready, the live demo option on this page is marked as coming soon.",
      ],
    },
  ],
  walkthrough: {
    heading: "Screens from the application",
    intro:
      "Real EtenMall screens from a local development build, using a fictional sample store. Products, orders and amounts are sample data, not real transactions.",
    items: [
      {
        src: "/images/projects/etenmall/etenmall-storefront.webp",
        alt: "An EtenMall storefront for a fictional home-goods store, showing category filters, search and a grid of products with prices in USD, including a sold-out item.",
        width: 1280,
        height: 1300,
        caption: "A business's storefront: categories, search and products, including a sold-out item.",
      },
      {
        src: "/images/projects/etenmall/etenmall-product-variants.webp",
        alt: "An EtenMall product page for a stoneware bowl offered in small and large sizes, each with its own price and add-to-cart button.",
        width: 1280,
        height: 780,
        caption: "A product with size variants, each priced separately.",
      },
      {
        src: "/images/projects/etenmall/etenmall-order-detail.webp",
        alt: "The EtenMall merchant dashboard showing an order's details: its reference, status, a progress tracker, the allowed next actions, items, payment status and fulfilment method.",
        width: 1440,
        height: 770,
        caption:
          "An order in the merchant dashboard, showing only the next steps its status allows. The payment status comes from a local sample record, not a real payment.",
      },
    ],
  },
  architecture: {
    caption:
      "Each request is resolved to one business, passes through routes and services that work on a typed business context, and reaches the database through repositories. The database applies its own checks so one business's data stays separate from another's.",
    steps: [
      "Storefront or dashboard request",
      "Address resolved to one business",
      "Typed business context",
      "Services and repositories",
      "Row-level security in PostgreSQL",
    ],
    visual: "etenmall",
  },
  decisions: [
    {
      title: "Data separation enforced by the database as well as the code",
      body: "Repository methods require a typed business context, so passing a raw identifier fails to compile, and PostgreSQL row-level security and tested privilege boundaries back this up in the database itself.",
    },
    {
      title: "Order steps limited by status and fulfilment method",
      body: "An order can only move to the next steps its current status and its pickup or delivery method allow, and the database checks the same rules, so the dashboard cannot skip or mix fulfilment steps.",
    },
  ],
  limits: [
    "EtenMall is in development. It has not launched commercially and is not serving paying businesses.",
    "Online payments are not live.",
    "The public read-only demo is not available yet.",
    "The source repository is private, so there is no public code link.",
  ],
};
