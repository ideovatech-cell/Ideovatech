// In your "@/types" file, replace the existing `Project` type with this
// (keep WorkCategory and MockupVariant as they are):

import { MockupVariant, WorkCategory } from "./types";

export type CaseStudy = {
  industry: string;
  duration: string;
  about: string;
  process: string[];
  caseStudyHref?: string;
};

export type Project = {
  name: string;
  meta: string;
  category: WorkCategory;
  mockup?: MockupVariant; // now optional – only used when there is no cover image
  cover?: string;
  images?: string[];
  study?: CaseStudy;
};
