type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  type: string;
  summary?: string;
  logo: { src: string; className: string };
  responsibilities: readonly string[];
  technologies: readonly string[];
};

export const experiences: readonly Experience[] = [
  {
    id: "barakain",
    company: "Barakain – Business Management SaaS",
    role: "Founder & Full Stack / AI Engineer",
    period: "2026 – Present",
    type: "Founder",
    summary:
      "AI-powered business management and POS platform that helps businesses manage their daily operations.",
    logo: {
      src: "/logos/barakain.jpeg",
      className: "bg-white p-0.5",
    },
    responsibilities: [
      "Architected and built the full-stack SaaS platform end to end, owning engineering decisions across every layer.",
      "Engineered scalable Node.js and NestJS backend services, RESTful APIs, and the PostgreSQL data model.",
      "Created responsive React.js and Next.js frontends, including a custom invoice and document designer.",
      "Delivered POS, sales, purchase, inventory, accounting, and reporting modules within a single platform.",
      "Implemented multi-business and multi-store management to support businesses with multiple locations.",
      "Secured the platform with authentication, role-based access control (RBAC), and audit logging.",
      "Built an AI-powered business assistant with LLM integration via the OpenAI API, using permission-checked tools to answer questions about sales, inventory, and accounts.",
      "Managed deployment, server configuration, and ongoing maintenance of the production environment.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "REST API",
      "RBAC",
      "OpenAI API",
      "LLM Integration",
    ],
  },
  {
    id: "bseba",
    company: "Bseba",
    role: "Full Stack Developer",
    period: "February 2026 – September 2026",
    location: "Chuadanga",
    type: "Full-time",
    logo: {
      src: "/logos/bseba.png",
      className: "bg-white p-1.5",
    },
    responsibilities: [
      "Developed and maintained features for e-commerce, POS, and business management web applications.",
      "Built reusable, responsive frontend components and integrated them with backend APIs.",
      "Worked with databases and backend services to support application features and data operations.",
      "Improved application functionality and maintainability in collaboration with the development team.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    id: "codezye",
    company: "Codezye",
    role: "Full Stack Developer",
    period: "July 2025 – January 2026",
    location: "Mirpur Kazipara, Dhaka",
    type: "Full-time",
    logo: {
      src: "/logos/codezyne-mark-logo.webp",
      className: "bg-[#F7F6FD] p-1",
    },
    responsibilities: [
      "Built modern web interfaces and reusable frontend components with React.js and Next.js.",
      "Integrated REST APIs and handled application state management and forms.",
      "Developed LMS and e-commerce features using Node.js, Express.js, and MongoDB.",
      "Fixed bugs, improved usability, and collaborated with fellow developers to deliver application features.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "JavaScript",
      "Authentication",
    ],
  },
];

export const navItems = [
  // { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "skills", label: "Skills", href: "/skills" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "projects", label: "Projects", href: "/projects" },
  // { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;

export const projectFilters = [
  "All",
  "Web Application",
  "Developer Tools",
  "Browser Extension",
] as const;

type Project = {
  id: string;
  title: string;
  description: string;
  badge: string;
  badgeTone: string;
  filters: readonly (typeof projectFilters)[number][];
  tech: readonly { name: string; color: string }[];
  image: string;
  imageClassName?: string;
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
};

export const projects: readonly Project[] = [
  {
    id: "barakain",
    title: "Barakain – Business Management SaaS",
    description:
      "AI-powered business management and POS platform for managing daily operations.",
    badge: "SaaS",
    badgeTone: "bg-blue-500/90 text-white",
    filters: ["Web Application"],
    tech: [
      { name: "Next.js", color: "bg-slate-900 dark:bg-slate-200" },
      { name: "React", color: "bg-[#61DAFB]" },
      { name: "NestJS", color: "bg-[#E0234E]" },
      { name: "Node.js", color: "bg-[#339933]" },
      { name: "PostgreSQL", color: "bg-[#336791]" },
      { name: "OpenAI API", color: "bg-[#10A37F]" },
    ],
    image: "/projects/barakain.webp",
    imageClassName: "object-left",
    liveUrl: "https://barakain.com",
    liveLabel: "barakain.com",
  },
  {
    id: "bazaarhub",
    title: "BazaarHub – Multi-Vendor Marketplace",
    description:
      "A full-stack eCommerce platform where vendors run their own stores, with inventory, secure checkout, and order management.",
    badge: "E-commerce",
    badgeTone: "bg-rose-500/90 text-white",
    filters: ["Web Application"],
    tech: [
      { name: "React", color: "bg-[#61DAFB]" },
      { name: "Redux Toolkit", color: "bg-[#764ABC]" },
      { name: "MUI", color: "bg-[#007FFF]" },
      { name: "Node.js", color: "bg-[#339933]" },
      { name: "Express.js", color: "bg-slate-500" },
      { name: "MongoDB", color: "bg-[#47A248]" },
      { name: "JWT", color: "bg-rose-500" },
      { name: "Cloudinary", color: "bg-[#3448C5]" },
    ],
    image: "/projects/bazaarhub.webp",
    liveUrl: "https://mern-ecommerce-23.vercel.app/",
    githubUrl: "https://github.com/shax26/mern-eCommerce",
  },
  {
    id: "zkteco-terminal",
    title: "zkteco-terminal – ZKTeco TCP SDK",
    description:
      "A Node.js SDK for ZKTeco attendance devices over TCP, with real-time logs, user management, and device control.",
    badge: "SDK",
    badgeTone: "bg-emerald-500/90 text-white",
    filters: ["Developer Tools"],
    tech: [
      { name: "Node.js", color: "bg-[#339933]" },
      { name: "TCP Socket", color: "bg-sky-500" },
      { name: "ZKTeco Protocol", color: "bg-emerald-500" },
    ],
    image: "/projects/zkteco-terminal.webp",
    liveUrl: "https://www.npmjs.com/package/zkteco-terminal",
    liveLabel: "View on npm",
    githubUrl: "https://github.com/shax26/zkteco-terminal",
  },
  {
    id: "nodetake",
    title: "nodetake – Terminal Notes CLI",
    description:
      "A minimal CLI for taking quick notes from the terminal, saved as Markdown files and organized by date and category.",
    badge: "CLI Tool",
    badgeTone: "bg-orange-500/90 text-white",
    filters: ["Developer Tools"],
    tech: [
      { name: "Node.js", color: "bg-[#339933]" },
      { name: "Markdown", color: "bg-slate-500" },
    ],
    image: "/projects/nodetake.webp",
    liveUrl: "https://www.npmjs.com/package/nodetake",
    liveLabel: "View on npm",
    githubUrl: "https://github.com/shax26/notecli",
  },
  {
    id: "chatgpt-rm",
    title: "ChatGPT Response Manager",
    description:
      "A Chrome extension that collapses long ChatGPT responses, shows quick previews, and saves important answers for later.",
    badge: "Extension",
    badgeTone: "bg-violet-500/90 text-white",
    filters: ["Browser Extension"],
    tech: [
      { name: "JavaScript", color: "bg-[#F7DF1E]" },
      { name: "HTML", color: "bg-[#E34F26]" },
      { name: "CSS", color: "bg-[#1572B6]" },
    ],
    image: "/projects/chatgpt-rm.webp",
    githubUrl: "https://github.com/shax26/chatgpt-rm",
  },
];

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend Development",
    tone: "bg-sky-50 dark:bg-sky-500/10",
    titleColor: "text-sky-700 dark:text-sky-300",
    skills: [
      { name: "React.js", color: "bg-[#61DAFB]" },
      { name: "Next.js", color: "bg-slate-900" },
      { name: "TypeScript", color: "bg-[#3178C6]" },
      { name: "JavaScript", color: "bg-[#F7DF1E]" },
      { name: "Redux Toolkit", color: "bg-[#764ABC]" },
      { name: "Tailwind CSS", color: "bg-[#38BDF8]" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    tone: "bg-emerald-50 dark:bg-emerald-500/10",
    titleColor: "text-emerald-700 dark:text-emerald-300",
    skills: [
      { name: "Node.js", color: "bg-[#339933]" },
      { name: "Express.js", color: "bg-slate-700" },
      { name: "NestJS", color: "bg-[#E0234E]" },
      { name: "Python", color: "bg-[#3776AB]" },
      { name: "JWT", color: "bg-rose-500" },
      { name: "PostgreSQL", color: "bg-[#336791]" },
    ],
  },
  {
    id: "ai",
    title: "AI Engineering",
    tone: "bg-teal-50 sm:col-span-2 dark:bg-teal-500/10",
    titleColor: "text-teal-700 dark:text-teal-300",
    skills: [
      { name: "Large Language Model (LLM) Integration", color: "bg-violet-500" },
      { name: "OpenAI API Integration", color: "bg-[#10A37F]" },
      { name: "AI-Powered Applications", color: "bg-sky-500" },
      { name: "Prompt Engineering", color: "bg-amber-500" },
      { name: "AI Business Assistant Development", color: "bg-indigo-500" },
      { name: "AI Agent Development", color: "bg-rose-500" },
      { name: "AI-Based Data Analysis", color: "bg-cyan-500" },
    ],
  },
  {
    id: "database",
    title: "Database & ORM",
    tone: "bg-violet-50 dark:bg-violet-500/10",
    titleColor: "text-violet-700 dark:text-violet-300",
    skills: [
      { name: "PostgreSQL", color: "bg-[#336791]" },
      { name: "MongoDB", color: "bg-[#47A248]" },
      { name: "Prisma", color: "bg-slate-800" },
      { name: "MySQL", color: "bg-[#4479A1]" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Deployment",
    tone: "bg-orange-50 dark:bg-orange-500/10",
    titleColor: "text-orange-700 dark:text-orange-300",
    skills: [
      { name: "Docker", color: "bg-[#2496ED]" },
      { name: "Vercel", color: "bg-slate-900" },
      { name: "AWS", color: "bg-[#FF9900]" },
      { name: "Git", color: "bg-[#F05032]" },
      { name: "GitHub", color: "bg-slate-800" },
      { name: "CI/CD", color: "bg-indigo-500" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Editors",
    tone: "bg-blue-50 dark:bg-blue-500/10",
    titleColor: "text-blue-700 dark:text-blue-300",
    skills: [
      { name: "VS Code", color: "bg-[#007ACC]" },
      { name: "Postman", color: "bg-[#FF6C37]" },
      { name: "Figma", color: "bg-[#F24E1E]" },
      { name: "ESLint", color: "bg-[#4B32C3]" },
      { name: "Prettier", color: "bg-[#F7B93E]" },
      { name: "Linux", color: "bg-slate-700" },
    ],
  },
  {
    id: "other",
    title: "Other Skills",
    tone: "bg-fuchsia-50 dark:bg-fuchsia-500/10",
    titleColor: "text-fuchsia-700 dark:text-fuchsia-300",
    tags: [
      "RESTful APIs",
      "Authentication & Authorization",
      "Problem Solving",
      "Team Collaboration",
      "Clean Code",
      "Agile Development",
      "Communication",
    ],
  },
] as const;

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/shax26",
    accent:
      "bg-slate-100 text-slate-600 hover:bg-slate-900 hover:text-white dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-white dark:hover:text-slate-900",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shahadat-jaman-04760043a/",
    accent:
      "bg-blue-50 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-[#0A66C2] dark:hover:text-white",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/shax26/",
    accent:
      "bg-orange-50 text-[#FFA116] hover:bg-[#FFA116] hover:text-white dark:bg-orange-500/15 dark:text-orange-300 dark:hover:bg-[#FFA116] dark:hover:text-white",
  },
  {
    label: "Email",
    href: "mailto:shahadatjaman287@gmail.com",
    accent:
      "bg-blue-50 text-primary hover:bg-primary hover:text-white dark:bg-blue-500/15 dark:text-blue-300 dark:hover:bg-primary dark:hover:text-white",
  },
] as const;
