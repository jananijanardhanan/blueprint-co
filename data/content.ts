// All the words on the page live here, so the components stay about layout only.

export const agency = {
  name: "Blueprint Co.",
  headline: "We draw the plan, then build the site.",
  intro:
    "We’re a small design and development team in Chennai. We plan, design and build websites and apps for founders who want it done right the first time.",
};

export type ServiceIcon = "plan" | "system" | "build" | "audit";

// The four services follow the life of a building: plan it, set the standards,
// construct it, then inspect it. `stage` is the building-site name for each one.
export const services: {
  title: string;
  stage: string;
  description: string;
  icon: ServiceIcon;
}[] = [
  {
    title: "Wireframes & Prototypes",
    stage: "The floor plans",
    description: "We draw every screen and make it clickable, then test it with real users before any code is written.",
    icon: "plan",
  },
  {
    title: "Design Systems",
    stage: "The building code",
    description: "Colours, type and reusable components in one kit, so every new page looks like it belongs.",
    icon: "system",
  },
  {
    title: "Web Development",
    stage: "The construction",
    description: "Fast, accessible Next.js sites built from the plans and handed over with clear documentation.",
    icon: "build",
  },
  {
    title: "Audits & Optimisation",
    stage: "The inspection",
    description: "We check speed, accessibility and search visibility, then give you a ranked list of what to fix.",
    icon: "audit",
  },
];

// Each project is an example of one of the four services above
export const projects = [
  {
    title: "Clearpath Banking",
    category: "Wireframes & Prototypes",
    did: "Wireframes for 14 screens, tested with real users before any visual design",
    image: "/portfolio/clearpath-wireframes.svg",
  },
  {
    title: "Northstar Learning",
    category: "Wireframes & Prototypes",
    did: "User flows and low-fidelity screens for a student sign-up journey",
    image: "/portfolio/northstar-flow.svg",
  },
  {
    title: "Oakleaf Bakehouse",
    category: "Design Systems",
    did: "Colours, type, buttons and cards packaged into one reusable kit",
    image: "/portfolio/oakleaf-design-system.svg",
  },
  {
    title: "Hearth Furniture",
    category: "Web Development",
    did: "A fast Next.js store with product pages and checkout",
    image: "/portfolio/hearth-store.svg",
  },
  {
    title: "Riverside Health",
    category: "Web Development",
    did: "Clinic website with online appointment booking",
    image: "/portfolio/riverside-site.svg",
  },
  {
    title: "Brightside Dental",
    category: "Audits & Optimisation",
    did: "Speed, accessibility and SEO audit, then every fix applied",
    image: "/portfolio/brightside-audit.svg",
  },
];