import type { Project, Result, WorkCategory } from "@/types";

import { websiteProjects } from "./data-snippet";

export const workFilters: { id: "all" | WorkCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "deck", label: "Pitch decks" },
  { id: "web", label: "Websites" },
];

// Images live in /public/work/pitchtech/ and are named p1_1, p1_2 … p1_12, p2_1 … (cover: p1, p2 …).
// Change EXT if you save them as .png / .webp.
const EXT = "jpg";
const DIR = "/work/pitchtech";
const cover = (deck: string) => `${DIR}/${deck}.${EXT}`;
const range = (deck: string, n = 12) =>
  Array.from({ length: n }, (_, i) => `${DIR}/${deck}_${i + 1}.${EXT}`);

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
    images: range("p1"),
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
    images: range("p2"),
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
    images: range("p3"),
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
    images: range("p4"),
    study: {
      industry: "Government / BI",
      duration: "1 week",
      about:
        "A right-to-left Arabic corporate presentation for a business intelligence centre: services, key figures and published reports in a calm green identity.",
      process: ["Content structuring", "RTL layout system", "Data callouts & icons", "Mockups & export"],
    },
  },
];

export const projects: Project[] = [...deckProjects, ...websiteProjects];

export const results: Result[] = [
  { amount: "$8M PRE-SEED", client: "Rembrand", industry: "AdTech", quote: "Investor pitch deck for an AdTech startup, with backing from Greycroft and UTA." },
  { amount: "$1.5M PRE-SEED", client: "SquadTrip", industry: "SaaS", quote: "Investor pitch deck for a SaaS startup, with backing from Atento Capital and Forum Ventures.", featured: true },
  { amount: "$1.2M PRE-SEED", client: "Intertwined Biosciences", industry: "Biotech", quote: "Investor pitch deck for a biotech startup, with backing from Boost VC, Plug and Play Tech Center and C10 Labs." },
];
