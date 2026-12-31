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
    nextSlug: "daybook",
    cta: {
      heading: "Have something to build?",
      subtext:
        "If you need a full-stack web app, get in touch and let's map out the right architecture.",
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
