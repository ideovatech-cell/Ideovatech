import type { Project } from "@/types";

const site = (n: number) => `/work/websites/w${n}.jpg`;

export const websiteProjects: Project[] = [
  { name: "Mii Shoppe", meta: "Grocery fulfilment · Landing page", category: "web", cover: site(1), url: "https://www.miishoppe.com/", tint: "#dfe8d2" },
  { name: "Rephase", meta: "Asset recovery · Corporate site", category: "web", cover: site(2), url: "https://www.rephaseassetrecovery.com/", tint: "#1c2340" },
  { name: "Homefront Supply", meta: "Subscription · Waitlist site", category: "web", cover: site(3), url: "https://www.homefrontsupply.com/", tint: "#0f1a15" },
  { name: "ShelfBuilt", meta: "CPG consultancy · Website", category: "web", cover: site(4), url: "https://www.shelfbuilt.com/", tint: "#2b2b2d" },
  { name: "Libra Leaders", meta: "Women's economy · Platform site", category: "web", cover: site(5), url: "https://www.libraleaders.com/", tint: "#ff7a5c" },
];
