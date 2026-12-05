import type { ComparisonRow, Plan, Service } from "@/types";

export const services: Service[] = [
  { title: "Pitch decks", tags: ["Story", "Writing", "Design"], description: "Investor pitch decks written and designed to make your problem, solution, traction and ask easy to follow.", action: "Build your deck" },
  { title: "Presentations", tags: ["Sales decks", "Templates", "Publications"], description: "Sales, partnership and corporate decks, master template systems, infographics and multi-page guides.", action: "Design your story" },
  { title: "Website development", tags: ["Next.js", "Angular", "ASP.NET Core"], description: "Fast, responsive websites built to present your business clearly and turn visitors into enquiries.", action: "Build your website" },
  { title: "UI/UX design", tags: ["Flows", "Prototypes", "Design systems"], description: "User flows, prototypes and design systems that make products easy and pleasant to use.", action: "Design your product" },
  { title: "AI video", tags: ["AI UGC", "Commercials", "Social ads"], description: "AI-generated UGC-style content and commercial videos for product launches, ads and social channels.", action: "Create your video" },
  { title: "Branding", tags: ["Logo", "Identity", "Collateral"], description: "Logos, visual identity and marketing materials such as brochures and flyers that keep your brand consistent.", action: "Shape your brand" },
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
  { name: "Pitch deck", summary: "Investor and sales presentations.", features: ["Story & slide structure", "Copywriting", "Custom slide design", "Editable files"], cta: "Start a deck", tag: "Core service" },
  { name: "Website & UI/UX", summary: "Business websites and product interfaces.", features: ["UX flows & prototype", "Custom design", "Responsive build", "Deployment"], cta: "Start a website" },
  { name: "Brand & video", summary: "Identity and AI-powered content.", features: ["Logo & visual identity", "Marketing materials", "AI UGC videos", "AI commercial videos"], cta: "Start a campaign" },
  { name: "Ongoing design", summary: "Continued support after delivery.", features: ["Deck updates", "Website edits", "New brand assets", "Fresh video content"], cta: "Talk to us" },
];
