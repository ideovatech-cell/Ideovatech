export interface Link {
  label: string;
  href: string;
}

export type MockupVariant =
  | "hero"
  | "gallery"
  | "dashboard"
  | "dashboardDetailed"
  | "showcase"
  | "split"
  | "tiles"
  | "columns";

export type WorkCategory = "deck" | "sales" | "corp" | "pub" | "web";

export interface CaseStudy {
  industry: string;
  duration: string;
  about: string;
  process: string[];
  caseStudyHref?: string;
}

export interface Project {
  name: string;
  meta: string;
  category: WorkCategory;
  mockup?: MockupVariant;
  cover?: string;
  images?: string[];
  study?: CaseStudy;
  url?: string;
  tint?: string;
}

export interface Service {
  title: string;
  tags: string[];
  description: string;
  action: string;
}

export interface Stat {
  value: string;
  suffix?: string;
  label: string;
}

export interface ComparisonRow {
  feature: string;
  /** One value per column in `comparisonColumns`, in the same order. */
  values: boolean[];
}

export interface Step {
  title: string;
  description: string;
}

export interface Result {
  amount: string;
  quote: string;
  client: string;
  industry: string;
  featured?: boolean;
}

export interface Plan {
  name: string;
  summary: string;
  features: string[];
  cta: string;
  tag?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
