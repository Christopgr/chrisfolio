export type ProjectSlug =
  | "wealthyhood"
  | "lacoste"
  | "politeianet"
  | "antetokounbros"
  | "bodytalk";

export interface TraceStep {
  node: string;
  sublabel: string;
  detail: string;
  owned?: boolean;
}

export interface ProjectItem {
  slug: ProjectSlug;
  title: string;
  url: string;
  domainLabel: string;
  period: string;
  via: string | null;
  tagline: string;
  ownership: string;
  summary: string;
  contributions: string[];
  stack: string[];
  traceCommand: string;
  traceSteps: TraceStep[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  stack: string[];
  linkedProjects?: { label: string; slug: ProjectSlug }[];
}

export interface StackGroup {
  id: string;
  label: string;
  items: string[];
  relatedProjects: ProjectSlug[];
}

export const SITE_INFO = {
  name: "Chris Topalis",
  email: "ctopalis@gmail.com",
  location: "Athens, Greece",
  linkedin: "https://www.linkedin.com/in/christopgr",
  github: "https://github.com/christopgr",
  web3FormsKey: "f012fcb2-f65d-49a6-8ff9-99b9901a4d5e",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    slug: "wealthyhood",
    title: "Wealthyhood",
    url: "wealthyhood.com",
    domainLabel: "Fintech API",
    period: "2025—Present",
    via: null,
    tagline: "Investment platform for everyone",
    ownership: "API layer & internal web tools",
    summary:
      "Full-stack software engineer on an investment platform serving thousands of investors daily. Primarily focused on the TypeScript and MongoDB API layer alongside contributions to internal React web projects.",
    contributions: [
      "Engineering core TypeScript API endpoints supporting daily investor workflows.",
      "Designing and maintaining MongoDB data models across platform services.",
      "Contributing internal React web applications supporting product and operations.",
    ],
    stack: ["TypeScript", "React", "MongoDB", "REST APIs"],
    traceCommand: "api.request → investor.workflow",
    traceSteps: [
      {
        node: "Investor & Internal Clients",
        sublabel: "React & mobile surfaces",
        detail: "Authenticated request enters from investor apps and internal web tools.",
        owned: true,
      },
      {
        node: "TypeScript API Layer",
        sublabel: "Core domain services",
        detail: "Primary ownership: validation, domain logic, and platform endpoints.",
        owned: true,
      },
      {
        node: "MongoDB Store",
        sublabel: "Document persistence",
        detail: "Structured portfolio and operational records persisted reliably.",
      },
    ],
  },
  {
    slug: "lacoste",
    title: "Lacoste Greece",
    url: "lacoste.gr",
    domainLabel: "Commerce & ERP",
    period: "via SLEED",
    via: "SLEED",
    tagline: "Iconic French fashion-sport brand",
    ownership: "Front-end & back-end team, ERP integration owner",
    summary:
      "Custom nopCommerce e-commerce storefront for Lacoste’s Greek market. Contributed across front-end and back-end while owning the ERP integration synchronizing catalog, multi-category navigation, and checkout flows.",
    contributions: [
      "Owned end-to-end ERP integration synchronizing products, stock, and orders.",
      "Built storefront front-end and .NET back-end features on custom nopCommerce.",
      "Delivered multi-category catalog navigation and checkout flows on MSSQL.",
    ],
    stack: ["nopCommerce", ".NET", "MSSQL", "ERP"],
    traceCommand: "erp.sync → lacoste.gr",
    traceSteps: [
      {
        node: "Storefront & Checkout",
        sublabel: "Multi-category UI",
        detail: "Shopper browses multi-category catalog and completes checkout flow.",
        owned: true,
      },
      {
        node: "nopCommerce (.NET)",
        sublabel: "Custom commerce core",
        detail: "Catalog rules, order orchestration, and MSSQL data layer.",
        owned: true,
      },
      {
        node: "ERP Integration",
        sublabel: "Owned sync pipeline",
        detail: "Bidirectional inventory, pricing, and order reconciliation.",
        owned: true,
      },
    ],
  },
  {
    slug: "politeianet",
    title: "Politeia Net",
    url: "politeianet.gr",
    domainLabel: "High-Scale Search",
    period: "via SLEED",
    via: "SLEED",
    tagline: "Greece’s leading bookstore — 45 years of heritage",
    ownership: "Front-end & back-end owner",
    summary:
      "Built on SLEED’s custom Bizweb platform (.NET 8 + React) for Greece’s most established bookstore. Owned front-end and back-end delivery for search across hundreds of thousands of titles, editorial selections, reviews, and reading lists.",
    contributions: [
      "Owned full React front-end and .NET 8 back-end delivery on Bizweb.",
      "Engineered complex multi-attribute search across hundreds of thousands of book titles.",
      "Delivered curated selections, editorial features, reader reviews, and reading lists.",
    ],
    stack: ["Bizweb", "React", ".NET 8", "MSSQL"],
    traceCommand: "search.query → catalog.index",
    traceSteps: [
      {
        node: "React Storefront",
        sublabel: "Search, editorial & lists",
        detail: "Instant discovery UI with curated shelves, reviews, and reading lists.",
        owned: true,
      },
      {
        node: "Bizweb (.NET 8)",
        sublabel: "Search & platform engine",
        detail: "Multi-faceted query resolution across authors, editions, and categories.",
        owned: true,
      },
      {
        node: "Catalog Database",
        sublabel: "MSSQL (100k+ titles)",
        detail: "Deep bookstore catalog indexing hundreds of thousands of titles.",
        owned: true,
      },
    ],
  },
  {
    slug: "antetokounbros",
    title: "AntetokounBros",
    url: "antetokounbros.com",
    domainLabel: "Global Commerce",
    period: "via SLEED",
    via: "SLEED",
    tagline: "The Antetokounmpo brothers’ lifestyle brand",
    ownership: "Front-end, back-end & ERP integration owner",
    summary:
      "Custom nopCommerce storefront for the Antetokounmpo brothers’ lifestyle brand. Owned front-end, back-end, and ERP integration supporting global shipping, multi-currency checkout, and collection drops.",
    contributions: [
      "End-to-end ownership across storefront UI, .NET back-end, and ERP integration.",
      "Implemented multi-currency storefront pricing and global shipping workflows.",
      "Supported high-demand collection drops backed by MySQL.",
    ],
    stack: ["nopCommerce", ".NET", "MySQL", "ERP"],
    traceCommand: "drop.checkout → global.fulfillment",
    traceSteps: [
      {
        node: "Global Storefront",
        sublabel: "Multi-currency drops",
        detail: "International buyers browse collection drops in local currency.",
        owned: true,
      },
      {
        node: "nopCommerce (.NET)",
        sublabel: "Orders & MySQL store",
        detail: "Order capture, shipping zone calculation, and inventory reservation.",
        owned: true,
      },
      {
        node: "ERP Fulfillment",
        sublabel: "Owned sync pipeline",
        detail: "Dispatches confirmed orders and syncs stock back to storefront.",
        owned: true,
      },
    ],
  },
  {
    slug: "bodytalk",
    title: "Bodytalk",
    url: "bodytalk.com",
    domainLabel: "Commerce Stack",
    period: "via SLEED",
    via: "SLEED",
    tagline: "Greek athletic fashion brand",
    ownership: "Front-end & back-end owner, ERP contributor",
    summary:
      "Built on Bizweb (.NET 8 + React). Owned front-end and back-end and contributed to ERP integration — dynamic product filtering, Klarna payments, Klaviyo lifecycle automation, and GTM & Skroutz analytics.",
    contributions: [
      "Owned React front-end and .NET 8 back-end storefront implementation on Bizweb.",
      "Implemented dynamic faceted product filtering across apparel collections.",
      "Integrated Klarna payments, Klaviyo, GTM, Skroutz analytics, and ERP sync.",
    ],
    stack: ["Bizweb", "React", ".NET 8", "Klarna", "Klaviyo"],
    traceCommand: "filter.facet → checkout.klarna",
    traceSteps: [
      {
        node: "React Storefront",
        sublabel: "Dynamic faceted filters",
        detail: "Fast attribute filtering across athletic apparel variants.",
        owned: true,
      },
      {
        node: "Bizweb (.NET 8)",
        sublabel: "Commerce core",
        detail: "Cart pricing, order state, and ERP stock synchronization.",
        owned: true,
      },
      {
        node: "Payments & Analytics",
        sublabel: "Klarna, Klaviyo, GTM, Skroutz",
        detail: "Checkout payments, lifecycle events, and attribution telemetry.",
        owned: true,
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "wealthyhood",
    role: "Software Engineer",
    company: "Wealthyhood",
    period: "2025—Present",
    description:
      "Working across the full stack on an investment platform — primarily owning API layer features and contributing to internal web tools used by thousands of investors daily.",
    stack: ["TypeScript", "React", "MongoDB"],
    linkedProjects: [{ label: "Wealthyhood", slug: "wealthyhood" }],
  },
  {
    id: "sleed",
    role: "Software Engineer",
    company: "SLEED",
    period: "2021—2025",
    description:
      "Core developer of Bizweb, a custom e-commerce platform built with .NET 8 and React. Shipped flagship storefronts, search engines, payment stacks, and ERP integrations.",
    stack: [".NET 8", "React", "Bizweb", "nopCommerce", "MSSQL", "MySQL"],
    linkedProjects: [
      { label: "Lacoste", slug: "lacoste" },
      { label: "Politeia", slug: "politeianet" },
      { label: "AntetokounBros", slug: "antetokounbros" },
      { label: "Bodytalk", slug: "bodytalk" },
    ],
  },
  {
    id: "ed-extend",
    role: ".NET Developer",
    company: "ED EXTEND P.C.",
    period: "2020—2021",
    description:
      "Developed high-performance e-commerce storefronts using nopCommerce (.NET 6) with custom MSSQL and MySQL integrations.",
    stack: [".NET 6", "nopCommerce", "MSSQL", "MySQL"],
  },
  {
    id: "demokritos",
    role: "Android Developer",
    company: "NCSR “Demokritos”",
    period: "2018",
    description:
      "University placement on the iWelli health platform. Integrated medical IoT devices via Bluetooth Low Energy (BLE) APIs.",
    stack: ["Android", "BLE API", "Medical IoT"],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    relatedProjects: ["wealthyhood", "politeianet", "bodytalk"],
  },
  {
    id: "backend",
    label: "Backend & Commerce",
    items: [".NET 8", "Node.js", "REST APIs", "Bizweb", "nopCommerce", "ERP"],
    relatedProjects: ["wealthyhood", "lacoste", "politeianet", "antetokounbros", "bodytalk"],
  },
  {
    id: "data",
    label: "Databases",
    items: ["MongoDB", "MSSQL", "PostgreSQL", "MySQL"],
    relatedProjects: ["wealthyhood", "lacoste", "politeianet", "antetokounbros"],
  },
  {
    id: "ops",
    label: "Infrastructure & Ecosystem",
    items: ["Docker", "Azure", "Vercel", "Git", "Klarna", "Klaviyo", "GTM"],
    relatedProjects: ["bodytalk", "wealthyhood"],
  },
];
