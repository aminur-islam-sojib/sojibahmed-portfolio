import type { CaseStudy } from "./types";

export const drivesyncCaseStudy: CaseStudy = {
  slug: "drivesync",
  index: "02",
  title: "DriveSync: many Google Drive accounts in one file manager",
  shortTitle: "DriveSync",
  seoTitle: "DriveSync — Multi-Account Google Drive Manager",
  seoDescription:
    "Case study for DriveSync, a live open-source tool managing up to 9 Google Drive accounts from one clean interface.",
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
};
