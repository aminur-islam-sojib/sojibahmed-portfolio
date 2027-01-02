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
  seoTitle?: string;
  seoDescription?: string;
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

export interface HeroPalette {
  bg: string;
  glow1: string;
  glow2: string;
  dot: string;
}

