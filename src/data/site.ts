import type { Link } from "@/types";

export const site = {
  name: "IdeovaTech",
  title: "IdeovaTech | Pitch Decks, Websites, UI/UX, AI Video & Branding",
  description:
    "IdeovaTech is a creative and technology studio for startups and growing brands: pitch decks, websites, UI/UX, AI video and branding.",
  email: "Ideovatech@gmail.com",
  phone: "+92 3442323364",
};

export const navLinks: Link[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const socialLinks: Link[] = [
  { label: "Instagram", href: "https://www.instagram.com/ideovatech/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ideovatech/" },
  { label: "Behance", href: "#contact" },
];

export const footerColumns: { title: string; links: Link[] }[] = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "#about" },
      { label: "Our work", href: "#work" },
      { label: "Process", href: "#process" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Services",
    links: ["Pitch decks", "Website development", "UI/UX design", "AI video", "Branding"].map(
      (label) => ({ label, href: "#services" }),
    ),
  },
];

export const legalLinks: Link[] = [
  { label: "FAQ", href: "#faq" },
  { label: "Privacy", href: "#contact" },
  { label: "Terms", href: "#contact" },
  { label: "Back to top", href: "#top" },
];
