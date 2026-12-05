import type { FaqItem } from "@/types";

export const faqs: FaqItem[] = [
  { question: "What services do you offer?", answer: "Pitch deck writing and design, presentation design, website development, UI/UX design, AI UGC and AI commercial videos, and branding. You can hire us for one project or ongoing work." },
  { question: "How long does a project take?", answer: "It depends on scope. A single-service project is quicker than a combined one. We agree a timeline with clear milestones before any work starts." },
  { question: "How much does a project cost?", answer: "Pricing depends on the service and scope, such as slides, pages, features or videos. Book a call for an exact quote." },
  { question: "Which tools and technologies do you use?", answer: "For presentations and design: PowerPoint, Canva, Illustrator and Gamma. For websites: mainly Next.js, React, Angular and ASP.NET Core." },
  { question: "Do you offer support after delivery?", answer: "Yes. Deck revisions, website edits and new brand or video assets can be arranged as ongoing work." },
  { question: "Can you work with clients remotely?", answer: "Yes. We work remotely with regular check-ins, clear milestones and fast replies across time zones." },
];

export const contactPromises = [
  "Expect a response within 24 hours",
  "NDA available on request",
  "Clear timelines before work starts",
];

export const serviceOptions = [
  "Pitch deck",
  "Presentation design",
  "Website development",
  "UI/UX design",
  "AI UGC / commercial video",
  "Branding",
];

export const budgetOptions = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
];
