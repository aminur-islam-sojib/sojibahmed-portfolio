export interface CaseStudyMetric {
  value: string;
  label: string;
  note?: string;
}

export interface CaseStudyScreen {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  highlight?: string;
  span?: "wide" | "normal";
}

export interface CaseStudyPhase {
  step: string;
  title: string;
  summary: string;
}

export interface CaseStudyDecision {
  decision: string;
  why: string;
}

export interface ApkStage {
  label: string;
  subtitle: string;
  sizeMb: number;
  displaySize: string;
  tone: "muted" | "accent" | "ink";
}

export interface ArchitectureNode {
  step: string;
  title: string;
  stack: string;
  detail: string;
}

export interface DeepDiveCard {
  tag: string;
  title: string;
  body: string;
}

export interface ThemeCompare {
  lightLabel: string;
  darkLabel: string;
  lightImage: string;
  darkImage: string;
  caption: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  accentSoft: string;
  showcaseBg: string;
  category: string;
  platform: string;
  year: string;
  dateLabel: string;
  status: string;
  role: string;
  environmentLabel: string;
  environmentValue: string;
  stack: string[];
  links: {
    live?: { label: string; href: string };
    source?: { label: string; href: string };
  };
  coverImage: string;
  heroBadge: {
    value: string;
    label: string;
  };
  summary: string;
  problem: {
    heading: string;
    headingMuted: string;
    paragraphs: string[];
    inspiration?: string;
  };
  goals: {
    metric: string;
    title: string;
    description: string;
  }[];
  versions?: {
    kicker: string;
    heading: string;
    headingMuted: string;
    intro: string;
    first: {
      tag: string;
      title: string;
      size: string;
      stack: string;
      body: string;
    };
    rebuild: {
      tag: string;
      title: string;
      size: string;
      stack: string;
      body: string;
    };
  };
  phases?: CaseStudyPhase[];
  architecture?: {
    kicker: string;
    heading: string;
    headingMuted: string;
    intro: string;
    nodes: ArchitectureNode[];
  };
  themeCompare?: ThemeCompare;
  galleryLayout: "phone" | "desktop";
  galleryHeading: {
    kicker: string;
    heading: string;
    headingMuted: string;
    intro: string;
  };
  screens: CaseStudyScreen[];
  deepDives?: {
    kicker: string;
    heading: string;
    headingMuted: string;
    items: DeepDiveCard[];
  };
  decisions?: CaseStudyDecision[];
  dataSafety: {
    kicker: string;
    heading: string;
    headingMuted: string;
    headline: string;
    body: string;
    points: string[];
  };
  features: string[];
  apkStages?: ApkStage[];
  result: {
    kicker: string;
    heading: string;
    headingMuted: string;
    body: string;
  };
  stats: CaseStudyMetric[];
  learned: string;
  nextSlug?: string;
  cta: {
    heading: string;
    subtext: string;
    primaryLabel: string;
  };
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  daybook: {
    slug: "daybook",
    index: "01",
    title: "DayBook: rebuilding a 35 MB expense tracker as a 1.74 MB native app",
    shortTitle: "DayBook",
    subtitle:
      "An open-source Android app for tracking daily expenses, income, transfers, and loans across cash, card, bKash, and Nagad.",
    accent: "#F2541B",
    accentSoft: "#FFF1EA",
    showcaseBg: "#FFF1E8",
    category: "Fintech · Android",
    platform: "Android 8+",
    year: "2026",
    dateLabel: "December 2026",
    status: "Open source",
    role: "Product decisions, design direction, development and testing",
    environmentLabel: "Test device",
    environmentValue: "Vivo Y11 (2019) · 3 GB RAM · Android 9",
    stack: ["Kotlin", "Jetpack Compose", "SQLite", "Compose Canvas"],
    links: {
      live: { label: "Live site", href: "https://daybook.sojibahmed.xyz" },
      source: {
        label: "Source code",
        href: "https://github.com/aminur-islam-sojib/dailybook",
      },
    },
    coverImage: "/images/daybook/cover.webp",
    heroBadge: {
      value: "35 → 1.74 MB",
      label: "~95% smaller release APK",
    },
    summary:
      "DayBook is an open-source Android app for tracking daily expenses and income across cash, card, bKash and Nagad. I first built it with React Native and Expo, then rebuilt it in Kotlin and Jetpack Compose. The release APK went from 35 MB to 1.74 MB.",
    problem: {
      heading: "Everyday money moves across accounts.",
      headingMuted: "Recording it should feel instant.",
      paragraphs: [
        "Money in daily life moves between cash, a card, bKash and Nagad, and some of it is lent or borrowed. I wanted one place to record all of it, quickly, on an ordinary phone.",
      ],
      inspiration: "The design idea was inspired by Coin Pie.",
    },
    goals: [
      {
        metric: "3 taps",
        title: "Fast daily entry",
        description: "Adding an expense takes three taps plus typing the amount.",
      },
      {
        metric: "3 GB RAM",
        title: "Runs on a slow phone",
        description: "Tested on a Vivo Y11 (2019) running Android 9.",
      },
      {
        metric: "Local-first",
        title: "Data stays on the phone",
        description:
          "Optional folder or Google Drive backup when you want an extra copy.",
      },
      {
        metric: "~95% smaller",
        title: "Tiny release footprint",
        description:
          "Keep the app lean instead of shipping a heavy cross-platform runtime.",
      },
    ],
    versions: {
      kicker: "02 · The rebuild",
      heading: "Exact copy first,",
      headingMuted: "improvements later.",
      intro:
        "The rebuild happened in six shippable phases. Every phase had to build, install, and work cleanly on its own before moving to the next.",
      first: {
        tag: "v1 · First version",
        title: "React Native + Expo",
        size: "35 MB APK",
        stack: "Expo · TypeScript · SQLite + Drizzle · Hand-drawn donut",
        body: "It worked, but the release APK was 35 MB, even when built for only one processor type (arm64). For a simple expense tracker, that was too large.",
      },
      rebuild: {
        tag: "v2 · The rebuild",
        title: "Kotlin + Jetpack Compose",
        size: "1.74 MB APK",
        stack: "Compose foundation · Android SQLite · Canvas charts",
        body: "An exact copy first and improvements later. Built in phases where every phase had to build, install, and work cleanly on its own before moving forward.",
      },
    },
    phases: [
      {
        step: "01",
        title: "Foundation",
        summary:
          "Core SQLite schema, integer money math, backup compatibility, and under 1 MB base APK.",
      },
      {
        step: "02",
        title: "Home",
        summary:
          "Expenses, Income, and Loans tabs with the hand-drawn donut chart and 3-tap entry.",
      },
      {
        step: "03",
        title: "Categories & statistics",
        summary:
          "Custom icons and colors with week, month, year, and custom-range Canvas bar charts.",
      },
      {
        step: "04",
        title: "Loans",
        summary:
          "Lending and borrowing tracked per person with open and settled status.",
      },
      {
        step: "05",
        title: "Accounts",
        summary:
          "Cash, card, bKash, and Nagad balances, transfers with fees, and balance corrections.",
      },
      {
        step: "06",
        title: "Settings & import",
        summary:
          "Folder and Google Drive backup, CoinPie import, plus light and dark themes.",
      },
    ],
    galleryLayout: "phone",
    galleryHeading: {
      kicker: "03 · Core screens",
      heading: "Designed for speed,",
      headingMuted: "drawn without bloat.",
      intro:
        "Four core surfaces from the Kotlin build — home entry, custom Compose Canvas statistics, per-person lending, and multi-account transfers.",
    },
    screens: [
      {
        id: "home",
        label: "01 · Home",
        title: "Expenses at a glance",
        caption:
          "Tabbed home view for Expenses, Income, and Loans with a Compose Canvas donut chart and instant + Income / − Expenses actions.",
        image: "/images/daybook/home.webp",
        highlight: "3 taps + amount",
      },
      {
        id: "stats",
        label: "02 · Statistics",
        title: "Week, month, year, or custom",
        caption:
          "Daily spending bar chart drawn on Compose Canvas with period comparison, daily average line, and highest-spend day callout.",
        image: "/images/daybook/stats.webp",
        highlight: "Zero chart library",
      },
      {
        id: "loans",
        label: "03 · Lend & Borrow",
        title: "Tracked per person",
        caption:
          "Separate totals for what you'll get and what you'll give, split into Open and Settled lists with quick I gave / I got buttons.",
        image: "/images/daybook/loans.webp",
        highlight: "Clear open vs. settled",
      },
      {
        id: "accounts",
        label: "04 · Accounts",
        title: "Cash, card, bKash & Nagad",
        caption:
          "Period balances, money in vs. out, balance corrections, and transfers including fees — all tracked inside one local ledger.",
        image: "/images/daybook/accounts.webp",
        highlight: "Transfers + fees",
      },
    ],
    decisions: [
      {
        decision: "Jetpack Compose foundation only, no Material 3",
        why: "Smaller app, with components styled to match the first version",
      },
      {
        decision: "Android's own SQLite instead of Room",
        why: "The existing SQL carried over, partial unique indexes were possible, and builds were faster",
      },
      {
        decision: "Charts drawn on Compose Canvas",
        why: "No chart library needed for a donut and bars",
      },
      {
        decision: "No dependency injection or navigation library",
        why: "A simple back stack of screens was enough",
      },
      {
        decision: "Money stored as whole minor units",
        why: "Avoids decimal rounding errors",
      },
    ],
    dataSafety: {
      kicker: "05 · Data safety",
      heading: "Zero balance drift",
      headingMuted: "across the rewrite.",
      headline: "Changing technology must not change anyone's balance.",
      body: "The Kotlin app reads the exact same backup format as the React Native app. After the first phase, both apps were compared using a backup of real data: monthly totals and account balances matched, and the backup was written back byte for byte.",
      points: [
        "Same backup format across React Native and Kotlin",
        "Monthly totals & account balances matched on real data",
        "Backup written back byte for byte after Phase 1",
        "Automated tests ported alongside every feature",
      ],
    },
    features: [
      "Expenses and income with categories, icons and colours",
      "Multiple accounts and transfers, including fees",
      "Lending and borrowing, tracked per person",
      "Statistics by week, month, year or a custom range",
      "Backup to a folder or, optionally, to Google Drive",
      "Import from a CoinPie backup, plus light and dark themes",
    ],
    apkStages: [
      {
        label: "React Native (Expo)",
        subtitle: "Release APK · arm64 only",
        sizeMb: 35,
        displaySize: "35 MB",
        tone: "muted",
      },
      {
        label: "Kotlin + Compose (Final)",
        subtitle: "With optional Google Drive backup",
        sizeMb: 1.74,
        displaySize: "1.74 MB",
        tone: "accent",
      },
      {
        label: "Kotlin (Pre-Drive)",
        subtitle: "All core features before Drive SDK",
        sizeMb: 1.5,
        displaySize: "~1.5 MB",
        tone: "ink",
      },
      {
        label: "Kotlin (Phase 1)",
        subtitle: "Foundation release milestone",
        sizeMb: 0.95,
        displaySize: "< 1 MB",
        tone: "ink",
      },
    ],
    result: {
      kicker: "07 · Result",
      heading: "35 MB down to",
      headingMuted: "1.74 MB.",
      body: "That is about 95% smaller. The first Kotlin phase was under 1 MB, and the app grew as features were added. Google Drive backup took it from about 1.5 MB to 1.74 MB, so the final size is above the 1 MB target. The codebase has over 200 automated tests, and I use the app daily.",
    },
    stats: [
      { value: "95%", label: "Smaller APK", note: "35 MB → 1.74 MB" },
      { value: "200+", label: "Automated tests", note: "Ported with features" },
      { value: "6", label: "Shippable phases", note: "Foundation to import" },
      { value: "Daily", label: "Real-world use", note: "Vivo Y11 · Android 9" },
    ],
    learned:
      "The framework is a product decision. React Native was a reasonable place to start, but for a small, offline, Android-only app where size matters, native Kotlin fit much better.",
    nextSlug: "drivesync",
    cta: {
      heading: "Have something to build?",
      subtext:
        "If you need a fast, focused app or website, get in touch and let's talk through the right stack for it.",
      primaryLabel: "Get in touch",
    },
  },

  drivesync: {
    slug: "drivesync",
    index: "02",
    title: "DriveSync: many Google Drive accounts in one file manager",
    shortTitle: "DriveSync",
    subtitle:
      "A free, open-source web app that connects several Google Drive accounts and S3 storage into one unified workspace.",
    accent: "#1D5EE6",
    accentSoft: "#EBF2FF",
    showcaseBg: "#EBF2FF",
    category: "Full-stack · Web App",
    platform: "Web + Self-host",
    year: "2026",
    dateLabel: "December 2026",
    status: "Open source",
    role: "Design direction and development",
    environmentLabel: "Scale tested",
    environmentValue: "9 connected cloud accounts",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "Express 5",
      "Prisma 7",
      "PostgreSQL",
      "Docker",
    ],
    links: {
      live: { label: "Live site", href: "https://drivesyncone.vercel.app" },
      source: {
        label: "Source code",
        href: "https://github.com/aminur-islam-sojib/drivesync",
      },
    },
    coverImage: "/images/drivesync/cover.webp",
    heroBadge: {
      value: "9 accounts",
      label: "Unified into one workspace",
    },
    summary:
      "DriveSync is a free, open-source web app that connects several Google Drive accounts, along with S3 storage, and lets you manage them from one place. Files, images and folders from every account appear in one workspace.",
    problem: {
      heading: "Personal, university, and work Drives.",
      headingMuted: "Finding one file shouldn't mean switching tabs.",
      paragraphs: [
        "Many people have separate personal, university, work and project Google accounts. Finding one file means switching between them. One account fills up while another sits almost empty, and before a large upload you have to work out which one has room.",
        "Connect each account once. DriveSync reads its files and folders, records them in one database and shows them together. The files themselves stay in your own Drive accounts or buckets.",
      ],
    },
    goals: [
      {
        metric: "1 view",
        title: "Unified browsing",
        description:
          "Files, folders, search, and filters across every connected account.",
      },
      {
        metric: "Smart routing",
        title: "Automatic upload target",
        description:
          "Route uploads by most free space, round robin, or priority order.",
      },
      {
        metric: "Resumable",
        title: "Chunked uploads",
        description:
          "Drag-and-drop uploads that track space reserved across batches.",
      },
      {
        metric: "AES-256-GCM",
        title: "Zero raw credentials",
        description:
          "Tokens and S3 keys encrypted at rest; passwords hashed with Argon2.",
      },
    ],
    architecture: {
      kicker: "02 · How it works",
      heading: "One frontend, one API,",
      headingMuted: "your own cloud storage underneath.",
      intro:
        "The Next.js frontend talks to an Express REST API. The API handles sign-in, talks to Google Drive and S3, and keeps file details in PostgreSQL through Prisma. Docker Compose runs the frontend, API and database together.",
      nodes: [
        {
          step: "01",
          title: "Frontend",
          stack: "Next.js 16 · React 19 · Tailwind",
          detail:
            "Unified file grid, light & dark themes, command search, in-app previews, and Markdown editor.",
        },
        {
          step: "02",
          title: "REST API",
          stack: "Express 5 · Auth · Routing Engine",
          detail:
            "Handles sign-in, account sync, chunked upload routing, and encrypted credential storage.",
        },
        {
          step: "03",
          title: "Metadata DB",
          stack: "PostgreSQL · Prisma 7",
          detail:
            "Indexes folder trees, file metadata, storage quotas, and encrypted OAuth/S3 credentials.",
        },
        {
          step: "04",
          title: "Cloud Storage",
          stack: "Google Drive · S3 Buckets",
          detail:
            "Actual files remain in your own Drive accounts or S3 buckets — nothing is locked in.",
        },
      ],
    },
    themeCompare: {
      lightLabel: "Light mode",
      darkLabel: "Dark mode",
      lightImage: "/images/drivesync/workspace-info.webp",
      darkImage: "/images/drivesync/workspace-dark.webp",
      caption:
        "Switch between light and dark themes across the unified file workspace, quick-access row, and right-hand details inspector.",
    },
    galleryLayout: "desktop",
    galleryHeading: {
      kicker: "03 · Product walkthrough",
      heading: "Every storage workflow,",
      headingMuted: "in one clean interface.",
      intro:
        "Browse unified files, track pooled storage quotas, configure upload routing strategies, connect Google Drive or S3 buckets, and write notes without leaving the app.",
    },
    screens: [
      {
        id: "workspace",
        label: "01 · Workspace",
        title: "All Drives unified",
        caption:
          "Combined view of folders and quick-access files across connected Google Drive accounts with instant search and type filters.",
        image: "/images/drivesync/workspace-light.webp",
        highlight: "Unified view",
        span: "wide",
      },
      {
        id: "storage",
        label: "02 · Storage pool",
        title: "Combined & per-account quotas",
        caption:
          "Pooled capacity breakdown (11.5 GB of 800 GB shown) paired with active routing strategy cards.",
        image: "/images/drivesync/storage.webp",
        highlight: "Live quotas",
      },
      {
        id: "settings",
        label: "03 · Settings",
        title: "Routing rules & security",
        caption:
          "Choose Most Free Space, Round Robin, or Priority Fill while managing connected accounts and AES-256 session security.",
        image: "/images/drivesync/settings.webp",
        highlight: "3 routing modes",
      },
      {
        id: "connect",
        label: "04 · Integrations",
        title: "Connect Google Drive or S3",
        caption:
          "Add multiple Google accounts and S3 buckets from one modal with instant sync and disconnect controls.",
        image: "/images/drivesync/connect-modal.webp",
        highlight: "Drive + S3",
      },
      {
        id: "markdown",
        label: "05 · Editor",
        title: "Built-in Markdown notes",
        caption:
          "Visual and Raw toggle with formatting toolbar, word count, read-time estimate, and direct save to cloud storage.",
        image: "/images/drivesync/markdown.webp",
        highlight: "Visual / Raw",
      },
      {
        id: "folder",
        label: "06 · Organization",
        title: "Color-coded folders & quick add",
        caption:
          "Create custom color-coded folders and launch uploads, notes, or new integrations straight from the sidebar.",
        image: "/images/drivesync/folder-modal.webp",
        highlight: "Custom colors",
      },
    ],
    deepDives: {
      kicker: "04 · Interesting problems",
      heading: "Under the hood,",
      headingMuted: "three details made it reliable.",
      items: [
        {
          tag: "Upload routing",
          title: "Choosing where an upload goes",
          body: "The user can pick a rule: the account with the most free space, round robin, or a priority order. Accounts without enough space are skipped, and stale storage figures are refreshed first. In a batch upload, space already claimed by earlier files is subtracted, so several files are not all sent to an account that can only hold one.",
        },
        {
          tag: "Incremental sync",
          title: "Keeping one view in step with many accounts",
          body: "A sync walks each Drive page by page, rebuilds the folder tree, adds new files, updates renamed or moved ones and marks removed ones as deleted.",
        },
        {
          tag: "Encryption",
          title: "Protecting account credentials",
          body: "Google tokens and S3 keys are encrypted with AES-256-GCM before they are stored. Account passwords are hashed with Argon2.",
        },
      ],
    },
    dataSafety: {
      kicker: "05 · Privacy & security",
      heading: "Your files stay yours.",
      headingMuted: "Tokens stay encrypted.",
      headline: "DriveSync indexes metadata — your files stay in your own accounts.",
      body: "Whether you use the public instance or self-host with Docker Compose, DriveSync keeps every file inside the original Google Drive or S3 bucket while locking down stored access credentials.",
      points: [
        "Google OAuth tokens encrypted with AES-256-GCM",
        "S3 secret keys encrypted before writing to PostgreSQL",
        "User passwords hashed with Argon2",
        "Full self-hosting stack via Docker Compose",
      ],
    },
    features: [
      "Shows files and folders from all connected accounts, with search and filters",
      "Shows the combined and per-account storage",
      "Picks which account receives an upload",
      "Supports drag-and-drop, resumable chunked uploads",
      "Previews images, video, audio, PDFs, code and text inside the app",
      "Includes a Markdown editor, a recycle bin and shareable links",
    ],
    result: {
      kicker: "07 · Result",
      heading: "One workspace for",
      headingMuted: "every cloud drive.",
      body: "DriveSync brings connecting accounts, browsing, uploading, previewing and sharing into one web app, with a public website and a self-hosting setup through Docker. Tested across 9 connected cloud accounts.",
    },
    stats: [
      { value: "9", label: "Accounts tested", note: "Unified in one pool" },
      { value: "3", label: "Routing strategies", note: "Free · RR · Priority" },
      { value: "AES-256", label: "Token encryption", note: "GCM + Argon2 auth" },
      { value: "Docker", label: "Self-host ready", note: "Compose stack" },
    ],
    learned:
      "Combining accounts is more than listing files. Storage limits, sync and permissions differ per account, and each one has to be handled without surprising the user.",
    nextSlug: "mashjid-hisab",
    cta: {
      heading: "Have something to build?",
      subtext:
        "If you need a full-stack web app, get in touch and let's map out the right architecture.",
      primaryLabel: "Get in touch",
    },
  },
  "mashjid-hisab": {
    slug: "mashjid-hisab",
    index: "03",
    title: "Mashjid Hisab: turning fragile mosque bookkeeping into verifiable amanah",
    shortTitle: "Mashjid Hisab",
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
  },
  stylqo: {
    slug: "stylqo",
    index: "04",
    title: "STYLQO: Cash-on-Delivery apparel retail built for Bangladesh",
    shortTitle: "STYLQO",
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
  },
  "voice-typer": {
    slug: "voice-typer",
    index: "05",
    title: "Voice Typer: 100% offline English & বাংলা voice typing for Linux",
    shortTitle: "Voice Typer",
    subtitle:
      "A 3.25 MiB universal dictation desktop app built with Tauri v2, Rust, React, TypeScript, and Telegram's open-source TinyASR engine — zero GPU, zero cloud API.",
    accent: "#5B4AE6",
    accentSoft: "#EFEFFF",
    showcaseBg: "#0A0B18",
    category: "Desktop · Rust",
    platform: "Linux (Tauri v2)",
    year: "2026",
    dateLabel: "2026",
    status: "Live · Open source",
    role: "Solo Builder · First Linux Desktop App",
    environmentLabel: "Platform",
    environmentValue: "Debian GNU/Linux 13 (trixie) · GNOME / Wayland",
    stack: [
      "Tauri v2",
      "Rust",
      "React",
      "TypeScript",
      "TinyASR",
      "TinyLID",
      "Silero VAD",
      "cpal",
      "wl-clipboard",
      "ydotool",
    ],
    links: {
      live: {
        label: "Visit website",
        href: "https://voice-typer.sojibahmed.xyz/",
      },
      source: {
        label: "Source code",
        href: "https://github.com/aminur-islam-sojib/voice-typer",
      },
    },
    coverImage: "/images/voice-typer/cover.webp",
    heroBadge: {
      value: "13× faster",
      label: "23.5 s → 1.79 s CPU decode",
    },
    summary:
      "Press F9 in any Linux text box, speak English or বাংলা naturally, press F9 or Enter, and clean Unicode text pastes directly at the cursor — all locally on CPU with a 3.25 MiB .deb installer.",
    problem: {
      heading: "Fast bilingual dictation on Linux",
      headingMuted: "shouldn't require a cloud API or a GPU.",
      paragraphs: [
        "Writing daily in both English and বাংলা across VS Code, Chrome, Telegram, and terminal tabs exposed an annoying gap on Linux desktops: most dictation tools either require a paid cloud API, struggle badly with Bengali accuracy, or demand heavy GPU-backed Whisper setups.",
        "When Telegram open-sourced TinyASR under Apache 2.0 — featuring a zero-dependency Rust inference engine and ~30–38 MB INT4-quantized Zipformer packs — I built Voice Typer so the entire capture, detection, decoding, and paste pipeline runs natively on local CPU.",
      ],
      inspiration:
        "Press F9 anywhere, speak naturally in English or বাংলা, and watch clean Unicode text land right at the cursor.",
    },
    goals: [
      {
        metric: "3.25 MiB",
        title: "Tiny standalone installer",
        description:
          "Ships without bundled 1 GB+ language packs; users download only the quantized models they need inside the app.",
      },
      {
        metric: "13× faster",
        title: "Natural CPU latency",
        description:
          "Multi-threaded single-pass decoding drops a 26.6–29.2 s clip from 23,512 ms down to 1,793 ms on the same CPU.",
      },
      {
        metric: "100% local",
        title: "Zero cloud dependency",
        description:
          "All audio capture, TinyLID language detection, TinyASR decoding, and history stay on your machine under ~/.local/share/voice-typer/models/.",
      },
    ],
    versions: {
      kicker: "01 · Performance optimization",
      heading: "Same CPU hardware,",
      headingMuted: "13× faster decoding.",
      intro:
        "Early end-to-end tests transcribed accurately, yet decoding a 29.2 s clip took 23,512 ms — far too slow for everyday dictation. Enabling up to 4 CPU threads and switching the final pass to single-pass tinyasr::Transcription transformed responsiveness.",
      first: {
        tag: "Baseline",
        title: "Streaming pass (single thread)",
        size: "23,512 ms",
        stack: "29.2 s clip · TinyLID 155 ms",
        body: "Accurate output, but waiting over 23 seconds after stopping a recording broke dictation flow across editors and terminals.",
      },
      rebuild: {
        tag: "Optimized",
        title: "Single-pass 4-thread decode",
        size: "1,793 ms",
        stack: "26.6 s clip · 456 ms on 8.1 s clip (beam=2, 4 hotwords)",
        body: "set_threads(4) with beam=1 (or beam=2–4 when hotwords are set) makes both long and short dictations feel near-instant on CPU.",
      },
    },
    architecture: {
      kicker: "02 · Architecture",
      heading: "Rust owns the pipeline;",
      headingMuted: "React renders two thin surfaces.",
      intro:
        "No background Python server and no warm GPU process. The Tauri v2 Rust backend orchestrates every latency-sensitive stage while React drives only the floating wave pill and settings window.",
      nodes: [
        {
          step: "01",
          title: "Global Triggers",
          stack: "GNOME · /dev/input",
          detail:
            "F9 / F10 global shortcuts plus a read-only /dev/input/event* Enter watcher armed only while recording.",
        },
        {
          step: "02",
          title: "Audio Capture",
          stack: "cpal · PipeWire",
          detail:
            "Captures F32/I16 audio, resamples to mono 16 kHz, and pushes lock-free AtomicU32 RMS levels to the pill.",
        },
        {
          step: "03",
          title: "Local Inference",
          stack: "TinyASR · TinyLID · VAD",
          detail:
            "Runs 4-thread Zipformer decoding (en-ru-uk / bn), ~152–158 ms Auto EN/BN detection, Silero VAD, and hotwords.",
        },
        {
          step: "04",
          title: "Wayland Paste",
          stack: "wl-copy · ydotool",
          detail:
            "Saves the current clipboard, copies UTF-8 output via wl-copy, triggers Ctrl+V with ydotool, and restores.",
        },
      ],
    },
    themeCompare: {
      lightLabel: "Google Colors pill",
      darkLabel: "Aurora Glow pill",
      lightImage: "/images/voice-typer/hero-google.webp",
      darkImage: "/images/voice-typer/hero-aurora.webp",
      caption:
        "Interactive preview on voice-typer.sojibahmed.xyz showing selectable pill wave themes — Google Colors, Minimal White, and Aurora Glow — with live EN/BN badge.",
    },
    galleryLayout: "desktop",
    galleryHeading: {
      kicker: "03 · Inside the app",
      heading: "Floating pill &",
      headingMuted: "Aurora Obsidian Settings UI.",
      intro:
        "Every screen from real daily usage on Debian 13 GNOME — floating cleanly over VS Code and Terminal, backed by a zero-image pure-CSS cosmic dark settings window.",
    },
    screens: [
      {
        id: "pill-vscode-preview",
        label: "Overlay · Live Preview",
        title: "Floating Wave Pill with live preview in VS Code",
        caption:
          "Always-on-top transparent overlay showing live partial words (~550 ms interval), RMS-reactive 5-bar waveform, and color-coded EN badge.",
        image: "/images/voice-typer/pill-vscode-preview.webp",
        highlight: "~550 ms preview",
        span: "wide",
      },
      {
        id: "pill-terminal",
        label: "Overlay · Terminal",
        title: "Listening directly inside Linux Terminal",
        caption:
          "Press F9 inside any terminal, browser field, or IDE. The pill launches under XWayland (GDK_BACKEND=x11) for reliable monitor-relative placement.",
        image: "/images/voice-typer/pill-terminal.webp",
      },
      {
        id: "settings-appearance",
        label: "Settings · Appearance",
        title: "Pill & Appearance",
        caption:
          "Choose from 6 monitor-relative screen positions and 3 wave presets (Google Colors, Minimal White, Aurora Glow) with a live Test Pill trigger.",
        image: "/images/voice-typer/settings-appearance.webp",
      },
      {
        id: "settings-audio",
        label: "Settings · Health",
        title: "Audio & System Health",
        caption:
          "PipeWire-filtered microphone selector paired with live green readiness dots for both ASR packs, Silero VAD, TinyLID, wl-clipboard, and ydotool.",
        image: "/images/voice-typer/settings-audio.webp",
      },
      {
        id: "settings-language",
        label: "Settings · Language",
        title: "Language & Custom Words",
        caption:
          "Pick default EN, BN, or Auto mode (switchable live via F10) and save custom hotwords to models/hotwords.txt for names, brands, and dev terms.",
        image: "/images/voice-typer/settings-language.webp",
      },
      {
        id: "settings-shortcuts",
        label: "Settings · Shortcuts",
        title: "Shortcuts & Behavior",
        caption:
          "One-click copyable GNOME shortcut commands for F9 toggle and F10 language switch, plus toggles for live preview, Enter finish, and clipboard restore.",
        image: "/images/voice-typer/settings-shortcuts.webp",
      },
    ],
    deepDives: {
      kicker: "04 · Engineering hurdles",
      heading: "Six real Wayland & Rust bugs",
      headingMuted: "solved on Debian 13 GNOME.",
      items: [
        {
          tag: "GNOME Focus",
          title: "Read-only /dev/input Enter watcher",
          body: "GNOME focus-stealing protection ignored win.set_focus(), blocking Enter on the floating pill. A read-only /dev/input/event* watcher armed only during recording fixed it with zero EVIOCGRAB risk.",
        },
        {
          tag: "Wayland Placement",
          title: "Reliable 6-spot floating pill",
          body: "GNOME Wayland ignored programmatic set_position() on floating windows. Launching the overlay under XWayland (GDK_BACKEND=x11) restored exact monitor-relative 6-spot placement.",
        },
        {
          tag: "First Launch",
          title: "Lazy model downloads without panics",
          body: "Wrapping models in Arc<Mutex<Option<...>>> lets the 3.25 MiB model-less .deb launch cleanly on fresh PCs, download only needed packs, and hot-reload them straight into RAM.",
        },
      ],
    },
    decisions: [
      {
        decision: "Sparse checkout of TinyASR src & include only",
        why: "Avoided 1 GB+ of bundled language packs in the repository and kept the .deb release at 3.25 MiB.",
      },
      {
        decision: "Async stop_recording + spawn_blocking + opt-level=3",
        why: "Prevented synchronous thread join() from freezing the Tauri window during decoding.",
      },
      {
        decision: "pactl list sources (skipping .monitor) + filtered cpal",
        why: "Replaced noisy ALSA virtual aliases (surround*, dmix, null) with clean real microphones.",
      },
      {
        decision: "Pure-CSS Aurora Obsidian Glass UI",
        why: "Zero external background images, dark WebKitGTK dropdown styling, and crisp edge-to-edge native framing.",
      },
    ],
    dataSafety: {
      kicker: "05 · Footprint & Privacy",
      heading: "Small binary, modular packs,",
      headingMuted: "zero data leaves your PC.",
      headline: "Every audio frame and transcript stays 100% local on CPU.",
      body: "Install the 3.25 MiB .deb once, then download only the quantized packs you need from inside the app — en-ru-uk.tzf.gz (33.4 MB), bn.tzf.gz (35.8 MB), tinylid.bin.gz (3.88 MB), and silero_vad.onnx.gz (1.94 MB).",
      points: [
        "Voice.Typer_0.1.0_amd64.deb standalone installer: 3.25 MiB",
        "English INT4 Zipformer pack (en-ru-uk.tzf.gz): 33.4 MB",
        "Bengali INT4 Zipformer pack (bn.tzf.gz): 35.8 MB",
        "TinyLID 78-language pack (3.88 MB) + Silero VAD (1.94 MB)",
      ],
    },
    features: [
      "Universal F9 start/stop dictation and F10 mid-recording EN ↔ বাংলা switching",
      "Floating wave pill with 3 themes, 6 positions, and optional ~550 ms live preview",
      "4-thread single-pass TinyASR decoding with 152–158 ms TinyLID auto-detection",
      "Persistent custom hotwords (hotwords.txt) for names, brands, and technical terms",
      "Clipboard save/restore around wl-copy + ydotool Ctrl+V pasting on Wayland",
      "System tray close-to-background and live System Health readiness checks",
    ],
    result: {
      kicker: "06 · Result",
      heading: "My first Linux desktop app,",
      headingMuted: "shipped fast and open source.",
      body: "Voice Typer v0.1.0 turns Telegram's open-source TinyASR engine into a practical daily dictation tool — cutting long-clip CPU decode from 23,512 ms to 1,793 ms (13× faster), decoding 8.1 s clips in 456 ms, and packaging everything into a clean 3.25 MiB .deb.",
    },
    stats: [
      { value: "3.25 MiB", label: ".deb installer", note: "Lazy model download" },
      { value: "13×", label: "Faster decode", note: "23.5 s → 1.79 s" },
      { value: "456 ms", label: "Short-clip decode", note: "8.1 s, beam=2, 4 words" },
      { value: "~155 ms", label: "TinyLID detect", note: "Auto EN / BN mode" },
    ],
    learned:
      "Shipping a native Linux desktop app taught me that OS integration — Wayland focus rules, PipeWire mic enumeration, and non-blocking Rust commands — matters just as much as raw model speed.",
    nextSlug: "daybook",
    cta: {
      heading: "Want to try it or build something similar?",
      subtext:
        "Download the v0.1.0 .deb from the landing page, explore the Rust + Tauri v2 source, or reach out if you need fast local-first software built.",
      primaryLabel: "Get in touch",
    },
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES[slug];
}

export function getAllCaseStudySlugs(): string[] {
  return Object.keys(CASE_STUDIES);
}
