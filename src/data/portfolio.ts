export type BubbleCategory = "project" | "place" | "photo" | "milestone";

export interface BubbleItem {
  id: string;
  category: BubbleCategory;
  title: string;
  subtitle?: string;
  /** Optional image URL or path under /public */
  image?: string;
  icon?: string;
  /** Longer copy for modal / detail */
  description: string;
  /** Visual weight: larger bubbles for featured items */
  importance?: "sm" | "md" | "lg";
  year?: string;
}

/** Add entries here — each becomes a bubble in the hero (spawn order follows array order). */
export const bubbleItems: BubbleItem[] = [
  {
    id: "1",
    category: "project",
    title: "Design system launch",
    subtitle: "Product",
    description:
      "Led tokens, components, and documentation so the team could ship faster with consistent UI.",
    importance: "lg",
    year: "2024",
  },
  {
    id: "2",
    category: "place",
    title: "Lisbon",
    subtitle: "Remote month",
    description: "A month of working coastal-side — new rhythms, new light, new ideas.",
    importance: "md",
    year: "2023",
  },
  {
    id: "3",
    category: "photo",
    title: "Studio nights",
    subtitle: "BTS",
    description: "Late builds with friends; the messy middle that never makes the case study.",
    importance: "sm",
  },
  {
    id: "4",
    category: "milestone",
    title: "First talk",
    subtitle: "Community",
    description: "Shared how we approach motion and accessibility on the web — terrifying and worth it.",
    importance: "md",
    year: "2022",
  },
  {
    id: "5",
    category: "project",
    title: "Open source tool",
    subtitle: "Dev",
    description: "Small CLI that solved a recurring annoyance; unexpected adoption from strangers online.",
    importance: "md",
  },
  {
    id: "6",
    category: "place",
    title: "Kyoto",
    subtitle: "Travel",
    description: "Temple walks and early trains — the kind of reset that shows up in later work.",
    importance: "sm",
    year: "2019",
  },
  {
    id: "7",
    category: "milestone",
    title: "Design → code",
    subtitle: "Pivot",
    description: "Chose to own implementation, not just mocks — portfolio became proof, not promises.",
    importance: "lg",
  },
  {
    id: "8",
    category: "project",
    title: "Brand refresh",
    subtitle: "Web",
    description: "Narrative site with editorial typography and a calmer, more human voice.",
    importance: "md",
  },
];

export interface FeaturedProject {
  id: string;
  title: string;
  role: string;
  summary: string;
  tags: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: "fp1",
    title: "Nimbus Analytics",
    role: "Product design & frontend",
    summary:
      "Dashboards for operators who live in the data — clarity under pressure, dark-mode first.",
    tags: ["React", "Design systems", "Data viz"],
  },
  {
    id: "fp2",
    title: "Harbor Journal",
    role: "Creative direction",
    summary:
      "A slow, editorial site for long-form essays — typography and rhythm as the interface.",
    tags: ["Editorial", "Typography", "A11y"],
  },
  {
    id: "fp3",
    title: "Relay Mobile",
    role: "UX & motion",
    summary:
      "Onboarding that respects attention — one idea per screen, motion that explains, not decorates.",
    tags: ["Mobile", "Motion", "Onboarding"],
  },
];

export const aboutCopy = {
  headline: "About",
  body: [
    "I'm a designer-developer who cares about story, structure, and the small moments where interfaces feel human.",
    "This site is built around a simple idea: what you make is inseparable from where you've been. The bubbles are fragments of that path — projects, places, photos, and milestones — not a complete CV, but a living collage.",
  ],
};

export const timelineEntries = [
  { year: "2024", title: "Senior product focus", detail: "Shipping end-to-end with the team." },
  { year: "2022", title: "Speaking & writing", detail: "Giving back what I learned the hard way." },
  { year: "2019", title: "First shipped product", detail: "When sketches turned into something real." },
];
