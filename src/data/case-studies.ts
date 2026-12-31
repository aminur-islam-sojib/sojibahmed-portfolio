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

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  accentSoft: string;
  category: string;
  platform: string;
  year: string;
  dateLabel: string;
  status: string;
  role: string;
  testDevice: string;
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
    paragraphs: string[];
    inspiration: string;
  };
  goals: {
    metric: string;
    title: string;
    description: string;
  }[];
  versions: {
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
  phases: CaseStudyPhase[];
  screens: CaseStudyScreen[];
  decisions: CaseStudyDecision[];
  dataSafety: {
    headline: string;
    body: string;
    points: string[];
  };
  features: string[];
  apkStages: ApkStage[];
  resultNote: string;
  stats: CaseStudyMetric[];
  learned: string;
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
    category: "Fintech · Android",
    platform: "Android 8+",
    year: "2026",
    dateLabel: "December 2026",
    status: "Open source",
    role: "Product decisions, design direction, development and testing",
    testDevice: "Vivo Y11 (2019) · 3 GB RAM · Android 9",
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
        summary: "Core SQLite schema, integer money math, backup compatibility, and under 1 MB base APK.",
      },
      {
        step: "02",
        title: "Home",
        summary: "Expenses, Income, and Loans tabs with the hand-drawn donut chart and 3-tap entry.",
      },
      {
        step: "03",
        title: "Categories & statistics",
        summary: "Custom icons and colors with week, month, year, and custom-range Canvas bar charts.",
      },
      {
        step: "04",
        title: "Loans",
        summary: "Lending and borrowing tracked per person with open and settled status.",
      },
      {
        step: "05",
        title: "Accounts",
        summary: "Cash, card, bKash, and Nagad balances, transfers with fees, and balance corrections.",
      },
      {
        step: "06",
        title: "Settings & import",
        summary: "Folder and Google Drive backup, CoinPie import, plus light and dark themes.",
      },
    ],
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
    resultNote:
      "That is about 95% smaller. The first Kotlin phase was under 1 MB, and the app grew as features were added. Google Drive backup took it from about 1.5 MB to 1.74 MB, so the final size is above the 1 MB target. The codebase has over 200 automated tests, and I use the app daily.",
    stats: [
      { value: "95%", label: "Smaller APK", note: "35 MB → 1.74 MB" },
      { value: "200+", label: "Automated tests", note: "Ported with features" },
      { value: "6", label: "Shippable phases", note: "Foundation to import" },
      { value: "Daily", label: "Real-world use", note: "Vivo Y11 · Android 9" },
    ],
    learned:
      "The framework is a product decision. React Native was a reasonable place to start, but for a small, offline, Android-only app where size matters, native Kotlin fit much better.",
    cta: {
      heading: "Have something to build?",
      subtext:
        "If you need a fast, focused app or website, get in touch and let's talk through the right stack for it.",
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
