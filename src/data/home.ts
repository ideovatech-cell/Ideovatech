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
  { title: "Research & Align", description: "Audit your idea, market context, competitive moat, and target round." },
  { title: "Model & Structure", description: "Build bottom-up TAM, 3-to-5 year financial model, and slide arc." },
  { title: "Write & Wireframe", description: "Jargon-free slide copy and layout wireframes reviewed together." },
  { title: "Design & Polish", description: "Custom data charts, product visuals, and 90-second scannable slides." },
  { title: "Deliver & Prep", description: "Editable source files, VC Red-Team Q&A prep, and ongoing updates." },
];
