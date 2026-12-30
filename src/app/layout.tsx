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
  title: "Sojib Ahmed — Product designer who ships code",
  description:
    "Sojib Ahmed designs fintech and commerce products and builds them in React. A portfolio concept by @ux_by_ayush.",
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
