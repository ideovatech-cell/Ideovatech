import type { Project, Result, WorkCategory } from "@/types";

import { websiteProjects } from "./data-snippet";

export const workFilters: { id: "all" | WorkCategory; label: string }[] = [
  { id: "deck", label: "Pitch decks" },
  { id: "web", label: "Websites" },
];

// Images live in /public/work/pitchtech/ — one full-length image per deck: p1_full, p2_full …
// Covers: p1, p2 … Change EXT if you save them as .png / .webp.
const EXT = "png";
const DIR = "/work/pitchtech";
const cover = (deck: string) => `${DIR}/${deck}.${"jpg"}`;
const full = (deck: string) => `${DIR}/${deck}_full.${EXT}`;

const process = [
  "Story & narrative structuring",
  "Research & data visualisation",
  "Layout & slide design",
  "Mockups & presentation polish",
  "Refinement & handoff",
];

const deckProjects: Project[] = [
  {
    name: "Grantx",
    meta: "AI GrantTech · Pre-seed deck",
    category: "deck",
    cover: cover("p1"),
    images: ["/work/pitchtech/p1_1.png"],
    study: {
      industry: "AI / GrantTech",
      duration: "2 weeks",
      about:
        "An investor pitch deck for an AI grant-writing startup. We turned a dense market story into a clear narrative: the problem, the 8x time saving, go-to-market, competitive landscape, pricing and a pre-seed roadmap.",
      process,
    },
  },
  {
    name: "Ajiint.ai",
    meta: "Healthcare AI · $100K pre-seed",
    category: "deck",
    cover: cover("p2"),
    images: ["/work/pitchtech/p2_1.png"],
    study: {
      industry: "Healthcare / AI",
      duration: "2 weeks",
      about:
        "A $100K pre-seed deck for an AI care companion that captures life between clinic visits. Warm, human imagery with a clean orange and charcoal system keeps a clinical story approachable.",
      process,
    },
  },
  {
    name: "The Debate",
    meta: "Media · Concept & sponsorship deck",
    category: "deck",
    cover: cover("p3"),
    images: ["/work/pitchtech/p3_1.png"],
    study: {
      industry: "Media / Sports",
      duration: "2 weeks",
      about:
        "A cinematic concept and sponsorship deck for a sports-media production. Bold condensed type, gold accents and film-still imagery carry the world, the cast, the execution plan and the ask.",
      process,
    },
  },
  {
    name: "Ministry of Finance",
    meta: "Government · Arabic corporate deck",
    category: "deck",
    cover: cover("p4"),
    images: ["/work/pitchtech/p4_1.png"],
    study: {
      industry: "Government / BI",
      duration: "1 week",
      about:
        "A right-to-left Arabic corporate presentation for a business intelligence centre: services, key figures and published reports in a calm green identity.",
      process: ["Content structuring", "RTL layout system", "Data callouts & icons", "Mockups & export"],
    },
  },
   {
    name: "Intertwined Biosciences",
    meta: "Biotech · $1.2M pre-seed deck",
    category: "deck",
    cover: cover("p5"),
    images: [`${DIR}/p5_1.png`],
    study: {
      industry: "Biotech / AI",
      duration: "2 weeks",
      about:
        "A pre-seed deck for a biotech using AI to turn evolved disease resistance into therapies. A dark, green-accented system makes complex science easy to follow, from the discovery engine to the liver cirrhosis market, team and raise.",
      process,
    },
  },
  {
    name: "Neptun Finance",
    meta: "FinTech · Solana launchpad deck",
    category: "deck",
    cover: cover("p6"),
    images: [`${DIR}/p6_1.png`],
    study: {
      industry: "FinTech / Web3",
      duration: "2 weeks",
      about:
        "An investor deck for a community-driven token launchpad on Solana. A navy and teal system with custom illustrations covers the problem, the solution, revenue model, token advantages and the ask.",
      process,
    },
  },
];

export const projects: Project[] = [...deckProjects, ...websiteProjects];

export const results: Result[] = [
  { amount: "$8M PRE-SEED", client: "Rembrand", industry: "AdTech", quote: "Investor pitch deck for an AdTech startup, with backing from Greycroft and UTA." },
  { amount: "$1.5M PRE-SEED", client: "SquadTrip", industry: "SaaS", quote: "Investor pitch deck for a SaaS startup, with backing from Atento Capital and Forum Ventures.", featured: true },
  { amount: "$1.2M PRE-SEED", client: "Intertwined Biosciences", industry: "Biotech", quote: "Investor pitch deck for a biotech startup, with backing from Boost VC, Plug and Play Tech Center and C10 Labs." },
];