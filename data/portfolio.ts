export type ProjectSlug =
  | "wealthyhood"
  | "lacoste"
  | "politeianet"
  | "antetokounbros"
  | "bodytalk";

export interface SystemNode {
  label: string;
  sublabel: string;
  owned?: boolean;
}

export interface ProjectItem {
  slug: ProjectSlug;
  title: string;
  url: string;
  context: string;
  period: string;
  scopeLine: string;
  ownership: string;
  summary: string;
  notes: string[];
  stack: string[];
  topology: SystemNode[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  stack: string;
}

export interface StackGroup {
  label: string;
  items: string;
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
    context: "Wealthyhood",
    period: "2025—",
    scopeLine: "API layer and internal web tools",
    ownership: "API layer, internal web contributions",
    summary:
      "Investment platform used by thousands of investors daily. Primarily working on the TypeScript API layer backed by MongoDB, alongside contributions to internal React web applications.",
    notes: [
      "Core API endpoints supporting daily investor account and platform workflows.",
      "Document schema modeling and data access patterns in MongoDB.",
      "Internal React web tools used across product and operations.",
    ],
    stack: ["TypeScript", "React", "MongoDB", "REST APIs"],
    topology: [
      { label: "Web & Mobile", sublabel: "Investor & internal apps", owned: true },
      { label: "API Layer", sublabel: "TypeScript services", owned: true },
      { label: "Persistence", sublabel: "MongoDB" },
    ],
  },
  {
    slug: "lacoste",
    title: "Lacoste Greece",
    url: "lacoste.gr",
    context: "SLEED",
    period: "SLEED",
    scopeLine: "Custom nopCommerce storefront and ERP integration",
    ownership: "Front-end & back-end contributor, ERP integration owner",
    summary:
      "Custom nopCommerce e-commerce build for Lacoste’s Greek market. Worked across front-end and back-end while owning the ERP integration synchronizing catalog, stock, and order flows.",
    notes: [
      "Owned end-to-end ERP synchronization for catalog, inventory, and orders.",
      "Multi-category catalog navigation and checkout flows on custom nopCommerce (.NET).",
      "Relational data workflows backed by MSSQL.",
    ],
    stack: ["nopCommerce", ".NET", "MSSQL", "ERP"],
    topology: [
      { label: "Storefront", sublabel: "Catalog & checkout", owned: true },
      { label: "nopCommerce", sublabel: ".NET + MSSQL", owned: true },
      { label: "ERP Sync", sublabel: "Owned integration", owned: true },
    ],
  },
  {
    slug: "politeianet",
    title: "Politeia Net",
    url: "politeianet.gr",
    context: "SLEED",
    period: "SLEED",
    scopeLine: "Full-stack bookstore with large-catalog search",
    ownership: "Front-end and back-end owner",
    summary:
      "Built on Bizweb for Greece’s leading bookstore (45 years of heritage). Owned front-end and back-end delivery for search across hundreds of thousands of titles, curated editorial content, reviews, and reading lists.",
    notes: [
      "Owned React front-end and .NET 8 back-end on SLEED’s custom Bizweb platform.",
      "Search and filtering across hundreds of thousands of books, authors, and editions.",
      "Editorial sections, curated selections, reader reviews, and reading lists.",
    ],
    stack: ["Bizweb", "React", ".NET 8", "MSSQL"],
    topology: [
      { label: "React Storefront", sublabel: "Editorial, reviews & lists", owned: true },
      { label: "Bizweb Core", sublabel: ".NET 8 + search engine", owned: true },
      { label: "Catalog Store", sublabel: "MSSQL (100k+ titles)", owned: true },
    ],
  },
  {
    slug: "antetokounbros",
    title: "AntetokounBros",
    url: "antetokounbros.com",
    context: "SLEED",
    period: "SLEED",
    scopeLine: "End-to-end global multi-currency storefront",
    ownership: "Front-end, back-end, and ERP integration owner",
    summary:
      "Custom nopCommerce storefront for the Antetokounmpo brothers’ lifestyle brand. Owned front-end, back-end, and ERP integration with global shipping, multi-currency support, and collection drops.",
    notes: [
      "End-to-end ownership across storefront UI, .NET backend, and ERP sync.",
      "Multi-currency pricing and international shipping workflows.",
      "Collection drop readiness backed by MySQL.",
    ],
    stack: ["nopCommerce", ".NET", "MySQL", "ERP"],
    topology: [
      { label: "Global Storefront", sublabel: "Multi-currency drops", owned: true },
      { label: "nopCommerce", sublabel: ".NET + MySQL", owned: true },
      { label: "ERP & Fulfillment", sublabel: "Global shipping sync", owned: true },
    ],
  },
  {
    slug: "bodytalk",
    title: "Bodytalk",
    url: "bodytalk.com",
    context: "SLEED",
    period: "SLEED",
    scopeLine: "Athletic fashion storefront, payments, and analytics",
    ownership: "Front-end & back-end owner, ERP integration contributor",
    summary:
      "Built on Bizweb for Greek athletic fashion brand Bodytalk. Owned front-end and back-end and contributed to ERP integration — dynamic filtering, Klarna payments, Klaviyo, and GTM & Skroutz analytics.",
    notes: [
      "Owned React front-end and .NET 8 back-end with dynamic catalog filtering.",
      "Integrated Klarna checkout payments and Klaviyo marketing workflows.",
      "Wired GTM and Skroutz analytics alongside ERP synchronization.",
    ],
    stack: ["Bizweb", "React", ".NET 8", "Klarna", "Klaviyo"],
    topology: [
      { label: "React Storefront", sublabel: "Dynamic filtering", owned: true },
      { label: "Bizweb Core", sublabel: ".NET 8 backend", owned: true },
      { label: "Integrations", sublabel: "Klarna, Klaviyo, GTM, ERP", owned: true },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "Wealthyhood",
    period: "2025—Present",
    description:
      "Full-stack engineering on an investment platform used by thousands of investors daily, focused primarily on the API layer and internal web tooling.",
    stack: "TypeScript, React, MongoDB",
  },
  {
    role: "Software Engineer",
    company: "SLEED",
    period: "2021—2025",
    description:
      "Core developer on Bizweb, an in-house e-commerce platform built with .NET 8 and React. Shipped storefronts, ERP integrations, search, and checkout systems for Lacoste, Politeia, AntetokounBros, and Bodytalk.",
    stack: ".NET 8, React, Bizweb, nopCommerce, MSSQL, MySQL",
  },
  {
    role: ".NET Developer",
    company: "ED EXTEND P.C.",
    period: "2020—2021",
    description:
      "Built high-performance e-commerce storefronts on nopCommerce (.NET 6) with custom MSSQL and MySQL integrations.",
    stack: ".NET 6, nopCommerce, MSSQL, MySQL",
  },
  {
    role: "Android Developer",
    company: "NCSR “Demokritos”",
    period: "2018",
    description:
      "University placement on the iWelli health platform. Integrated medical IoT sensors over Bluetooth Low Energy (BLE) APIs.",
    stack: "Android, BLE API, Medical IoT",
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    label: "Frontend",
    items: "TypeScript, React, Next.js, Tailwind CSS",
  },
  {
    label: "Backend & commerce",
    items: ".NET 8, Node.js, REST APIs, Bizweb, nopCommerce, ERP integrations",
  },
  {
    label: "Databases",
    items: "MongoDB, MSSQL, PostgreSQL, MySQL",
  },
  {
    label: "Infrastructure & tools",
    items: "Git, Docker, Azure, Vercel, Klarna, Klaviyo, GTM",
  },
];
