import type { CaseStudy } from "./types";

export const stylqoCaseStudy: CaseStudy = {
  slug: "stylqo",
  index: "04",
  title: "STYLQO: Cash-on-Delivery apparel retail built for Bangladesh",
  shortTitle: "STYLQO",
  seoTitle: "STYLQO — Full-Stack Clothing eCommerce Platform",
  seoDescription:
    "Case study for STYLQO, a modern clothing eCommerce platform engineered with 18 data models and a custom Next.js storefront.",
  subtitle:
    "A full-stack clothing storefront and operations dashboard on Next.js 16, React 19, Prisma 7, and PostgreSQL — built for guest COD checkout and zero-code campaign control.",
  accent: "#3A2213",
  accentSoft: "#F5EFE9",
  showcaseBg: "#F3EEE7",
  category: "Full-stack · eCommerce",
  platform: "Web · Store + Admin",
  year: "2026",
  dateLabel: "December 2026",
  status: "Live · In progress",
  role: "Full-stack engineer — storefront, admin operations, schema, and audit fixes",
  environmentLabel: "Market focus",
  environmentValue: "Bangladesh COD apparel · BDT integer pricing",
  stack: [
    "Next.js 16.5",
    "React 19",
    "Prisma 7",
    "PostgreSQL",
    "Cloudflare R2",
    "Redis",
    "Resend",
  ],
  links: {
    source: {
      label: "Source code",
      href: "https://github.com/aminur-islam-sojib/stylqo",
    },
  },
  coverImage: "/images/stylqo/cover.webp",
  heroBadge: {
    value: "18 models",
    label: "7-state COD order pipeline",
  },
  summary:
    "STYLQO is a full-stack clothing storefront and operations dashboard built on Next.js 16, React 19, Prisma 7, and PostgreSQL — engineered to eliminate checkout friction for guest buyers while giving store staff full control over inventory, coupons, hero campaigns, and COD fulfillment.",
  problem: {
    heading: "Generic eCommerce starters assume card payments.",
    headingMuted: "Local apparel retail runs on Cash on Delivery.",
    paragraphs: [
      "In Bangladesh, the majority of online apparel orders are completed via Cash on Delivery (COD) by mobile shoppers who prefer not to create an account or prepay by card. Generic starters optimize for Stripe card capture and single-step fulfillment, leaving store owners juggling spreadsheets, missed phone confirmations, and oversold sizes.",
      "STYLQO mirrors the real local operational loop: a guest checks out in under a minute with normalized Bangladeshi phone validation (01XXXXXXXXX) and district-based shipping zones. Orders enter a PENDING_CONFIRMATION queue where staff confirm by phone, pack, assign a courier tracking ID (such as Steadfast or Pathao), and track returns or stock restoration without leaving the dashboard.",
    ],
  },
  goals: [
    {
      metric: "< 1 min",
      title: "Guest-first COD checkout",
      description:
        "Normalized 01XXXXXXXXX phone validation, server-calculated BDT totals, and live coupons.",
    },
    {
      metric: "7 states",
      title: "Explicit order pipeline",
      description:
        "From PENDING_CONFIRMATION through DELIVERED, CANCELLED, or RETURNED with immutable snapshots.",
    },
    {
      metric: "0 deploys",
      title: "Client-managed storefront",
      description:
        "Hero slides, announcement bar, coupons, and shipping zones editable straight inside /admin.",
    },
    {
      metric: "23 fixes",
      title: "Audited & hardened",
      description:
        "Structured code audit uncovered 23 findings followed by targeted security and runtime fixes.",
    },
  ],
  architecture: {
    kicker: "02 · System architecture",
    heading: "Storefront and operations,",
    headingMuted: "co-located in one typed Next.js 16 app.",
    intro:
      "Route groups (store), (admin), and (auth) share one Next.js 16 App Router codebase with Partial Prerendering (cacheComponents) and React Compiler enabled. Reads use cacheTag and cacheLife; mutations run through Zod-validated Server Actions and PostgreSQL transactions.",
    nodes: [
      {
        step: "01",
        title: "Storefront (store)",
        stack: "11 routes · RSC · Motion",
        detail:
          "Editorial hero carousel, 3-tier related products, wishlists, order tracking, and guest COD checkout.",
      },
      {
        step: "02",
        title: "Admin UI (admin)",
        stack: "13 routes · Recharts · R2",
        detail:
          "Revenue dashboards, 7-state COD order queue, variant stock, hero slides, coupons, and shipping zones.",
      },
      {
        step: "03",
        title: "Server Layer",
        stack: "9 actions · 7 API routes · Zod",
        detail:
          "Transactional stock checks, coupon validation, jose cookie auth with sessionVersion revocation, and rate limits.",
      },
      {
        step: "04",
        title: "Data & Infra",
        stack: "PostgreSQL · Redis · R2 · Resend",
        detail:
          "18 normalized Prisma 7 models, ioredis caching, Cloudflare R2 presigned uploads, and transactional emails.",
      },
    ],
  },
  galleryLayout: "desktop",
  galleryHeading: {
    kicker: "03 · Product walkthrough",
    heading: "Editorial storefront meets",
    headingMuted: "day-to-day COD operations.",
    intro:
      "From the campaign hero carousel and guest checkout to the 7-state order queue, client-managed hero slides, coupons, and Bangladesh shipping zones.",
  },
  screens: [
    {
      id: "hero",
      label: "01 · Storefront hero",
      title: "Campaign carousel & announcement bar",
      caption:
        "Dynamic hero slides managed from /admin/hero with automatic fallback to three default editorial slides.",
      image: "/images/stylqo/hero.webp",
      highlight: "Client-managed",
      span: "wide",
    },
    {
      id: "product",
      label: "02 · Product page",
      title: "Variants, BDT pricing & COD clarity",
      caption:
        "Size/color swatches, live low-stock warning, delivery zone rates, and 3-tier related products fallback.",
      image: "/images/stylqo/product.webp",
      highlight: "3-tier recs",
    },
    {
      id: "checkout",
      label: "03 · Guest checkout",
      title: "One-minute Cash on Delivery order",
      caption:
        "Normalized 01XXXXXXXXX BD phone input, district selector, delivery zone fee, and live coupon validation.",
      image: "/images/stylqo/checkout.webp",
      highlight: "Guest COD",
    },
    {
      id: "admin-dashboard",
      label: "04 · Admin overview",
      title: "Revenue charts & store pulse",
      caption:
        "Live order totals, BDT revenue trendline (7D/30D/90D/1Y), recent orders, and low-stock variant alert.",
      image: "/images/stylqo/admin-dashboard.webp",
      highlight: "Recharts",
      span: "wide",
    },
    {
      id: "admin-orders",
      label: "05 · Order pipeline",
      title: "Seven-state COD fulfillment",
      caption:
        "Filter 24 demo orders across Pending Confirmation, Confirmed, Packed, Dispatched, Delivered, Cancelled, and Returned.",
      image: "/images/stylqo/admin-orders.webp",
      highlight: "7 statuses",
    },
    {
      id: "admin-products",
      label: "06 · Inventory",
      title: "Catalog & variant stock control",
      caption:
        "Active, Draft, and Archived products with per-variant stock counts and quick edit controls.",
      image: "/images/stylqo/admin-products.webp",
      highlight: "Variant stock",
    },
    {
      id: "admin-hero",
      label: "07 · Hero manager",
      title: "Edit homepage slides without code",
      caption:
        "Cloudflare R2 image uploads, sort ordering, visibility toggles, and safe URL validation inside /admin/hero.",
      image: "/images/stylqo/admin-hero.webp",
      highlight: "R2 uploads",
    },
    {
      id: "admin-coupons",
      label: "08 · Coupons",
      title: "Percentage & fixed BDT discounts",
      caption:
        "Usage limits, minimum order thresholds, caps, expiration dates, and instant active/pause toggles.",
      image: "/images/stylqo/admin-coupons.webp",
      highlight: "Server-validated",
    },
  ],
  deepDives: {
    kicker: "04 · Audit & engineering fixes",
    heading: "A structured audit found 23 items —",
    headingMuted: "key fixes shipped in focused passes.",
    items: [
      {
        tag: "Checkout bug",
        title: "Aligned coupon discount contract",
        body: "/api/coupons/validate returned discountAmount while the checkout client read data.discount, keeping every discount at ৳0. Aligning the contract fixed both percentage and fixed BDT deductions.",
      },
      {
        tag: "Next.js 16 PPR",
        title: "Dynamic signal & prerender safety",
        body: "Added isNextDynamicSignal() so StoreShell rethrows HANGING_PROMISE_REJECTION and AbortError cleanly, and isolated new Date().getFullYear() inside a cached CurrentYear Server Component.",
      },
      {
        tag: "Zero-code CMS",
        title: "Admin-managed hero campaigns",
        body: "Moved hardcoded homepage slides into a HeroSlide Prisma model with Cloudflare R2 uploads under hero/, staff-guarded actions, and tagged cache invalidation.",
      },
    ],
  },
  decisions: [
    {
      decision: "Integer BDT pricing & snapshots",
      why: "Prevents rounding drift and preserves immutable purchase-time OrderItem records even if product prices change later",
    },
    {
      decision: "3-tier related products fallback",
      why: "Fills up to 4 items via same category → same collection → newest active products so product pages never look empty",
    },
    {
      decision: "GPU-only storefront motion",
      why: "LazyMotion + domAnimation animates only opacity and y with reducedMotion='user', keeping /admin fast and untouched",
    },
    {
      decision: "Cloudflare R2 presigned uploads",
      why: "Offloads heavy product and hero image bytes directly to object storage via /api/uploads/presign",
    },
    {
      decision: "Idempotent demo seed script",
      why: "Populates 9 products, 4 coupon states, 4 customers, and 10 orders across every OrderStatus over the last 14 days",
    },
  ],
  dataSafety: {
    kicker: "05 · Security & reliability",
    heading: "Server-validated money,",
    headingMuted: "stock, and order transitions.",
    headline: "Every checkout total, coupon rule, and status transition is enforced on the server.",
    body: "Backed by 8 automated test suites covering auth security, order state transitions, stock rules, and safe redirects — plus signed jose session cookies with sessionVersion revocation.",
    points: [
      "Normalized Bangladeshi phone validation (01XXXXXXXXX)",
      "Server-calculated integer BDT totals and coupon checks",
      "Signed jose cookies with bcryptjs hashing & session revocation",
      "8 automated test suites for auth, stock, and order rules",
    ],
  },
  features: [
    "Guest-first COD checkout with district-based shipping zones (৳70 / ৳100 / ৳130)",
    "Seven-state order pipeline with immutable item snapshots and status history",
    "Client-managed homepage Hero Slides with Cloudflare R2 uploads",
    "3-tier 'You May Also Like' product recommendations on every PDP",
    "Percentage and fixed BDT coupons with min-order caps and usage limits",
    "Roadmap ready for bKash, Nagad, SSLCommerz, and Steadfast/Pathao webhooks",
  ],
  result: {
    kicker: "07 · Result",
    heading: "Built for real retail,",
    headingMuted: "actively evolving in 2026.",
    body: "STYLQO brings together 18 Prisma models, 13 staff-protected admin routes, 11 storefront routes, 9 server action modules, 7 API handlers, and 8 automated test suites into one cohesive Bangladesh COD eCommerce platform.",
  },
  stats: [
    { value: "18", label: "Prisma models", note: "Catalog, cart & COD" },
    { value: "24", label: "App routes", note: "11 store + 13 admin" },
    { value: "23", label: "Audit findings", note: "Tracked & hardened" },
    { value: "8", label: "Test suites", note: "Auth, stock & orders" },
  ],
  learned:
    "Treating money, inventory, and hero campaigns as server-validated data — never hardcoded client state — turned a starter storefront into something a real retail team can run daily.",
  nextSlug: "voice-typer",
  cta: {
    heading: "Have something to build?",
    subtext:
      "If you need a fast eCommerce storefront or custom operations dashboard, get in touch and let's build it around your real workflow.",
    primaryLabel: "Get in touch",
  },
};
