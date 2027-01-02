import type { CaseStudy, HeroPalette } from "./types";
import { daybookCaseStudy } from "./daybook";
import { drivesyncCaseStudy } from "./drivesync";
import { mashjidHisabCaseStudy } from "./mashjid-hisab";
import { stylqoCaseStudy } from "./stylqo";
import { voiceTyperCaseStudy } from "./voice-typer";

export type * from "./types";

export const HERO_PALETTES: Record<string, HeroPalette> = {
  daybook: {
    bg: "#130A05",
    glow1: "#F2541B",
    glow2: "#FF9F43",
    dot: "#FF7847",
  },
  drivesync: {
    bg: "#070D1C",
    glow1: "#1D5EE6",
    glow2: "#38BDF8",
    dot: "#60A5FA",
  },
  "mashjid-hisab": {
    bg: "#05140F",
    glow1: "#0A6B4D",
    glow2: "#34D399",
    dot: "#34D399",
  },
  stylqo: {
    bg: "#140D09",
    glow1: "#8B6248",
    glow2: "#D4A373",
    dot: "#D4A373",
  },
  "voice-typer": {
    bg: "#070814",
    glow1: "#38BDF8",
    glow2: "#7C3AED",
    dot: "#818CF8",
  },
};

export function getPalette(slug: string, fallbackAccent: string): HeroPalette {
  return (
    HERO_PALETTES[slug] ?? {
      bg: "#0B0C12",
      glow1: fallbackAccent,
      glow2: fallbackAccent,
      dot: fallbackAccent,
    }
  );
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  daybook: daybookCaseStudy,
  drivesync: drivesyncCaseStudy,
  "mashjid-hisab": mashjidHisabCaseStudy,
  stylqo: stylqoCaseStudy,
  "voice-typer": voiceTyperCaseStudy,
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES[slug];
}

export function getAllCaseStudySlugs(): string[] {
  return Object.keys(CASE_STUDIES);
}
