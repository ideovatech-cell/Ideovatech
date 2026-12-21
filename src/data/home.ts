import type { MockupVariant, Stat, Step } from "@/types";

export const heroMockups: MockupVariant[] = ["hero", "gallery", "dashboard", "showcase"];

export const marqueeItems = [
  "Pitch decks",
  "Websites",
  "UI/UX",
  "Financial Modeling",
  "Market Research",
  "AI commercials",
  "Branding",
  "Presentations",
];

export const clients = [
  "Rembrand",
  "SquadTrip",
  "Intertwined",
  "RevContent",
  "Neptun Finance",
  "Grantx",
];

export const stats: Stat[] = [
  { value: "$39", suffix: "M+", label: "Raised by pitch deck clients" },
  { value: "500", suffix: "+", label: "Clients Worldwide" },
  { value: "4.9", suffix: "★", label: "Founder Fiverr rating" },
  { value: "06", label: "Core services" },
];

export const processSteps: Step[] = [
  { title: "Align", description: "We define the goal, audience, market context and what success looks like." },
  { title: "Plan", description: "We map the narrative, content structure, scope and timeline." },
  { title: "Design", description: "Outlines, wireframes or storyboards first, then full visual design. You review before final production." },
  { title: "Produce", description: "The approved direction becomes your finished deck, website, brand kit or video." },
  { title: "Deliver & support", description: "We check, hand over editable or live files, and stay available for updates." },
];
