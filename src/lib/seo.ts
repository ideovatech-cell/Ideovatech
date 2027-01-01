import { type Metadata } from 'next';

export const siteConfig = {
  name: 'IdeovaTech',
  title: 'IdeovaTech | Pitch Decks, Websites, UI/UX & Branding for Startups',
  description:
    'Professional pitch deck design, fundraising advisory, website development, and UI/UX for Pre-Seed and Seed startups. SaaS, AI, HealthTech, FinTech specialists.',
  url: 'https://ideovatech.com',
  ogImage: '/og-image.png',
  twitterHandle: '@ideovatech',
  locale: 'en_US',
  email: 'hello@ideovatech.com',
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: '%s | IdeovaTech',
  },
  description: siteConfig.description,
  keywords: [
    'pitch deck design',
    'fundraising advisory',
    'startup pitch deck',
    'SaaS pitch deck',
    'AI pitch deck',
    'FinTech pitch deck',
    'HealthTech pitch deck',
    'Pre-Seed funding',
    'Seed funding',
    'website development',
    'UI/UX design',
    'startup branding',
    'investor pitch',
    'pitch deck template',
    'financial modeling',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  icons: {
    icon: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: siteConfig.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code-here', // Replace with your actual code from Search Console
    yandex: 'your-yandex-verification',
  },
};

export function generatePageMetadata(
  title: string,
  description: string,
  path: string,
  keywords?: string[],
  image?: string
): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title,
    description,
    keywords: keywords?.join(', '),
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: image
        ? [
            {
              url: image,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : [
            {
              url: siteConfig.ogImage,
              width: 1200,
              height: 630,
              alt: siteConfig.title,
            },
          ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image || siteConfig.ogImage],
      creator: siteConfig.twitterHandle,
    },
    alternates: {
      canonical: url,
    },
  };
}

// JSON-LD Structured Data Schemas
export const structuredData = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    sameAs: [
      'https://twitter.com/ideovatech',
      'https://linkedin.com/company/ideovatech',
      'https://instagram.com/ideovatech',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Sales',
      email: siteConfig.email,
      availableLanguage: ['en'],
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US',
      addressRegion: 'Global',
    },
  },

  service: {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Pitch Deck Design & Fundraising Advisory',
    description: siteConfig.description,
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      '@type': 'Country',
      name: 'US',
    },
    serviceType: [
      'Pitch Deck Design',
      'Fundraising Advisory',
      'Financial Modeling',
      'Website Development',
      'UI/UX Design',
      'Branding',
    ],
  },

  faq: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What services does IdeovaTech offer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'IdeovaTech offers pitch deck design, financial modeling, website development, UI/UX design, and fundraising advisory for Pre-Seed and Seed startups.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which industries do you specialize in?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We specialize in SaaS & AI, HealthTech & BioTech, and FinTech startups.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much does a pitch deck cost?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Pricing depends on scope. Book a free 15-minute call for an exact quote.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you offer fundraising advisory?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide comprehensive fundraising advisory including investor targeting, pitch strategy, and financial modeling.',
        },
      },
      {
        '@type': 'Question',
        name: 'What stage startups do you work with?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We specialize in Pre-Seed and Seed stage startups preparing for their first institutional funding rounds.',
        },
      },
    ],
  },

  breadcrumb: (items: Array<{ name: string; url: string }>) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }),

  localBusiness: {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    areaServed: {
      '@type': 'Country',
      name: 'US',
    },
    priceRange: '$',
  },
};

