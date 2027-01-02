import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import { MotionConfig } from "framer-motion";
import { LenisProvider } from "@/components/LenisProvider";
import { ChromeOverlays } from "@/components/ChromeOverlays";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-it",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jm",
  display: "swap",
});

const bgDisplay = localFont({
  src: "../../public/fonts/bg-800.woff2",
  weight: "800",
  style: "normal",
  variable: "--font-bg",
  display: "block",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sojibahmed.xyz"),
  title: {
    default: "Sojib Ahmed — Full-Stack Next.js & SaaS Developer",
    template: "%s | Sojib Ahmed",
  },
  description:
    "Aminur Islam Sojib is a full-stack Next.js & TypeScript developer in Dhaka, Bangladesh building SaaS MVPs, fintech apps, eCommerce, and native desktop tools.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://sojibahmed.xyz",
    siteName: "Sojib Ahmed",
    title: "Sojib Ahmed — Full-Stack Next.js & SaaS Developer",
    description:
      "Aminur Islam Sojib is a full-stack Next.js & TypeScript developer in Dhaka, Bangladesh building SaaS MVPs, fintech apps, eCommerce, and native desktop tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sojib Ahmed — Full-Stack Next.js & SaaS Developer",
    description:
      "Aminur Islam Sojib is a full-stack Next.js & TypeScript developer in Dhaka, Bangladesh building SaaS MVPs, fintech apps, eCommerce, and native desktop tools.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable} ${bgDisplay.variable}`}
    >
      <body>
        <MotionConfig reducedMotion="user">
          <LenisProvider>
            <ChromeOverlays />
            {children}
          </LenisProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
