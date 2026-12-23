export type ProjectSlug =
  | "wealthyhood"
  | "lacoste"
  | "politeianet"
  | "antetokounbros"
  | "bodytalk";

export type ProjectCategory = "fintech" | "ecommerce" | "erp";

export interface ProjectItem {
  slug: ProjectSlug;
  title: string;
  url: string;
  brand: string;
  eyebrow: string;
  via: string | null;
  flagship?: boolean;
  categories: ProjectCategory[];
  role: string;
  ownership: string;
  summary: string;
  headline: string;
  contributions: string[];
  tags: string[];
  accentBg: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  context: string;
  description: string;
  stack: string[];
  current: boolean;
  linkedProjects?: { label: string; slug: ProjectSlug }[];
}

export interface CapabilityGroup {
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export const SITE_INFO = {
  name: "Chris Topalis",
  email: "ctopalis@gmail.com",
  location: "Athens, Greece",
  linkedin: "https://www.linkedin.com/in/christopgr",
  linkedinHandle: "in/christopgr",
  github: "https://github.com/christopgr",
  githubHandle: "github.com/christopgr",
  web3FormsKey: "f012fcb2-f65d-49a6-8ff9-99b9901a4d5e",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "wealthyhood",
    title: "Wealthyhood",
    url: "wealthyhood.com",
    brand: "Investment platform for everyone",
    eyebrow: "Fintech · Feb 2025 — Present",
    via: null,
    flagship: true,
    categories: ["fintech"],
    role: "Software Engineer @ Wealthyhood",
    ownership: "API Layer & Internal Web",
    summary:
      "An investment platform making long-term wealth-building accessible. Primarily working on the API layer with contributions to internal web projects used across daily operations.",
    headline:
      "Core API engineering and internal web tools powering thousands of everyday investors.",
    contributions: [
      "Building and maintaining TypeScript API endpoints serving core investor workflows.",
      "Working with MongoDB data models across full-stack platform features.",
      "Contributing React-based internal web tools supporting day-to-day operations.",
    ],
    tags: ["Fintech", "TypeScript", "React", "MongoDB"],
    accentBg: "linear-gradient(135deg, #1a2238 0%, #24325b 100%)",
  },
  {
    slug: "lacoste",
    title: "Lacoste Greece",
    url: "lacoste.gr",
    brand: "Iconic French fashion-sport brand",
    eyebrow: "E-Commerce · via SLEED",
    via: "SLEED",
    categories: ["ecommerce", "erp"],
    role: "Full-Stack Engineer (SLEED)",
    ownership: "FE / BE Team + ERP Owner",
    summary:
      "Custom nopCommerce e-commerce storefront for Lacoste's Greek market. Part of the front-end and back-end team, and owned the ERP integration powering product catalog, navigation, and checkout flows.",
    headline:
      "Flagship Greek market storefront with bespoke ERP synchronization.",
    contributions: [
      "Owned the end-to-end ERP integration syncing product catalog, stock, and order flows.",
      "Contributed across front-end and back-end on custom nopCommerce (.NET).",
      "Delivered multi-category navigation and streamlined checkout flows backed by MSSQL.",
    ],
    tags: ["nopCommerce", ".NET", "E-Commerce", "MSSQL", "ERP"],
    accentBg: "linear-gradient(135deg, #0b3d2b 0%, #146346 100%)",
  },
  {
    slug: "politeianet",
    title: "Politeia Net",
    url: "politeianet.gr",
    brand: "Greece's leading bookstore — 45 years of heritage",
    eyebrow: "E-Commerce · via SLEED",
    via: "SLEED",
    categories: ["ecommerce"],
    role: "Full-Stack Engineer (SLEED)",
    ownership: "Full Front-End & Back-End",
    summary:
      "Built on Bizweb. Owned front-end and back-end for one of Greece's most established bookstores — complex search across hundreds of thousands of titles, curated selections, editorial content, reviews, and reading lists.",
    headline:
      "Complex book search and editorial commerce across hundreds of thousands of titles.",
    contributions: [
      "Owned full front-end (React) and back-end (.NET 8) delivery on SLEED's Bizweb platform.",
      "Engineered search and discovery across a deep catalog of hundreds of thousands of titles.",
      "Built curated selections, editorial blocks, reader reviews, and personal reading lists.",
    ],
    tags: ["Bizweb", "React", ".NET 8", "MSSQL"],
    accentBg: "linear-gradient(135deg, #6e471b 0%, #996728 100%)",
  },
  {
    slug: "antetokounbros",
    title: "AntetokounBros",
    url: "antetokounbros.com",
    brand: "The Antetokounmpo brothers' lifestyle brand",
    eyebrow: "Global Commerce · via SLEED",
    via: "SLEED",
    categories: ["ecommerce", "erp"],
    role: "Full-Stack Engineer (SLEED)",
    ownership: "FE, BE & ERP Integration",
    summary:
      "Custom nopCommerce storefront for the Antetokounmpo family's lifestyle brand. Owned front-end, back-end, and ERP integration with global shipping, multi-currency support, and collection drops.",
    headline:
      "End-to-end global storefront engineered for multi-currency collection drops.",
    contributions: [
      "Owned front-end, back-end (.NET / nopCommerce), and ERP integration end-to-end.",
      "Implemented global shipping workflows and multi-currency storefront support.",
      "Supported high-visibility collection drops backed by MySQL persistence.",
    ],
    tags: ["nopCommerce", ".NET", "MySQL", "Global"],
    accentBg: "linear-gradient(135deg, #141417 0%, #2c2c34 100%)",
  },
  {
    slug: "bodytalk",
    title: "Bodytalk",
    url: "bodytalk.com",
    brand: "Greek athletic fashion brand",
    eyebrow: "E-Commerce · via SLEED",
    via: "SLEED",
    categories: ["ecommerce", "erp"],
    role: "Full-Stack Engineer (SLEED)",
    ownership: "FE / BE Owner + ERP Support",
    summary:
      "Built on Bizweb. Owned front-end and back-end and helped with ERP integration — dynamic filtering, Klarna payments, Klaviyo lifecycle automation, and GTM & Skroutz analytics.",
    headline:
      "Athletic fashion storefront with faceted filtering, Klarna, and full analytics stack.",
    contributions: [
      "Owned front-end (React) and back-end (.NET 8) storefront delivery on Bizweb.",
      "Implemented dynamic product filtering alongside Klarna payments and Klaviyo integration.",
      "Wired GTM and Skroutz analytics and contributed to ERP synchronization.",
    ],
    tags: ["Bizweb", "React", ".NET 8", "ERP"],
    accentBg: "linear-gradient(135deg, #2c1419 0%, #6a1e2b 100%)",
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: "01",
    title: "Interface & Frontend",
    summary:
      "Fast storefronts, internal web tools, and complex catalog discovery interfaces.",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "Backend & Commerce Engines",
    summary:
      "Fintech API layers, custom e-commerce platforms (Bizweb), and nopCommerce.",
    items: [".NET 8", "Node.js", "REST APIs", "ERP Pipelines"],
  },
  {
    index: "03",
    title: "Data & Persistence",
    summary:
      "Relational and document databases powering financial accounts and large catalogs.",
    items: ["MongoDB", "MSSQL", "PostgreSQL", "MySQL"],
  },
  {
    index: "04",
    title: "Cloud, Payments & Tooling",
    summary:
      "Deployment pipelines, payment providers, and commerce analytics ecosystems.",
    items: ["Docker", "Azure", "Vercel", "Git", "Klarna / Klaviyo / GTM"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Wealthyhood",
    period: "Feb 2025 — Present",
    context: "Athens, Greece · Fintech",
    description:
      "Working across the full stack on an investment platform — TypeScript, React, MongoDB. Shipping API and internal web features used by thousands of investors daily.",
    stack: ["TypeScript", "React", "MongoDB"],
    current: true,
    linkedProjects: [{ label: "Wealthyhood", slug: "wealthyhood" }],
  },
  {
    role: "Software Engineer",
    company: "SLEED",
    period: "May 2021 — Jan 2025",
    context: "3 yrs 9 mos · E-Commerce",
    description:
      "One of the core developers of Bizweb, a custom e-commerce platform built with .NET 8 and React. Shipped storefronts, ERP integrations, search, and payment flows for flagship Greek and global brands.",
    stack: [".NET 8", "React", "Bizweb", "nopCommerce"],
    current: false,
    linkedProjects: [
      { label: "Lacoste", slug: "lacoste" },
      { label: "Politeia", slug: "politeianet" },
      { label: "AntetokounBros", slug: "antetokounbros" },
      { label: "Bodytalk", slug: "bodytalk" },
    ],
  },
  {
    role: ".NET Developer",
    company: "ED EXTEND P.C.",
    period: "May 2020 — May 2021",
    context: "1 yr · E-Commerce",
    description:
      "Developed high-performance e-commerce sites using nopCommerce (.NET 6) with custom MSSQL and MySQL integrations.",
    stack: ["nopCommerce", ".NET 6", "MSSQL", "MySQL"],
    current: false,
  },
  {
    role: "Android Developer",
    company: 'NCSR "DEMOKRITOS"',
    period: "Mar 2018 — Jun 2018",
    context: "University Placement · Health IoT",
    description:
      "University placement working on the iWelli health platform. Integrated medical IoT devices via Bluetooth Low Energy (BLE) APIs.",
    stack: ["Android", "BLE API", "Medical IoT"],
    current: false,
  },
];
