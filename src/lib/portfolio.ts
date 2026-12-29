function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Guido Pastorino",
  initials: "GP",
  title: "Full Stack Engineer",
  focus: "AI Integrations & MCP",
  location: "Rosario, Santa Fe, Argentina",
  email: "guidopastorino0@gmail.com",
  phone: "+54 9 3402 552647",
  phoneHref: "tel:+5493402552647",
  github: "https://github.com/guidopastorino",
  linkedin: "https://www.linkedin.com/in/guidopastorino",
  resumeUrl: "/Guido_Pastorino_CV.pdf",
  url: getSiteUrl(),
  ogImage: "/og-image.png",
  bio: "I build AI-powered B2B products end to end. I connect large language models to real business data through MCP servers, APIs and third-party integrations, and ship the full product around them: PostgreSQL schemas, TypeScript APIs, React interfaces and AWS infrastructure.",
  description:
    "Full stack engineer who builds AI-powered B2B products end to end, connecting LLMs to real business data through MCP servers, APIs and integrations.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const githubStats = [
  { label: "Total Commits", value: "1,248", change: "+12% this month" },
  { label: "Contributions", value: "287", change: "+8% this month" },
  { label: "Repositories", value: "28", change: "Public Repos" },
  { label: "Followers", value: "156", change: "+5% this month" },
] as const;

export const activityMonths = [
  { month: "Dec", value: 45 },
  { month: "Jan", value: 62 },
  { month: "Feb", value: 38 },
  { month: "Mar", value: 78 },
  { month: "Apr", value: 55 },
  { month: "May", value: 90 },
] as const;

export const experience = {
  company: "Orexe",
  href: "https://orexe.io/",
  role: "Full Stack Developer",
  location: "Lima, Perú (Remote)",
  type: "Full-time",
  period: "Sep 2025 – Present",
  summary:
    "I build the company's two products, MEDA and Atlas, end to end: database design, APIs, UI, integrations, cloud infrastructure and deployments.",
  products: [
    {
      name: "MEDA",
      href: null,
      tagline:
        "Turns a company's scattered data into business context that AI agents can use.",
      highlights: [
        "Built an MCP server and REST API that expose a company's unified business context as tools AI agents can call, with Amazon Bedrock for LLM inference.",
        "Built data connectors for HubSpot, Shopify, Google Drive, Notion, GitHub, ERPs and databases, normalizing each source into one shared data model.",
        "Run the API serverless on AWS Lambda and the portal on Cloudflare Workers, with all infrastructure defined in Terraform and deployed with GitHub Actions.",
      ],
      stack: [
        "MCP",
        "Amazon Bedrock",
        "TypeScript",
        "Hono",
        "PostgreSQL",
        "Drizzle ORM",
        "React + Vite",
        "React Query",
        "React Flow",
        "Tailwind CSS",
        "shadcn/ui",
      ],
    },
    {
      name: "Atlas",
      href: "https://atlas.orexe.io/",
      tagline:
        "Multi-tenant B2B platform that delivers DevOps, SecOps and Observability capacity as a subscription service.",
      highlights: [
        "Integrated the platform with the tools clients already use: Jira, Linear, Microsoft Planner and Slack, plus Stripe for subscription billing.",
        "Built authentication with Better Auth, including passkeys and OAuth 2.0 sign-in with Google, Microsoft, GitHub, Slack and Atlassian.",
        "Implemented role-based workflows, atomic task tracking and Kanban boards that give clients visibility into their operations.",
        "Deployed on AWS (ECS, S3, CloudFront) with automated CI/CD pipelines in GitHub Actions.",
      ],
      stack: [
        "TypeScript",
        "Hono",
        "PostgreSQL",
        "Drizzle ORM",
        "Stripe",
        "React + Vite",
        "React Query",
        "Tailwind CSS",
        "shadcn/ui",
      ],
    },
  ],
} as const;

export const skillGroups = [
  {
    title: "AI & LLMs",
    items: [
      "MCP (Model Context Protocol)",
      "Amazon Bedrock",
      "AI agent tooling",
      "LLM integration",
      "Claude Code",
      "Cursor",
    ],
  },
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vite",
      "React Query",
      "Tailwind CSS",
      "shadcn/ui",
      "React Flow",
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      "Node.js",
      "Hono",
      "Express",
      "REST",
      "OpenAPI",
      "Zod",
      "Better Auth",
      "OAuth 2.0",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "Drizzle ORM"],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "AWS (ECS, Lambda, S3, CloudFront, Bedrock)",
      "Cloudflare Workers",
      "Vercel",
      "Terraform",
      "Docker",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    title: "Integrations",
    items: [
      "Stripe",
      "Jira",
      "Linear",
      "Slack",
      "HubSpot",
      "Shopify",
      "Notion",
      "Google Drive",
      "GitHub",
    ],
  },
] as const;

export const projects = [
  {
    title: "Atlas",
    description:
      "Multi-tenant B2B operations portal for DevOps/SecOps/Observability capacity as a subscription service, with atomic tasks and role-based workflows.",
    stack: ["React", "Vite", "Hono", "PostgreSQL", "Drizzle", "Better Auth"],
    href: "https://github.com/guidopastorino",
  },
  {
    title: "Music Data Explorer",
    description:
      "Next.js SSR app that uses the Spotify API to analyze artists and songs, with Recharts visualizations and AI-generated fun facts via Gemini.",
    stack: ["Next.js", "TypeScript", "Spotify API", "Recharts", "AI SDK"],
    href: "https://github.com/guidopastorino",
  },
  {
    title: "University Projects",
    description:
      "Problem-solving development with efficient solutions in C and Python, focused on algorithm optimization for academic and practical challenges.",
    stack: ["C", "Python", "Algorithms"],
    href: "https://github.com/guidopastorino",
  },
] as const;
