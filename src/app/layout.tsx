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
    default: "Sojib Ahmed — Full-Stack Web & App Developer",
    template: "%s | Sojib Ahmed",
  },
  description:
    "Aminur Islam Sojib (Sojib Ahmed) builds full-stack web apps, fintech platforms, eCommerce systems, and native desktop & Android software in Dhaka, Bangladesh.",
  openGraph: {
    type: "website",
    url: "https://sojibahmed.xyz",
    siteName: "Sojib Ahmed",
    title: "Sojib Ahmed — Full-Stack Web & App Developer",
    description:
      "Full-stack web apps, fintech platforms, eCommerce systems, and native desktop & Android software.",
    images: [{ url: "/images/daybook/cover.webp", width: 1400, height: 1050 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sojib Ahmed — Full-Stack Web & App Developer",
    description:
      "Full-stack web apps, fintech platforms, eCommerce systems, and native desktop & Android software.",
    images: ["/images/daybook/cover.webp"],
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
