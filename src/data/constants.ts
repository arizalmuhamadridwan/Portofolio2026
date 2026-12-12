// order = keycap layout, 6 per row (4 rows = 24 keys)
export enum SkillNames {
  HTML = "html",
  CSS = "css",
  JS = "js",
  REACT = "react",
  TAILWIND = "tailwind",
  BOOTSTRAP = "bootstrap",
  PYTHON = "python",
  PHP = "php",
  LARAVEL = "laravel",
  MYSQL = "mysql",
  SUPABASE = "supabase",
  VITE = "vite",
  N8N = "n8n",
  DOCKER = "docker",
  PLAYWRIGHT = "playwright",
  TELEGRAM = "telegram",
  DEEPSEEK = "deepseek",
  GROQ = "groq",
  GIT = "git",
  GITHUB = "github",
  POSTMAN = "postman",
  FIGMA = "figma",
  NOTION = "notion",
  ODOO = "odoo",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  // Row 1: Frontend
  [SkillNames.HTML]: {
    id: 1,
    name: "html",
    label: "HTML5",
    shortDescription:
      "Semantic markup foundation for every web app and landing page I ship 🧱✨",
    color: "#e34f26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/html5.svg",
    keyboardColor: "#e34f26",
  },
  [SkillNames.CSS]: {
    id: 2,
    name: "css",
    label: "CSS3",
    shortDescription:
      "Responsive layouts, crisp typography scales, and WCAG-verified contrast 🎨📐",
    color: "#1572b6",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/css.svg",
    keyboardColor: "#1572b6",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription:
      "ES6+ powering interactive UIs, custom n8n code nodes, and web apps ⚡🚀",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.REACT]: {
    id: 4,
    name: "react",
    label: "React",
    shortDescription:
      "Component-driven frontends like Gizimon MBG's 4-role dashboard ecosystem ⚛️🔥",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.TAILWIND]: {
    id: 5,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription:
      "Utility-first styling for fast, consistent, responsive interfaces 🌪️✨",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/tailwind.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.BOOTSTRAP]: {
    id: 6,
    name: "bootstrap",
    label: "Bootstrap",
    shortDescription:
      "Battle-tested responsive grid and components for rapid web delivery 💜📱",
    color: "#7952b3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/bootstrap.svg",
    keyboardColor: "#7952b3",
  },

  // Row 2: Backend & Data
  [SkillNames.PYTHON]: {
    id: 7,
    name: "python",
    label: "Python",
    shortDescription:
      "1,665-line Javier hybrid design & QA engine, NDJSON/CSV pipelines, openpyxl 🐍⚙️",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/python.svg",
    keyboardColor: "#3776ab",
  },
  [SkillNames.PHP]: {
    id: 8,
    name: "php",
    label: "PHP",
    shortDescription:
      "Server-side logic and REST APIs powering reliable fullstack web systems 🐘💻",
    color: "#777bb4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/php.svg",
    keyboardColor: "#6c70a8",
  },
  [SkillNames.LARAVEL]: {
    id: 9,
    name: "laravel",
    label: "Laravel",
    shortDescription:
      "Elegant MVC & API backend behind Gizimon MBG and Membuku digital library 🔴🚀",
    color: "#ff2d20",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/laravel.svg",
    keyboardColor: "#ff2d20",
  },
  [SkillNames.MYSQL]: {
    id: 10,
    name: "mysql",
    label: "MySQL",
    shortDescription:
      "Relational database modeling, structured schemas, and production queries 🐬🗄️",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/mysql.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.SUPABASE]: {
    id: 11,
    name: "supabase",
    label: "Supabase",
    shortDescription:
      "Vector store & Postgres chat memory powering production RAG chatbots ⚡🧠",
    color: "#3ecf8e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/supabase.svg",
    keyboardColor: "#00b872",
  },
  [SkillNames.VITE]: {
    id: 12,
    name: "vite",
    label: "Vite",
    shortDescription:
      "Instant HMR and lightning-fast frontend builds for modern React apps ⚡📦",
    color: "#646cff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/vite.svg",
    keyboardColor: "#646cff",
  },

  // Row 3: AI & Automation
  [SkillNames.N8N]: {
    id: 13,
    name: "n8n",
    label: "n8n",
    shortDescription:
      "Certified n8n engineer: 18+ workflows including LKKI MoA/IA & RAG bots 🔁🤖",
    color: "#ea4b71",
    icon: "https://cdn.simpleicons.org/n8n/EA4B71",
    keyboardIcon: "/assets/keyboard/keycaps-v2/n8n.svg",
    keyboardColor: "#ea4b71",
  },
  [SkillNames.DOCKER]: {
    id: 14,
    name: "docker",
    label: "Docker",
    shortDescription:
      "Containerized Google Maps scraping pipelines (gosom/google-maps-scraper) 🐳🔥",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/docker.svg",
    keyboardColor: "#009fe8",
  },
  [SkillNames.PLAYWRIGHT]: {
    id: 15,
    name: "playwright",
    label: "Playwright",
    shortDescription:
      "Headless Chromium 3-viewport screenshots & deterministic DOM/WCAG QA gates 🎭✅",
    color: "#2ead33",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/playwright.svg",
    keyboardColor: "#009f18",
  },
  [SkillNames.TELEGRAM]: {
    id: 16,
    name: "telegram",
    label: "Telegram Bot",
    shortDescription:
      "Interactive ChatOps interface for Javier AI Agent & LKKI MoA/IA automation ✈️💬",
    color: "#26a5e4",
    icon: "https://cdn.simpleicons.org/telegram/26A5E4",
    keyboardIcon: "/assets/keyboard/keycaps-v2/telegram.svg",
    keyboardColor: "#26a5e4",
  },
  [SkillNames.DEEPSEEK]: {
    id: 17,
    name: "deepseek",
    label: "DeepSeek & LLMs",
    shortDescription:
      "Hermes Agent LLM routing (DeepSeek, Gemini, OpenRouter) for agentic workflows 🐋🧠",
    color: "#4d6bfe",
    icon: "/assets/keyboard/keycaps-v2/deepseek.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/deepseek.svg",
    keyboardColor: "#4d6bfe",
  },
  [SkillNames.GROQ]: {
    id: 18,
    name: "groq",
    label: "Groq & RAG",
    shortDescription:
      "Ultra-low-latency LLM inference powering RAG policy & reimbursement agents ⚡🤖",
    color: "#f55036",
    icon: "/assets/keyboard/keycaps-v2/groq.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/groq.svg",
    keyboardColor: "#f55036",
  },

  // Row 4: Tools, UI/UX & Business Systems
  [SkillNames.GIT]: {
    id: 19,
    name: "git",
    label: "Git",
    shortDescription:
      "Clean branching, Agile collaboration, and version control discipline 🔀🛡️",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.GITHUB]: {
    id: 20,
    name: "github",
    label: "GitHub",
    shortDescription:
      "Team repos, pull requests, and open-source project management 🐙📦",
    color: "#ffffff",
    icon: "https://cdn.simpleicons.org/github/ffffff",
    keyboardIcon: "/assets/keyboard/keycaps-v2/github.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.POSTMAN]: {
    id: 21,
    name: "postman",
    label: "Postman",
    shortDescription:
      "REST API testing, webhook debugging, and integration verification 🚀🔍",
    color: "#ff6c37",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/postman.svg",
    keyboardColor: "#ff6c37",
  },
  [SkillNames.FIGMA]: {
    id: 22,
    name: "figma",
    label: "Figma",
    shortDescription:
      "End-to-end mobile UI/UX design systems: MathVerse, O-PUS, and Pelayanan RT 🎨📱",
    color: "#f24e1e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    keyboardIcon: "/assets/keyboard/keycaps-v2/figma.svg",
    keyboardColor: "#a259ff",
  },
  [SkillNames.NOTION]: {
    id: 23,
    name: "notion",
    label: "Notion",
    shortDescription:
      "Knowledge base for RAG chatbots, reimbursement tracking, and project docs 📝🗂️",
    color: "#ffffff",
    icon: "https://cdn.simpleicons.org/notion/ffffff",
    keyboardIcon: "/assets/keyboard/keycaps-v2/notion.svg",
    keyboardColor: "#2d3036",
  },
  [SkillNames.ODOO]: {
    id: 24,
    name: "odoo",
    label: "Odoo ERP",
    shortDescription:
      "Enterprise business systems alongside OrangeHRM for operational workflows 📊🏢",
    color: "#714b67",
    icon: "https://cdn.simpleicons.org/odoo/714B67",
    keyboardIcon: "/assets/keyboard/keycaps-v2/odoo.svg",
    keyboardColor: "#714b67",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2023", end: "Present" }],
    title: "Freelance IT Project Assistant & AI Automation Engineer",
    company: "Independent · Depok, Indonesia",
    description: [
      "Engineered Javier - a two-room Hermes Agent AI orchestration system achieving 96.7% End-to-End TSR and 96.9% QA Pass Rate across 30 real-world UMKM city scenarios.",
      "Built the live internal MoA & IA Document Automation system for LKKI STT-NF using n8n, Telegram Bot, Google Workspace, and auto-generated Word (.docx) documents.",
      "Delivered client web applications, technical troubleshooting, and end-to-end workflow automation integrations.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.N8N,
      SkillNames.DOCKER,
      SkillNames.PLAYWRIGHT,
      SkillNames.REACT,
      SkillNames.LARAVEL,
      SkillNames.TELEGRAM,
    ],
  },
  {
    id: 2,
    periods: [{ start: "Feb 2026", end: "Jul 2026" }],
    title: "Studi Independen - AI for Business Participant",
    company: "Nurul Fikri Academy (NF Academy)",
    description: [
      "Designed and implemented GenAI, LLM, RAG, and Agentic AI solutions for business operations adhering to AI safety and ethics principles.",
      "Built interactive n8n AI chatbots integrated across web and Telegram channels to automate information services.",
      "Automated cross-divisional workflows for marketing, finance, and HR - delivering 3 complex final project automation systems.",
    ],
    skills: [
      SkillNames.N8N,
      SkillNames.GROQ,
      SkillNames.TELEGRAM,
      SkillNames.NOTION,
      SkillNames.SUPABASE,
      SkillNames.DEEPSEEK,
    ],
  },
  {
    id: 3,
    periods: [{ start: "Sep 2025", end: "Dec 2025" }],
    title: "Studi Independen - Fullstack Web Developer Participant",
    company: "Nurul Fikri Academy (NF Academy)",
    description: [
      "Built responsive web interfaces using React, JavaScript ES6, Tailwind CSS, and Bootstrap integrated with backend APIs.",
      "Developed backend architecture, relational databases, and REST APIs using PHP, Laravel, and MySQL.",
      "Led final project Gizimon MBG as Project Manager & Frontend Developer using Agile methodology and Git/GitHub version control.",
    ],
    skills: [
      SkillNames.REACT,
      SkillNames.LARAVEL,
      SkillNames.PHP,
      SkillNames.TAILWIND,
      SkillNames.MYSQL,
      SkillNames.GIT,
      SkillNames.GITHUB,
    ],
  },
  {
    id: 4,
    periods: [{ start: "Oct 2022", end: "Dec 2022" }],
    title: "Laboratory Quality Assurance (LQA) Intern",
    company: "PT Gunanusa Eramandiri · Industrial Internship",
    description: [
      "Conducted product quality testing, stability tests, and benchmarking to ensure compliance with industrial quality standards (rated GOOD).",
      "Prepared customer samples, product trials, and innovative formula mock-ups to support product development.",
      "Reviewed laboratory test data and performed periodic material stock-taking for documentation accuracy.",
    ],
    skills: [SkillNames.NOTION, SkillNames.ODOO],
  },
  {
    id: 5,
    periods: [{ start: "Sep 2023", end: "Present" }],
    title: "B.Sc. Information Systems (GPA 3.99 / 4.00) & Certifications",
    company: "STT Terpadu Nurul Fikri · BNSP · freeCodeCamp · n8n · ASEAN Foundation",
    description: [
      "Undergraduate Information Systems student (GPA 3.99/4.00) - Impactful Publication Thesis Track (2027): Evaluating Hermes-Based AI Agent Performance in Digital Agency Workflow Orchestration Using Task Success Rate (TSR).",
      "National Certifications (2026): BNSP Artificial Intelligence Management (LSP Teknologi Informatika Bisnis Digital) & BNSP Junior Web Developer (LSP Teknologi Digital).",
      "Technical Certifications (2026): freeCodeCamp Python Developer (300h) & Responsive Web Design (300h), AI Ready ASEAN (ASEAN Foundation & Google.org), n8n Academy N8N101 & N8N102.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.N8N,
      SkillNames.REACT,
      SkillNames.LARAVEL,
      SkillNames.FIGMA,
      SkillNames.ODOO,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
