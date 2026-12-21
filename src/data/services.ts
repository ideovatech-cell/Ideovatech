import type { ComparisonRow, Plan, Service } from "@/types";

export const services: Service[] = [
  { title: "Pitch Decks & Narrative", tags: ["Story", "Copywriting", "Design"], description: "Investor pitch decks written and designed to make your problem, moat, traction, and ask impossible to ignore in a 90-second skim.", action: "Build your deck" },
  { title: "Research & Financial Modeling", tags: ["TAM/SAM/SOM", "3-Yr Model", "SAFE Math"], description: "Bottom-up market sizing, competitor mapping, and driver-based financial models (AI margins, Fintech unit economics, R&D burn).", action: "Design your story" },
  { title: "Website development", tags: ["Next.js", "Angular", "ASP.NET Core"], description: "Fast, investor- and customer-ready websites built to validate demand, capture leads, and convert early users.", action: "Build your website" },
  { title: "UI/UX design", tags: ["Flows", "Prototypes", "Design systems"], description: "Interactive product prototypes and clean interfaces that help Pre-Seed founders prove product vision before writing full code.", action: "Design your product" },
  { title: "AI video", tags: ["AI UGC", "Commercials", "Launch Ads"], description: "AI-powered launch videos, product explainers, and social ads to build waitlist momentum ahead of your raise.", action: "Create your video" },
  { title: "Branding & Corporate Decks", tags: ["Identity", "Sales Decks", "Collateral"], description: "Logos, visual identity systems, and enterprise sales decks that keep your company consistent from seed pitch to customer close.", action: "Shape your brand" },
];

export const comparisonColumns = ["IdeovaTech", "In-house team", "Big agency", "Freelancer", "DIY builders"];

export const comparisonRows: ComparisonRow[] = [
  { feature: "Strategic alignment", values: [true, true, false, false, false] },
  { feature: "Delivery speed", values: [true, false, false, true, true] },
  { feature: "Creative flexibility", values: [true, false, false, true, false] },
  { feature: "Quality consistency", values: [true, true, true, false, false] },
  { feature: "Scalable value", values: [true, false, false, false, true] },
];

export const plans: Plan[] = [
  { name: "Fundraising & Pitch Deck", summary: "Investor and sales presentations.", features: ["Market research & TAM/SAM/SOM", "Bottom-up financial model", "Narrative & slide copywriting", "Custom design & editable files"], cta: "Start a deck", tag: "Core service" },
  { name: "Website & UI/UX", summary: "Business websites and product interfaces.", features: ["UX flows & interactive prototype", "Custom design", "Responsive build", "Deployment"], cta: "Start a website" },
  { name: "Brand & AI Video", summary: "Identity and AI-powered content.", features: ["Logo & visual identity", "Marketing materials", "AI UGC videos", "AI commercial videos"], cta: "Start a campaign" },
  { name: "Ongoing Support", summary: "Continued support after delivery.", features: ["Investor deck & model updates", "Website edits", "New brand assets", "Fresh video content"], cta: "Talk to us" },
];
