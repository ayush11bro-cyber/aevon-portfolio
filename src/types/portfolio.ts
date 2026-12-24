export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  handle: string;
  href: string;
  isConfigured: boolean;
}

export interface InfoCard {
  id: string;
  title: string;
  value: string;
  detail: string;
  icon: "education" | "focus" | "interests";
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  techStack: string[];
  screenshotUrl: string | null;
  liveDemoUrl: string | null;
  githubUrl: string | null;
  statusNote: string;
}

export interface SkillItem {
  name: string;
  summary: string;
  icon:
    | "c"
    | "javascript"
    | "typescript"
    | "html"
    | "react"
    | "css"
    | "tailwind"
    | "framer"
    | "git"
    | "github"
    | "vscode";
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: "programming" | "frontend" | "styling" | "tools";
  items: SkillItem[];
}

export interface JourneyEntry {
  id: string;
  period: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
}
