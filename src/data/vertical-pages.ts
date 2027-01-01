import type { FaqItem } from "@/types";

export interface ReadinessStackItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  badgeColor?: string;
  metrics?: { label: string; value: string }[];
}

export interface VerticalPageData {
  id: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  heroSubtitle: string;
  heroPrimaryText: string;
  heroSecondaryText: string;
  stats: { value: string; label: string }[];
  readinessStack: {
    title: string;
    badge: string;
    badgeColor: string;
    items: ReadinessStackItem[];
  };
  whyFail: {
    title: string;
    intro: string;
    points: { id: string; title: string; subtitle: string; description: string }[];
  };
  whatBuild: {
    title: string;
    subtitle: string;
    sections: {
      id: string;
      title: string;
      description: string;
      items: string[];
    }[];
  };
  faqs: FaqItem[];
  stageLabel: string;
  stages: { label: string; range: string }[];
  caseName: string;
  caseDescription: string;
  ctaText: string;
}

export const verticalPages: Record<string, VerticalPageData> = {
  saas: {
    id: "saas",
    title: "SaaS & AI Startups",
    description: "AI moat framing, inference-adjusted margins & bottom-up ARR models.",
    seoTitle: "SaaS & AI Pitch Decks | Pre-Seed & Seed Advisory | IdeovaTech",
    seoDescription: "Pitch deck design for SaaS and AI startups. AI moat framing, inference-adjusted financial models, and bottom-up ARR for Pre-Seed and Seed rounds.",
    heroSubtitle: "SaaS & AI · Pre-Seed & Seed Advisory",
    heroPrimaryText: "Rounds founders close.",
    heroSecondaryText: "Generic templates and \"we use AI\" slides get rejected in under 90 seconds. IdeovaTech builds your bottom-up market research, inference-adjusted financial model, defensible narrative, and investor-grade pitch deck—under one roof.",
    stats: [
      { value: "$39M+", label: "Raised by pitch deck clients" },
      { value: "500+", label: "Clients Worldwide" },
      { value: "4.9★", label: "Founder Fiverr rating" },
      { value: "10–14", label: "Slides built for 90-sec skim" },
    ],
    readinessStack: {
      title: "Investor Readiness Stack",
      badge: "90-Sec VC Skim",
      badgeColor: "#F29D1E",
      items: [
        {
          id: "moat",
          number: "01",
          title: "Defensibility & AI Moat",
          subtitle: "Verified",
          description: "Data flywheel, workflow lock-in & eval benchmarks—never a GPT wrapper.",
          badge: "Verified",
          badgeColor: "#24C1ED",
        },
        {
          id: "economics",
          number: "02",
          title: "Inference-Adjusted Unit Economics",
          subtitle: "Model Ready",
          description: "Margins and runway built on real LLM costs, not generic SaaS assumptions.",
          badge: "Model Ready",
          badgeColor: "#F29D1E",
          metrics: [
            { label: "AI Margin", value: "68%" },
            { label: "Runway", value: "18 mo" },
            { label: "LTV / CAC", value: "3.8x" },
          ],
        },
        {
          id: "qa",
          number: "03",
          title: "VC Red-Team Q&A Prep",
          subtitle: "15 Objections",
          description: "Pre-answered partner pushback on moat, GTM CAC, and SAFE dilution.",
          badge: "15 Objections",
          badgeColor: "#8B9CFF",
        },
      ],
    },
    whyFail: {
      title: "Why Decks Get Rejected",
      intro: "VCs filter out \"AI wrappers\" and broken unit economics by Slide 3. At Pre-Seed and Seed, investors aren't just buying your UI—they are underwriting your moat and your margins.",
      points: [
        {
          id: "generic",
          title: "Generic Templates",
          subtitle: "No Defensible Moat",
          description: "Claiming \"proprietary AI\" without showing your data flywheel, workflow lock-in, or why foundation labs won't swallow your feature next quarter.",
        },
        {
          id: "math",
          title: "Disconnected Math",
          subtitle: "Legacy SaaS Math on AI",
          description: "Pitching 80%+ gross margins without factoring in LLM API, inference, and cloud compute costs—an instant red flag for technical Seed VCs.",
        },
        {
          id: "market",
          title: "Top-Down Fluff",
          subtitle: "\"1% of a $100B Market\"",
          description: "Citing generic Gartner reports instead of a bottom-up monetization wedge that proves who pays you today and how ACV scales.",
        },
      ],
    },
    whatBuild: {
      title: "What We Build",
      subtitle: "Research, financial modeling, writing & design. One team.",
      sections: [
        {
          id: "market",
          title: "01 / 04 · MARKET & MOAT",
          description: "Bottom-Up Research & Moat Framing",
          items: [
            "Bottom-up TAM/SAM/SOM tied to your ICP and pricing",
            "Competitive matrix vs. legacy incumbents & horizontal AI",
            "Clear defensibility story (data loops, switching costs, evals)",
          ],
        },
        {
          id: "financial",
          title: "02 / 04 · FINANCIAL MODEL",
          description: "SaaS & AI Financial Modeling",
          items: [
            "3-to-5 year driver-based model (pipeline, ACV, headcount)",
            "Inference-adjusted gross margin & LLM API COGS modeling",
            "Burn rate, runway & SAFE/valuation cap dilution math",
          ],
        },
        {
          id: "narrative",
          title: "03 / 04 · NARRATIVE & COPY",
          description: "Narrative Architecture & Copywriting",
          items: [
            "10–14 slide flow engineered for a 90-second VC skim",
            "Plain-English positioning that strips out AI hype words",
            "Traction framing for LOIs, waitlists, or early MRR",
          ],
        },
        {
          id: "design",
          title: "04 / 04 · DESIGN & Q&A",
          description: "Investor-Grade Design + VC Red-Team Prep",
          items: [
            "Custom data charts, product workflows & clean hierarchy",
            "Editable source files (PowerPoint, Canva, or Gamma)",
            "Bonus: 15-question VC Red-Team Q&A prep sheet",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Do you build the financial model and market research, or just design the slides?",
        answer: "We do all of it. IdeovaTech handles bottom-up TAM/SAM/SOM research, competitive positioning, 3-to-5 year financial modeling (including AI inference/compute margins and Use of Funds), slide copywriting, and final visual design.",
      },
      {
        question: "How do you help AI startups avoid looking like a \"GPT wrapper\"?",
        answer: "During our discovery and narrative phase, we identify and highlight your structural moats—such as proprietary data flywheels, deep workflow integrations, domain-specific evaluation benchmarks, and switching costs—so investors see a venture-backable platform, not a feature.",
      },
      {
        question: "What if I'm Pre-Seed and don't have revenue yet?",
        answer: "Most Pre-Seed founders we work with are pre-revenue or early-pilot. We structure your deck around the proof signals Pre-Seed VCs actually underwrite: founder-market fit, problem urgency, waitlist velocity, design-partner LOIs, and a clear 12–18 month milestone plan.",
      },
      {
        question: "How long does a full pitch deck and financial model take?",
        answer: "Timelines depend on scope and whether you need full research and modeling alongside design. We agree on clear milestones before starting, with regular check-ins and fast turnaround across US, Middle East, and global time zones.",
      },
    ],
    stageLabel: "Tailored to your exact fundraising stage.",
    stages: [
      { label: "Pre-Seed", range: "($250K – $2M)" },
      { label: "Seed", range: "($2M – $6M+)" },
    ],
    caseName: "Grantx — AI GrantTech (Pre-Seed Deck)",
    caseDescription: "Turned an early-stage AI GrantTech concept into a structured, investor-ready pre-seed narrative—clarifying the product wedge, bottom-up market opportunity, and go-to-market story.",
    ctaText: "Ask for SaaS & AI samples",
  },
  health: {
    id: "health",
    title: "HealthTech & BioTech",
    description: "FDA / 510(k) / Pre-IND milestone roadmaps & R&D burn modeling.",
    seoTitle: "HealthTech & BioTech Pitch Decks | FDA Roadmaps | IdeovaTech",
    seoDescription: "Pitch deck design for HealthTech and BioTech startups. FDA roadmaps, R&D burn modeling, and clinical validation for Pre-Seed and Seed rounds.",
    heroSubtitle: "HealthTech & BioTech · Pre-Seed & Seed Advisory",
    heroPrimaryText: "Science investors fund.",
    heroSecondaryText: "BioTech and HealthTech VCs don't fund generic SaaS templates—they underwrite clinical proof, regulatory clarity, and capital-efficient R&D. IdeovaTech turns your science into epidemiology & market research, milestone-driven financial models, and investor-grade pitch decks.",
    stats: [
      { value: "$39M+", label: "Raised by pitch deck clients" },
      { value: "500+", label: "Clients Worldwide" },
      { value: "4.9★", label: "Founder Fiverr rating" },
      { value: "12–15", label: "Core slides + scientific appendix" },
    ],
    readinessStack: {
      title: "Clinical & Regulatory Stack",
      badge: "12–15 Slides + Appendix",
      badgeColor: "#F29D1E",
      items: [
        {
          id: "fda",
          number: "01",
          title: "FDA & Regulatory Pathway",
          subtitle: "Mapped",
          description: "Clear Pre-IND, IND, 510(k), or De Novo milestones tied directly to your capital ask.",
          badge: "Mapped",
          badgeColor: "#24C1ED",
        },
        {
          id: "rdburn",
          number: "02",
          title: "Milestone-Driven R&D Burn",
          subtitle: "Model Ready",
          description: "Capital-efficient burn tied to clinical gates and value inflection points.",
          badge: "Model Ready",
          badgeColor: "#F29D1E",
          metrics: [
            { label: "CRO / CMC", value: "Costed" },
            { label: "Runway", value: "18–24 mo" },
            { label: "CPT / Payer", value: "Reimbursement" },
          ],
        },
        {
          id: "risk",
          number: "03",
          title: "IP & Clinical Risk Q&A",
          subtitle: "15 Objections",
          description: "Pre-answered investor pushback on animal-to-human translation, patent moat & sales cycles.",
          badge: "15 Objections",
          badgeColor: "#8B9CFF",
        },
      ],
    },
    whyFail: {
      title: "Why Decks Get Rejected",
      intro: "Great science still gets passed on when the commercial and regulatory story is buried. At Pre-Seed and Seed, BioTech and HealthTech investors evaluate scientific risk, regulatory timelines, and capital efficiency simultaneously.",
      points: [
        {
          id: "academic",
          title: "Academic Overload",
          subtitle: "Too Much Lab, Not Enough Wedge",
          description: "Drowning generalist VCs in dense mechanism-of-action slides instead of leading with the unmet clinical need, standard-of-care gap, and commercial path.",
        },
        {
          id: "regulatory",
          title: "Regulatory Blind Spots",
          subtitle: "Unclear FDA & Payer Path",
          description: "Hand-waving whether you need 510(k), De Novo, or IND clearance—or ignoring CPT reimbursement codes and 12-month hospital procurement cycles.",
        },
        {
          id: "financial",
          title: "Wrong Financial Template",
          subtitle: "SaaS Math on R&D Timelines",
          description: "Showing hockey-stick Year 1 revenue when BioTech investors expect CRO fees, animal studies, CMC costs, and runway mapped to value-inflection points.",
        },
      ],
    },
    whatBuild: {
      title: "What We Build",
      subtitle: "Clinical research, R&D modeling, narrative & design. One team.",
      sections: [
        {
          id: "clinical",
          title: "01 / 04 · CLINICAL & MARKET",
          description: "Epidemiology, Market & IP Framing",
          items: [
            "Bottom-up patient population, provider & peak-sales TAM/SAM/SOM",
            "Standard-of-care comparison & competitive differentiation",
            "Clear IP & licensing moat (composition-of-matter, provisional, university licenses)",
          ],
        },
        {
          id: "financial",
          title: "02 / 04 · FINANCIAL MODEL",
          description: "R&D Burn & HealthTech Revenue Models",
          items: [
            "BioTech: 3–5 yr CRO, lab, animal-study & CMC burn mapped to clinical gates",
            "HealthTech: 9–18 mo hospital sales cycles, CAC & reimbursement assumptions",
            "Non-dilutive grant stacking + SAFE/equity dilution & Use of Funds",
          ],
        },
        {
          id: "narrative",
          title: "03 / 04 · NARRATIVE & FDA",
          description: "Scientific Storytelling & Regulatory Roadmap",
          items: [
            "12–15 slide core deck that generalist VCs grasp in 90 seconds",
            "Dedicated FDA milestone timeline (Pre-Sub, Pre-IND, 510(k), Phase I)",
            "Structured scientific & pre-clinical data appendix",
          ],
        },
        {
          id: "design",
          title: "04 / 04 · DESIGN & Q&A",
          description: "Custom Visuals + VC Red-Team Prep",
          items: [
            "Clean mechanism diagrams, trial timelines & clinical data charts",
            "Editable source files (PowerPoint, Canva, or Gamma)",
            "Bonus: 15-question BioTech/HealthTech VC Red-Team Q&A sheet",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Do you build the R&D burn financial model and regulatory roadmap, or just design slides?",
        answer: "We handle the full stack. IdeovaTech builds your bottom-up patient/provider market sizing, milestone-based R&D burn or enterprise HealthTech financial model, FDA milestone roadmap, slide copywriting, and final visual design.",
      },
      {
        question: "How do you translate deep science without losing technical credibility?",
        answer: "We use a two-layer structure: the core 12–15 slides focus on clinical need, commercial wedge, regulatory milestones, and traction so generalist partners grasp the thesis in 90 seconds, while a structured scientific appendix holds your assay data, IP details, and deep mechanism of action for specialist diligence.",
      },
      {
        question: "How do you model BioTech vs. HealthTech (SaMD / Provider SaaS) differently?",
        answer: "For BioTech, we model 3–5 year R&D burn (CROs, animal studies, CMC) tied to Pre-IND/IND/Phase I inflection points and out-licensing potential. For HealthTech, we model 9–18 month hospital/provider sales cycles, implementation costs, and CPT reimbursement dynamics.",
      },
      {
        question: "Can you work under an NDA for unpublished IP or pre-clinical data?",
        answer: "Yes. Mutual NDAs are available on request before you share any unpublished research, patent filings, or clinical data.",
      },
    ],
    stageLabel: "Tailored to your clinical & fundraising stage.",
    stages: [
      { label: "Pre-Seed", range: "($250K – $2M)" },
      { label: "Seed", range: "($2M – $8M+)" },
    ],
    caseName: "Ajiint.ai — Healthcare AI ($100K Pre-Seed)",
    caseDescription: "Positioned an early-stage Healthcare AI platform for pre-seed investors—translating complex clinical workflow pain into a crisp, fundable narrative and securing their $100K pre-seed round.",
    ctaText: "Ask for HealthTech & BioTech samples",
  },
  fintech: {
    id: "fintech",
    title: "FinTech & Infrastructure",
    description: "GTV & take-rate unit economics, BaaS partner & compliance slides.",
    seoTitle: "FinTech & Infrastructure Pitch Decks | Compliance Advisory | IdeovaTech",
    seoDescription: "Pitch deck design for FinTech and Infrastructure startups. GTV/take-rate modeling, compliance strategy, and regulatory roadmaps for Pre-Seed and Seed rounds.",
    heroSubtitle: "FinTech & Infrastructure · Pre-Seed & Seed Advisory",
    heroPrimaryText: "FinTech models investors trust.",
    heroSecondaryText: "FinTech VCs don't just evaluate your UI—they scrutinize your regulatory moat, partner-bank dependencies, and transaction-level margins. IdeovaTech builds your bottom-up market research, GTV & take-rate financial model, compliance narrative, and investor-grade pitch deck.",
    stats: [
      { value: "$39M+", label: "Raised by pitch deck clients" },
      { value: "500+", label: "Clients Worldwide" },
      { value: "4.9★", label: "Founder Fiverr rating" },
      { value: "10–12", label: "Slides built for 90-sec skim" },
    ],
    readinessStack: {
      title: "FinTech Readiness Stack",
      badge: "10–12 Slides",
      badgeColor: "#F29D1E",
      items: [
        {
          id: "regulatory",
          number: "01",
          title: "Regulatory & Compliance",
          subtitle: "De-Risked",
          description: "Clear sponsoring-bank, BaaS partner, KYC/AML & licensing roadmap on one crisp slide.",
          badge: "De-Risked",
          badgeColor: "#24C1ED",
        },
        {
          id: "economics",
          number: "02",
          title: "Transaction Unit Economics",
          subtitle: "Model Ready",
          description: "Real take-rate and CAC payback built on transparent fee structures.",
          badge: "Model Ready",
          badgeColor: "#F29D1E",
          metrics: [
            { label: "Take Rate", value: "Net of Fees" },
            { label: "CAC Wedge", value: "Payback" },
            { label: "Loss / Fraud", value: "Stress-Tested" },
          ],
        },
        {
          id: "risk",
          number: "03",
          title: "Risk & Distribution Q&A",
          subtitle: "15 Objections",
          description: "Pre-answered partner pushback on bank lock-in, default sensitivity & Stripe/Plaid moats.",
          badge: "15 Objections",
          badgeColor: "#8B9CFF",
        },
      ],
    },
    whyFail: {
      title: "Why FinTech Decks Fail",
      intro: "Skipping compliance or conflating GTV with revenue ends the meeting early. At Pre-Seed and Seed, FinTech investors look immediately for regulatory clarity, true net margins, and low-CAC distribution.",
      points: [
        {
          id: "regulatory",
          title: "Regulatory Blind Spots",
          subtitle: "Glossing Over Compliance",
          description: "\"Ask for forgiveness later\" doesn't fly anymore. Leaving out your sponsoring bank, KYC/AML flow, or licensing plan is the #1 FinTech red flag.",
        },
        {
          id: "vanity",
          title: "Vanity Top-Line Math",
          subtitle: "Broken Contribution Margins",
          description: "Presenting Gross Transaction Volume (GTV) like SaaS ARR—or ignoring processing, interchange, BaaS partner fees, and fraud/default buffers.",
        },
        {
          id: "distribution",
          title: "High-CAC Trap",
          subtitle: "No Distribution Wedge",
          description: "FinTech acquisition is notoriously expensive. Investors need to see an embedded channel, B2B workflow wedge, or viral loop that beats incumbent CAC.",
        },
      ],
    },
    whatBuild: {
      title: "What We Build",
      subtitle: "Compliance framing, transaction modeling, narrative & design. One team.",
      sections: [
        {
          id: "market",
          title: "01 / 04 · MARKET & WEDGE",
          description: "Geo-Constrained Market & Moat Research",
          items: [
            "Realistic bottom-up TAM/SAM/SOM bounded by geography & regulation",
            "Competitive positioning vs. Stripe, Plaid, and legacy financial institutions",
            "Distribution wedge & customer-ownership analysis",
          ],
        },
        {
          id: "financial",
          title: "02 / 04 · FINANCIAL MODEL",
          description: "GTV, Take-Rate & Unit Economics Model",
          items: [
            "Bottom-up GTV, realized take rate / Net Interest Margin (NIM) forecast",
            "Contribution margin net of BaaS, processing & partner bank fees",
            "Fraud/default sensitivity scenarios + SAFE dilution & Use of Funds",
          ],
        },
        {
          id: "compliance",
          title: "03 / 04 · COMPLIANCE & STORY",
          description: "Compliance Slide & Investor Narrative",
          items: [
            "10–12 slide narrative structured around money flow & trust",
            "Dedicated Regulatory & Compliance slide (BaaS, MTL, KYC/AML, SOC 2)",
            "Clear \"Why Now?\" tied to open banking, instant rails, or policy shifts",
          ],
        },
        {
          id: "design",
          title: "04 / 04 · DESIGN & Q&A",
          description: "Architecture Diagrams + VC Red-Team Prep",
          items: [
            "Clean money-flow & ledger diagrams, cohort charts & UI previews",
            "Editable source files (PowerPoint, Canva, or Gamma)",
            "Bonus: 15-question FinTech VC Red-Team Q&A prep sheet",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Do you build the FinTech financial model (GTV, take rate, partner fees), or just design slides?",
        answer: "We build the complete package. IdeovaTech models your GTV, realized take rate or Net Interest Margin, processing and BaaS partner costs, fraud/default sensitivity, and CAC payback—then translates those exact drivers into your pitch deck.",
      },
      {
        question: "How do you frame our regulatory and BaaS partner strategy at Pre-Seed?",
        answer: "We dedicate a clear slide to your regulatory posture—showing whether you operate under a sponsoring bank/BaaS partner or hold direct licenses, your KYC/AML and security framework (e.g., SOC 2, GDPR), and your Plan B if partner pricing or rules shift.",
      },
      {
        question: "What unit economics do Seed FinTech VCs expect to see?",
        answer: "Seed FinTech investors focus on Gross Transaction Volume (GTV), Monthly Active Users (MAU), realized take rate, contribution margin net of partner/processing fees, CAC payback, and fraud or default loss ratios. We structure your metrics slide around those exact signals.",
      },
      {
        question: "How do you position us against incumbents like Stripe, Plaid, or major banks?",
        answer: "We frame your defensibility around specialized vertical workflows, proprietary underwriting or transaction data wedges, and compliance layers that horizontal incumbents are too slow or broad to touch.",
      },
    ],
    stageLabel: "Tailored to your exact FinTech stage.",
    stages: [
      { label: "Pre-Seed", range: "($250K – $2M)" },
      { label: "Seed", range: "($2M – $6M+)" },
    ],
    caseName: "Neptun Finance",
    caseDescription: "Built a complete FinTech pitch deck covering regulatory strategy, GTV modeling, and distribution wedge—positioning a emerging payments player for seed investors.",
    ctaText: "Ask for FinTech samples",
  },
};
