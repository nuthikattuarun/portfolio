export interface SkillCategory {
  title: string;
  badge: string;
  description: string;
  skills: {
    name: string;
    level: string;
    highlight?: boolean;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Core Frontend",
    badge: "Architecture & Frameworks",
    description: "Building responsive, accessible, and reactive component systems with modern standards.",
    skills: [
      { name: "React 19 / 18", level: "Expert", highlight: true },
      { name: "Next.js (App Router)", level: "Advanced", highlight: true },
      { name: "TypeScript", level: "Advanced", highlight: true },
      { name: "JavaScript (ES6+)", level: "Expert" },
      { name: "HTML5 & Semantic Web", level: "Expert" },
      { name: "CSS3 / Modern CSS", level: "Expert" },
    ],
  },
  {
    title: "Styling & Motion",
    badge: "Design Systems & 3D",
    description: "Translating high-fidelity designs into fluid, responsive, and tactile web interfaces.",
    skills: [
      { name: "Tailwind CSS v4", level: "Expert", highlight: true },
      { name: "Framer Motion", level: "Advanced", highlight: true },
      { name: "Three.js / WebGL", level: "Intermediate", highlight: true },
      { name: "Responsive Layouts", level: "Expert" },
      { name: "CSS Modules & Design Tokens", level: "Advanced" },
      { name: "Figma to Code", level: "Advanced" },
    ],
  },
  {
    title: "Tools & Ecosystem",
    badge: "DevOps & Tooling",
    description: "Streamlining developer workflows, builds, version control, and performance testing.",
    skills: [
      { name: "Git & GitHub", level: "Advanced", highlight: true },
      { name: "Vite & Turbopack", level: "Advanced" },
      { name: "npm / pnpm / yarn", level: "Advanced" },
      { name: "VS Code & Linters", level: "Expert" },
      { name: "Chrome DevTools & Profiling", level: "Advanced" },
      { name: "REST APIs & Integration", level: "Advanced" },
    ],
  },
  {
    title: "Engineering Practices",
    badge: "Quality & Performance",
    description: "Adhering to strict web standards, accessibility compliance, and maintainable architectures.",
    skills: [
      { name: "State Management (Zustand/Redux)", level: "Advanced", highlight: true },
      { name: "Web Accessibility (WCAG / a11y)", level: "Advanced" },
      { name: "Core Web Vitals & SEO", level: "Advanced" },
      { name: "Clean Code & Refactoring", level: "Expert" },
      { name: "Component-Driven Dev", level: "Expert" },
    ],
  },
];

export const TECH_MARQUEE = [
  "Next.js",
  "React",
  "TypeScript",
  "Three.js",
  "Tailwind CSS",
  "Framer Motion",
  "WebGL",
  "Turbopack",
  "Node.js",
  "Git",
  "Zustand",
  "REST APIs",
];
