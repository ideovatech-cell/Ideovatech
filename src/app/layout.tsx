import type { Metadata } from "next";
import type { ReactNode } from "react";
import { defaultMetadata } from "@/lib/seo";

import "@fontsource/big-shoulders-display/600";
import "@fontsource/big-shoulders-display/800";
import "@fontsource/big-shoulders-display/900";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/700.css";
import "./globals.css";

import SmoothScroll from "@/components/sections/SmoothScroll";
import SplashScreen from "@/components/sections/SplashScreen";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" data-splash-complete="false">
      <head>
        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'IdeovaTech',
              url: 'https://ideovatech.com',
              logo: 'https://ideovatech.com/logo.png',
              description:
                'Professional pitch deck design, fundraising advisory, website development, and UI/UX for Pre-Seed and Seed startups.',
              sameAs: [
                'https://twitter.com/ideovatech',
                'https://www.linkedin.com/company/ideovatech/',
                'https://www.instagram.com/ideovatech/',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'Sales',
                email: 'hello@ideovatech.com',
                availableLanguage: ['en'],
              },
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'US',
                addressRegion: 'Global',
              },
            }),
          }}
        />
      </head>
      <body>
        <GoogleAnalytics />
        <SplashScreen />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
