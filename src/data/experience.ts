export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Frontend Developer",
    company: "Sivion Global Technologies",
    period: "2024 — Present",
    location: "India",
    type: "Full-Time",
    description:
      "Spearheading frontend architecture and user interface engineering across flagship client applications. Collaborating closely with design and backend teams to ship performant, accessible digital products.",
    achievements: [
      "Engineered reusable component libraries in React & Next.js, accelerating frontend delivery across cross-functional teams.",
      "Optimized core application web vitals, reducing page bundle sizes and enhancing interaction responsiveness.",
      "Implemented fluid responsive layouts and robust TypeScript type safety across mission-critical customer workflows.",
      "Integrated secure REST API services with optimistic UI updates and state management handling complex asynchronous states.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Git"],
  },
];

export const STATS = [
  { value: "2+", label: "Years Experience", description: "Crafting modern web apps" },
  { value: "15+", label: "Projects Completed", description: "Production & open-source" },
  { value: "20+", label: "Tech & Libraries", description: "Modern ecosystem toolkit" },
  { value: "99%", label: "Client Satisfaction", description: "High-quality clean code" },
];
