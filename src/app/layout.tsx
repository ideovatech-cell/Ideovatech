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

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
         <SmoothScroll />
        {children}
        </body>
    </html>
  );
}
