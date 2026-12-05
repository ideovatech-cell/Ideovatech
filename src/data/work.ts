import type { Project, WorkCategory } from "@/types";

export const workFilters: { id: "all" | WorkCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "deck", label: "Pitch decks" },
  { id: "sales", label: "Sales & partnership" },
  { id: "corp", label: "Corporate & templates" },
  { id: "pub", label: "Publications" },
];

export const projects: Project[] = [
  { name: "Rembrand", meta: "AdTech · $8M pre-seed", category: "deck", mockup: "hero" },
  { name: "SquadTrip", meta: "SaaS · $1.5M pre-seed", category: "deck", mockup: "gallery" },
  { name: "Intertwined", meta: "Biotech · $1.2M pre-seed", category: "deck", mockup: "dashboardDetailed" },
  { name: "Neptun Finance", meta: "Fintech · $200K seed", category: "deck", mockup: "split" },
  { name: "RevContent", meta: "B2B sales deck", category: "sales", mockup: "tiles" },
  { name: "Kinship Health", meta: "Albright · Partnership deck", category: "sales", mockup: "columns" },
  { name: "Marq&Tinge", meta: "PowerPoint template system", category: "corp", mockup: "hero" },
  { name: "Terreus Capital", meta: "Institutional strategy deck", category: "corp", mockup: "dashboardDetailed" },
  { name: "Halal Guide", meta: "American Halal Foundation", category: "pub", mockup: "gallery" },
];

export const results = [
  { amount: "$8M PRE-SEED", client: "Rembrand", industry: "AdTech", quote: "Investor pitch deck for an AdTech startup, with backing from Greycroft and UTA." },
  { amount: "$1.5M PRE-SEED", client: "SquadTrip", industry: "SaaS", quote: "Investor pitch deck for a SaaS startup, with backing from Atento Capital and Forum Ventures.", featured: true },
  { amount: "$1.2M PRE-SEED", client: "Intertwined Biosciences", industry: "Biotech", quote: "Investor pitch deck for a biotech startup, with backing from Boost VC, Plug and Play Tech Center and C10 Labs." },
];
