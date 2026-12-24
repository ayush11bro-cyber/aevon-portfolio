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
    roleTag: "HELLO, I'M Ayush",
    headline: "Turning Ideas Into Digital Experiences.",
    description:
      "I'm a passionate developer who enjoys building modern websites, exploring new technologies, and transforming creative ideas into functional digital experiences.",
    availability: "Open to opportunities & collaborations",
    location: "Noida / India",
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
      "I'm Ayush, a developer focused on crafting clean, reliable interfaces and learning how systems work from the ground up. My interest in software development began with curiosity about how websites and programs turn logic into everyday tools.",
      "When approaching a problem, I prioritize clarity—breaking complex tasks into small, testable parts, writing maintainable code, and designing interfaces that feel intuitive rather than cluttered.",
      "Outside of day-to-day coding, I enjoy exploring frontend architecture, strengthening my fundamentals in C and TypeScript, and building practical utilities from scratch.",
    ],
    cards: [
      {
        id: "education",
        title: "Education",
        value: "B.Tech CSE",
        detail: "SRM UNIVERSITY AP",
        icon: "education",
      },
      {
        id: "focus",
        title: "Current Focus",
        value: "Modern Web & Fundamentals",
        detail: "Building responsive React + TypeScript interfaces and sharpening core programming logic.",
        icon: "focus",
      },
      {
        id: "interests",
        title: "Interests",
        value: "UI Engineering & Systems",
        detail: "Interactive web experiences, developer tooling, C programming, and thoughtful design.",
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
        "An all-in-one media utility platform featuring thumbnail extraction, background removal, and authorized audio processing.",
      fullDescription:
        "Vynzo is designed as a unified workspace for everyday media workflows—combining thumbnail extraction, background removal, and authorized audio processing tools inside a clean, distraction-free interface.",
      highlights: [
        "Unified workflow for thumbnail extraction, background removal, and authorized audio utilities.",
        "Modular UI layout structured for fast tool switching and clear user feedback.",
        "Editable project entry — update this summary with your implementation notes and metrics.",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      screenshotUrl: null,
      liveDemoUrl: "https://vynzo-app-sepia.vercel.app/",
      githubUrl: null,
      statusNote: "Editable project placeholder — add your repository and live deployment URLs in src/data/portfolioData.ts.",
    },
    {
      slug: "code-breaker",
      index: "02",
      name: "Code Breaker",
      category: "Systems & Logic",
      shortDescription:
        "A C programming project featuring arrays, pointers, file handling, and game logic.",
      fullDescription:
        "Code Breaker explores core C programming concepts by combining structured game rules with memory-aware data handling using arrays, pointers, and persistent file operations.",
      highlights: [
        "Implements deterministic game loop and validation logic in C.",
        "Uses arrays and pointers for state representation and manipulation.",
        "Includes file handling for saving and reading game records.",
      ],
      techStack: ["C", "Arrays & Pointers", "File Handling"],
      screenshotUrl: null,
      liveDemoUrl: null,
      githubUrl: null,
      statusNote: "Editable project placeholder — link your GitHub source repository when ready.",
    },
    {
      slug: "personal-portfolio",
      index: "03",
      name: "Personal Portfolio",
      category: "Creative Frontend",
      shortDescription:
        "A personal website showcasing my skills, projects, and development journey.",
      fullDescription:
        "AEVON is a multi-page personal developer portfolio crafted with React, TypeScript, Tailwind CSS, and Framer Motion—featuring custom branding, smooth page transitions, and modular data architecture.",
      highlights: [
        "Custom rotating AEVON vector brand mark and dark/light theme support.",
        "Multi-page navigation with dedicated case study views and scroll-triggered animations.",
        "Centralized data configuration for straightforward content updates.",
      ],
      techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      screenshotUrl: null,
      liveDemoUrl: null,
      githubUrl: null,
      statusNote: "Editable project placeholder — add your live domain and repository link once published.",
    },
  ] as Project[],

  skills: [
    {
      id: "programming",
      title: "Programming",
      description: "Core languages used to build logic, algorithms, and web applications.",
      icon: "programming",
      items: [
        { name: "C", summary: "Memory fundamentals, pointers, arrays, and file handling." },
        { name: "JavaScript", summary: "Interactive browser logic, DOM manipulation, and ES6+ syntax." },
        { name: "TypeScript", summary: "Type-safe component architectures and predictable data models." },
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      description: "Technologies for crafting accessible, responsive user interfaces.",
      icon: "frontend",
      items: [
        { name: "HTML", summary: "Semantic document structure and accessibility best practices." },
        { name: "CSS", summary: "Modern layouts, custom properties, and responsive styling." },
        { name: "React", summary: "Reusable component design, hooks, and multi-page routing." },
        { name: "Tailwind CSS", summary: "Consistent design systems and rapid utility-first styling." },
      ],
    },
    {
      id: "tools",
      title: "Tools",
      description: "Daily workflow utilities for version control and software development.",
      icon: "tools",
      items: [
        { name: "Git", summary: "Version control, branching, and clean commit workflows." },
        { name: "GitHub", summary: "Code hosting, documentation, and project collaboration." },
        { name: "VS Code", summary: "Primary code editor configured for TypeScript and C." },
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
