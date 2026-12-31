export type Vertical = "saas" | "health" | "fintech" | "enterprise";
export type VerticalFilter = Vertical | "all";

/** Event the hero card fires so the work gallery can switch filters. */
export const VERTICAL_EVENT = "work:vertical";

export const verticalFilters: { id: VerticalFilter; label: string }[] = [
  { id: "all", label: "All Decks" },
  { id: "saas", label: "SaaS & AI" },
  { id: "health", label: "HealthTech & BioTech" },
  { id: "fintech", label: "FinTech" },
  { id: "enterprise", label: "Corporate & Media" },
];

/** Keys must match `project.name` in data/work exactly. Add each new deck here. */
export const projectVerticals: Record<string, Vertical> = {
  Grantx: "saas",
  "Ajiint.ai": "health",
  "The Debate": "enterprise",
  "Ministry of Finance": "enterprise",
  "Intertwined Biosciences": "health",
  "Neptun Finance": "fintech",
};