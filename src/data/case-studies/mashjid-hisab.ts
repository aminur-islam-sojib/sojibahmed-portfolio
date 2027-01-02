import type { CaseStudy } from "./types";

export const mashjidHisabCaseStudy: CaseStudy = {
  slug: "mashjid-hisab",
  index: "03",
  title: "Mashjid Hisab: turning fragile mosque bookkeeping into verifiable amanah",
  shortTitle: "Mashjid Hisab",
  seoTitle: "Mashjid Hisab — Mosque Accounting Software",
  seoDescription:
    "Case study for Mashjid Hisab, a live mosque accounting and management web app powered by 28 database models for transparent tracking.",
  subtitle:
    "A multi-tenant mosque management and financial governance platform with dual-control approvals, restricted fund isolation, and public receipt verification.",
  accent: "#0A6B4D",
  accentSoft: "#EAF6F1",
  showcaseBg: "#EBF6F1",
  category: "Full-stack · FinTech",
  platform: "Web · Multi-tenant",
  year: "2026",
  dateLabel: "December 2026",
  status: "Live",
  role: "Full-stack product, schema design, security hardening, and deployment",
  environmentLabel: "Scale & schema",
  environmentValue: "28 Prisma models · 23 API modules · 35 routes",
  stack: [
    "Next.js 16",
    "React 19",
    "Express 5",
    "Prisma 7",
    "PostgreSQL",
    "Tailwind CSS v4",
    "Framer Motion",
  ],
  links: {
    live: { label: "Live site", href: "https://mashjid.sojibahmed.xyz/" },
    source: {
      label: "Source code",
      href: "https://github.com/aminur-islam-sojib/mashjid-hisab",
    },
  },
  coverImage: "/images/mashjid-hisab/cover.webp",
  heroBadge: {
    value: "28 models",
    label: "6 invariants · 17 test files",
  },
  summary:
    "A multi-tenant mosque management and financial governance platform built with Next.js 16, Express 5, PostgreSQL, and Prisma 7 — replacing paper registers and scattered spreadsheets with dual-control approvals, restricted fund isolation, and public receipt verification.",
  problem: {
    heading: "Generic accounting software misses how mosques earn trust.",
    headingMuted: "Charity is held in trust for an entire congregation.",
    paragraphs: [
      "In most community mosques, finances still live inside physical notebooks, WhatsApp messages, and isolated Excel sheets. Even when committees act honestly, the absence of structural controls exposes trustees to doubt — whether Zakat funds were accidentally spent on electricity bills, how much cash came out of Friday's donation box, or whether a handwritten receipt matches the ledger.",
      "Mashjid Hisab was engineered to solve that governance gap directly in the data model. Anyone can register a mosque, onboard congregants and families, assign role-scoped committee permissions, and publish a read-only transparency page without leaking private donor identities.",
    ],
  },
  goals: [
    {
      metric: "Dual-control",
      title: "Maker-checker approvals",
      description:
        "Disbursements sit in a pending queue until a second authorized reviewer approves.",
    },
    {
      metric: "Restricted",
      title: "Segregated charity funds",
      description:
        "Zakat, Sadaqah, and Building funds are isolated from General operating bills in code.",
    },
    {
      metric: "2-person",
      title: "Witnessed Jummah counts",
      description:
        "Friday cash box sessions record note/coin counts and multi-witness sign-offs before posting.",
    },
    {
      metric: "Zero-PII",
      title: "Public trust proofs",
      description:
        "Live /m/[slug] balances and /verify-receipt/[code] checks expose zero private donor info.",
    },
  ],
  architecture: {
    kicker: "02 · How it works",
    heading: "Four-tier architecture built for",
    headingMuted: "first-party cookies and strict tenant isolation.",
    intro:
      "Routing client API calls through a Next.js /api/* rewrite proxy keeps HTTP-only auth cookies first-party across local Docker development and production hosting on Render and Neon Postgres.",
    nodes: [
      {
        step: "01",
        title: "Next.js 16 Frontend",
        stack: "App Router · /api/* proxy",
        detail:
          "35 routes covering dashboards, maker-checker queues, campaigns, Framer Motion landing page, and Super Admin console.",
      },
      {
        step: "02",
        title: "Express 5 REST API",
        stack: "RBAC · Idempotency · Zod",
        detail:
          "23 modular domain APIs enforcing scoped mosqueId access, maker-checker queues, and reversible void math.",
      },
      {
        step: "03",
        title: "PostgreSQL + Prisma 7",
        stack: "28 models · 26 enums · 16 migrations",
        detail:
          "Modular schema across 20 .prisma files separating physical accounts, restricted funds, chanda dues, and audit logs.",
      },
      {
        step: "04",
        title: "Public Trust Portal",
        stack: "/m/[slug] · /verify-receipt/[code]",
        detail:
          "Zero-PII read-only projections showing live fund reserves, fundraising appeals, and verifiable receipt codes.",
      },
    ],
  },
  galleryLayout: "desktop",
  galleryHeading: {
    kicker: "03 · Product walkthrough",
    heading: "Built for treasurers,",
    headingMuted: "verifiable by every congregant.",
    intro:
      "Seeded demo views from Baitun Noor Jame Mosque (Demo) — from daily admin oversight and two-person Friday box counts to public transparency and platform-wide Super Admin controls.",
  },
  screens: [
    {
      id: "dashboard",
      label: "01 · Admin dashboard",
      title: "Treasury balance, prayer times & pending alerts",
      caption:
        "Live ৳75,500 treasury overview combining monthly donations, pending approvals banner, box count alerts, and daily prayer schedule.",
      image: "/images/mashjid-hisab/dashboard.webp",
      highlight: "Mosque Admin",
      span: "wide",
    },
    {
      id: "approvals",
      label: "02 · Maker-checker",
      title: "Approvals queue awaiting sign-off",
      caption:
        "Pending Jummah box counts and expenses require independent verification before posting to the ledger.",
      image: "/images/mashjid-hisab/approvals.webp",
      highlight: "Dual control",
    },
    {
      id: "box-count",
      label: "03 · Jummah collections",
      title: "Two-person verified box counts",
      caption:
        "Friday cash box counting sessions pair the staff counter with treasurer verification and issue a verifiable receipt code.",
      image: "/images/mashjid-hisab/box-count.webp",
      highlight: "Witnessed",
    },
    {
      id: "transparency",
      label: "04 · Public portal",
      title: "Live transparency at /m/[slug]",
      caption:
        "Read-only accountability page showing General vs. Restricted fund reserves (Zakat, Construction, Madrasa) and active appeals.",
      image: "/images/mashjid-hisab/transparency.webp",
      highlight: "Zero-PII",
    },
    {
      id: "verify-receipt",
      label: "05 · Verification",
      title: "Public receipt authentication",
      caption:
        "Anyone can check a donation receipt code like DEMO-VERIFY-0001 without signing in — confirming it is locked in the ledger.",
      image: "/images/mashjid-hisab/verify-receipt.webp",
      highlight: "RCP-DEMO-0001",
    },
    {
      id: "super-admin",
      label: "06 · Platform ops",
      title: "Super Admin tenant console",
      caption:
        "Manage registered mosque tenants, transparency page visibility, and archive lifecycle controls at /super-admin.",
      image: "/images/mashjid-hisab/super-admin.webp",
      highlight: "Multi-tenant",
      span: "wide",
    },
  ],
  deepDives: {
    kicker: "04 · Engineering depth",
    heading: "Six roles, six financial invariants,",
    headingMuted: "enforced in code — not just policy.",
    items: [
      {
        tag: "Fund isolation",
        title: "Restricted funds & reconciliation",
        body: "Zakat, Sadaqah, and Building funds sit in segregated sub-ledgers. Expense validation blocks cross-fund spending, and automated invariant tests verify that fund totals always equal physical cash and bank balances.",
      },
      {
        tag: "Ledger safety",
        title: "Idempotent writes & reversible voids",
        body: "Write endpoints accept PostgreSQL-persisted idempotency keys so flaky mosque Wi-Fi never double-counts cash. Transactions are never deleted — voids write compensating reversal math with a full audit trail.",
      },
      {
        tag: "Multi-mosque RBAC",
        title: "One login across multiple mosques",
        body: "Memberships are scoped per mosque across Super Admin, Mosque Admin, Treasurer, Staff, Committee Member, and Member (Muqtadi) — switch active contexts cleanly from the mosque picker.",
      },
    ],
  },
  decisions: [
    {
      decision: "Next.js /api/* rewrite proxy",
      why: "Eliminates third-party cookie drops while keeping HTTP-only auth cookies first-party across Docker, Render, and Neon",
    },
    {
      decision: "20 modular .prisma schema files",
      why: "Separates 28 models and 26 strongly typed enums across auth, funds, chanda dues, pledges, collections, and audit logs",
    },
    {
      decision: "Shared pending-count query predicates",
      why: "Dashboard badges and approval queues always agree so committees never chase ghost pending items",
    },
    {
      decision: "Dedicated zero-PII public projections",
      why: "Publishes live balances, campaign milestones, and receipt validity while stripping private donor identities",
    },
    {
      decision: "Idempotent 24-table demo seed",
      why: "Lets anyone explore Baitun Noor Jame Mosque (Demo) across all 6 role accounts instantly",
    },
  ],
  dataSafety: {
    kicker: "05 · Financial invariants",
    heading: "Amanah backed by",
    headingMuted: "automated invariant tests.",
    headline: "Every critical rule is verified by dedicated test suites under tests/invariants/.",
    body: "Mashjid Hisab pairs strict server-side validation with 17 automated test files (11 backend invariant/transparency suites + 6 frontend unit tests) so balances stay accurate as the ledger grows.",
    points: [
      "Restricted fund isolation blocks spending Zakat on operating bills",
      "Sum of fund balances reconciled against cash safes and bank accounts",
      "PostgreSQL idempotency keys prevent duplicate mobile submissions",
      "Reversible void math preserves an immutable audit trail",
    ],
  },
  features: [
    "Dual-control maker-checker approvals for disbursements and box counts",
    "Segregated General and Restricted funds (Zakat, Sadaqah, Construction, Madrasa)",
    "Multi-tenant mosque switcher with 6 role-scoped permission levels",
    "Two-person Jummah & Eid cash box counting sessions with witness sign-offs",
    "Read-only public transparency portal at /m/[slug] with zero donor PII",
    "Public receipt authentication at /verify-receipt/[code] without login",
  ],
  result: {
    kicker: "07 · Result",
    heading: "Production-hardened",
    headingMuted: "multi-tenant governance.",
    body: "Shipped live at mashjid.sojibahmed.xyz with 16 applied Neon Postgres migrations, 23 REST API modules, 35 App Router pages, a Super Admin console, and a motion-led public landing page.",
  },
  stats: [
    { value: "28", label: "Prisma models", note: "26 enums · 16 migrations" },
    { value: "23", label: "REST API modules", note: "22 domain + Super Admin" },
    { value: "35", label: "App Router pages", note: "32 app + 3 admin" },
    { value: "17", label: "Test files", note: "11 invariants + 6 UI" },
  ],
  learned:
    "A mosque management system succeeds not when it has the most charts, but when a donor can check a receipt code and a treasurer can sleep calmly before Friday's count.",
  nextSlug: "stylqo",
  cta: {
    heading: "Have something to build?",
    subtext:
      "If you need a secure, multi-tenant web app or financial workflow, get in touch and let's design it right from the data model up.",
    primaryLabel: "Get in touch",
  },
};
