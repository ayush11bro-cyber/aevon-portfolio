import {
  InfoCard,
  JourneyEntry,
  Project,
  SkillCategory,
  SocialLink,
} from "../types/portfolio";

export const portfolioData = {
  brand: {
    name: "AEVON",
    tagline: "Creating. Learning. Building.",
    copyrightOwner: "Ayush",
  },

  personal: {
    name: "Ayush",
    roleTag: "B.TECH CSE · SRM UNIVERSITY-AP",
    headline: "Crafting Reliable Software & Modern Web Experiences.",
    description:
      "I'm Ayush, a first-year Computer Science and Engineering student building a strong foundation in C programming, software logic, and responsive React + TypeScript interfaces.",
    availability: "Open to opportunities & collaborations",
    location: "Noida, India",
    profileImageUrl: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/c7bced49-73a3-43c1-b3ce-fe419a596a72/dgflqr3-810e0e43-8838-4969-86a5-4f0bbab2ba52.png/v1/fill/w_894,h_894/asta_render_black_clover_png_by_marcopolo157_dgflqr3-pre.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MjAwMCIsInBhdGgiOiIvZi9jN2JjZWQ0OS03M2EzLTQzYzEtYjNjZS1mZTQxOWE1OTZhNzIvZGdmbHFyMy04MTBlMGU0My04ODM4LTQ5NjktODZhNS00ZjBiYmFiMmJhNTIucG5nIiwid2lkdGgiOiI8PTIwMDAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.jiZcVxvK9lWOoYY4LOelC4UoaPCIMNDXSKJ2OgoIC6o",
    resumeUrl: null as string | null,
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "github.com/ayush11bro-cyber",
      href: "https://github.com/ayush11bro-cyber",
      isConfigured: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "linkedin.com/in/ayush-kumar-a56b4342a",
      href: "https://www.linkedin.com/in/ayush-kumar-a56b4342a/",
      isConfigured: true,
    },
    {
      id: "email",
      label: "Email",
      handle: "ayush11bro@gmail.com",
      href: "mailto:ayush11bro@gmail.com",
      isConfigured: true,
    },
  ] as SocialLink[],

  about: {
    heading: "Beyond The Code.",
    paragraphs: [
      "I'm Ayush, a first-year B.Tech Computer Science and Engineering student at SRM University-AP. My journey into software development started with curiosity about how low-level logic and modern web interfaces come together to power everyday tools.",
      "I enjoy strengthening my fundamentals in C programming—working with arrays, pointers, and file handling—while building clean, responsive web applications with React, TypeScript, and Tailwind CSS.",
      "When approaching a problem, I focus on clarity and structure: breaking complex tasks into small, testable components and designing interfaces that feel fast, intuitive, and purposeful.",
    ],
    cards: [
      {
        id: "education",
        title: "Education",
        value: "B.Tech in CSE",
        detail: "First-year Computer Science & Engineering student at SRM University-AP.",
        icon: "education",
      },
      {
        id: "focus",
        title: "Current Focus",
        value: "C & Modern Web",
        detail: "Strengthening core programming logic in C alongside React and TypeScript.",
        icon: "focus",
      },
      {
        id: "interests",
        title: "Interests",
        value: "Software & UI Engineering",
        detail: "Web utilities, interactive interfaces, systems fundamentals, and developer tools.",
        icon: "interests",
      },
    ] as InfoCard[],
  },

  projects: [
    {
      slug: "vynzo",
      index: "01",
      name: "Vynzo",
      category: "Web Utility Platform",
      shortDescription:
        "An all-in-one media utility website featuring thumbnail extraction, background removal, and authorized audio processing.",
      fullDescription:
        "Vynzo is a unified media utility website designed to streamline everyday workflows—bringing together thumbnail extraction, background removal, and authorized audio processing inside a fast, distraction-free interface.",
      highlights: [
        "Unified workspace for thumbnail extraction, background removal, and authorized audio utilities.",
        "Modular component architecture built for quick tool switching and clear user feedback.",
        "Responsive layout styled for both desktop and mobile workflows.",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      screenshotUrl: "https://github.com/user-attachments/assets/84693583-96ed-4920-97ad-2dd4cc6c796e",
      liveDemoUrl: "https://vynzo-app-sepia.vercel.app/",
      githubUrl: "https://github.com/ayush11bro-cyber/vynzo.app",
      statusNote: "Live web application deployed on Vercel.",
    },
    {
      slug: "code-breaker",
      index: "02",
      name: "Code Breaker",
      category: "Systems & Logic",
      shortDescription:
        "A C programming game built with arrays, pointers, file handling, and deterministic game logic.",
      fullDescription:
        "Code Breaker explores core C programming concepts by combining structured game rules with memory-aware data handling using arrays, pointers, and persistent file operations.",
      highlights: [
        "Implements a deterministic game loop and input validation logic in C.",
        "Uses arrays and pointers for efficient state representation and manipulation.",
        "Includes file handling for saving and reading game records across sessions.",
      ],
      techStack: ["C", "Arrays & Pointers", "File Handling"],
      screenshotUrl: null,
      liveDemoUrl: null,
      githubUrl: null,
      statusNote: "Terminal-based C programming project.",
    },
    {
      slug: "personal-portfolio",
      index: "03",
      name: "AEVON",
      category: "Personal Developer Portfolio",
      shortDescription:
        "My personal developer portfolio showcasing projects, technical skills, and my learning journey.",
      fullDescription:
        "AEVON is a multi-page personal developer portfolio built with React, TypeScript, Tailwind CSS, and Framer Motion—featuring custom branding, smooth page transitions, interactive backgrounds, and responsive layouts.",
      highlights: [
        "Custom rotating AEVON vector brand mark with dark and light theme support.",
        "Multi-page navigation with kinetic menu drawer, dedicated project views, and scroll animations.",
        "Modular TypeScript data architecture with Formspree-ready contact handling.",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      screenshotUrl: null,
      liveDemoUrl: "https://aevon-portfolio-nop6.vercel.app/",
      githubUrl: "https://github.com/ayush11bro-cyber/aevon-portfolio",
      statusNote: "Live portfolio deployed on Vercel.",
    },
  ] as Project[],

  skills: [
    {
      id: "programming",
      title: "Programming",
      description: "Core languages for problem solving, memory concepts, and web logic.",
      icon: "programming",
      items: [
        { name: "C", summary: "Pointers, arrays, modular functions, and file handling.", icon: "c" },
        { name: "JavaScript", summary: "ES6+ syntax, DOM manipulation, and async logic.", icon: "javascript" },
        { name: "TypeScript", summary: "Type-safe component architectures and data models.", icon: "typescript" },
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      description: "Frameworks and markup for building interactive web applications.",
      icon: "frontend",
      items: [
        { name: "HTML", summary: "Semantic document structure and accessible markup.", icon: "html" },
        { name: "React", summary: "Reusable components, hooks, and client-side routing.", icon: "react" },
      ],
    },
    {
      id: "styling",
      title: "Styling",
      description: "Tools for responsive layouts, design systems, and motion.",
      icon: "styling",
      items: [
        { name: "CSS", summary: "Flexbox, Grid, custom properties, and responsive rules.", icon: "css" },
        { name: "Tailwind CSS", summary: "Utility-first design tokens and consistent spacing.", icon: "tailwind" },
        { name: "Framer Motion", summary: "Page transitions and scroll-triggered micro-interactions.", icon: "framer" },
      ],
    },
    {
      id: "tools",
      title: "Development Tools",
      description: "Daily utilities for version control, collaboration, and editing.",
      icon: "tools",
      items: [
        { name: "Git", summary: "Version control, branching, and clean commit history.", icon: "git" },
        { name: "GitHub", summary: "Repository hosting, issue tracking, and workflows.", icon: "github" },
        { name: "VS Code", summary: "Primary editor configured for TypeScript and C.", icon: "vscode" },
      ],
    },
  ] as SkillCategory[],

  journey: [
    {
      id: "milestone-1",
      period: "Phase 01",
      tag: "Education",
      title: "Academic Foundation",
      subtitle: "SRM AP / B.Tech CSE",
      description:
        "I'm a first-year B.Tech Computer Science and Engineering student at SRM University-AP, currently developing my foundation in programming, computer science fundamentals, and software development. I work with C programming and explore modern web technologies, learning through hands-on projects and experimentation. I'm particularly interested in building practical applications, improving my problem-solving skills, and turning creative ideas into functional digital experiences.",
    },
    {
      id: "milestone-2",
      period: "Phase 02",
      tag: "Core Programming",
      title: "Foundations in C & Problem Solving",
      subtitle: "Arrays, Pointers & File Handling",
      description:
        "Built structured programs including Code Breaker to practice memory concepts, modular functions, and deterministic game logic.",
    },
    {
      id: "milestone-3",
      period: "Phase 03",
      tag: "Web Development",
      title: "Exploring Modern Frontend Engineering",
      subtitle: "HTML, CSS, JavaScript, React & Tailwind CSS",
      description:
        "Transitioned from static pages to interactive single-page and multi-page React applications with clean component architecture.",
    },
    {
      id: "milestone-4",
      period: "Present",
      tag: "Building",
      title: "Vynzo & AEVON Portfolio",
      subtitle: "Independent Projects & Continuous Learning",
      description:
        "Developing practical web utilities like Vynzo and refining the AEVON personal portfolio while expanding TypeScript and UI engineering skills.",
    },
  ] as JourneyEntry[],

  contact: {
    heading: "Let's Build Something Together.",
    description:
      "Have an interesting idea or opportunity? Let's connect and create something meaningful.",
    formEndpoint: "https://formsubmit.co/ajax/ayush11bro@gmail.com",
  },
};
