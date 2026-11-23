export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export const SOCIALS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/",
    icon: "github",
    label: "Explore GitHub profile",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/",
    icon: "linkedin",
    label: "Connect on LinkedIn",
  },
  {
    name: "Email",
    url: "mailto:contact@arun.dev",
    icon: "mail",
    label: "Send an email",
  },
];

export const PERSONAL_INFO = {
  name: "Arun Nuthikattu",
  role: "Frontend Engineer",
  company: "Sivion Global Technologies",
  period: "2024 — Present",
  location: "India",
  email: "contact@arun.dev",
  status: "Available for opportunities",
  headline: "Frontend Engineer crafting modern, high-impact digital experiences.",
  pitch:
    "I specialize in architecting scalable, accessible web applications with React, Next.js, and TypeScript, blending precision engineering with award-winning visual craftsmanship.",
  resumeUrl: "/resume.pdf",
};
