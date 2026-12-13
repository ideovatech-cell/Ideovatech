import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@fontsource/big-shoulders-display/600";
import "@fontsource/big-shoulders-display/800";
import "@fontsource/big-shoulders-display/900";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/700.css";
import "./globals.css";

import { site } from "@/data/site";
import SmoothScroll from "@/components/sections/SmoothScroll";
import SplashScreen from "@/components/sections/SplashScreen";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "IdeovaTech",
    "pitch deck design",
    "website development",
    "UI/UX design",
    "AI video",
    "branding",
  ],
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" data-splash-complete="false">
      <body>
        <SplashScreen />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
