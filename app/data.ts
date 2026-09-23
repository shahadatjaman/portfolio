export const experiences = [
  {
    id: "codezye",
    company: "Codezye",
    role: "Full Stack Developer",
    period: "2024 - Present",
    location: "Remote",
    type: "Full-time",
    logo: {
      label: "</>",
      className: "bg-slate-900 text-white dark:bg-slate-700",
    },
    responsibilities: [
      "Building and maintaining full-stack web applications with modern JavaScript frameworks",
      "Designing responsive, accessible user interfaces with clean component architecture",
      "Developing REST APIs and integrating third-party services for production features",
      "Collaborating with designers and stakeholders to ship high-impact product updates",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "TypeScript"],
  },
  {
    id: "bseba",
    company: "Bseba",
    role: "Frontend Developer",
    period: "2023 - 2024",
    location: "Remote",
    type: "Full-time",
    logo: {
      label: "B",
      className: "bg-blue-600 text-white",
    },
    responsibilities: [
      "Developed polished product interfaces with a strong focus on performance and UX",
      "Implemented reusable UI systems and improved consistency across key product flows",
      "Worked closely with backend teams to integrate APIs and handle complex UI states",
      "Optimized pages for speed, responsiveness, and cross-browser reliability",
    ],
    technologies: ["React.js", "JavaScript", "CSS", "REST API", "Git", "Figma"],
  }
] as const;

export const navItems = [
  // { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "skills", label: "Skills", href: "/skills" },
  { id: "experience", label: "Experience", href: "/experience" },
  // { id: "projects", label: "Projects", href: "/projects" },
  // { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;

export const projectFilters = [
  "All",
  "Web Application",
  "SaaS",
  "E-commerce",
  "Management System",
  "Other",
] as const;

export const projects = [
  {
    id: "bms",
    title: "Business Management System",
    description:
      "A full-featured SaaS platform for managing sales, inventory, invoices, and team workflows in one place.",
    badge: "SaaS",
    badgeTone: "bg-blue-500/90 text-white",
    filters: ["Web Application", "SaaS", "Management System"],
    tech: [
      { name: "Next.js", color: "bg-slate-900" },
      { name: "React", color: "bg-[#61DAFB]" },
      { name: "Node.js", color: "bg-[#339933]" },
      { name: "PostgreSQL", color: "bg-[#336791]" },
    ],
    liveUrl: "#",
    githubUrl: "#",
    thumb: "dark-dashboard",
  },
  {
    id: "maya",
    title: "Maya Fashion E-commerce",
    description:
      "A modern online store with product catalogs, carts, checkout, and payment flows built for fashion retail.",
    badge: "E-commerce",
    badgeTone: "bg-rose-500/90 text-white",
    filters: ["Web Application", "E-commerce"],
    tech: [
      { name: "Next.js", color: "bg-slate-900" },
      { name: "React", color: "bg-[#61DAFB]" },
      { name: "Tailwind", color: "bg-[#38BDF8]" },
      { name: "Stripe", color: "bg-[#635BFF]" },
    ],
    liveUrl: "#",
    githubUrl: "#",
    thumb: "fashion-shop",
  },
  {
    id: "inventory",
    title: "Inventory Management System",
    description:
      "Track stock levels, suppliers, and warehouse movement with searchable tables and real-time status updates.",
    badge: "Inventory",
    badgeTone: "bg-emerald-500/90 text-white",
    filters: ["Web Application", "Management System"],
    tech: [
      { name: "React", color: "bg-[#61DAFB]" },
      { name: "Node.js", color: "bg-[#339933]" },
      { name: "MongoDB", color: "bg-[#47A248]" },
    ],
    liveUrl: "#",
    githubUrl: "#",
    thumb: "inventory-table",
  },
  {
    id: "admin",
    title: "Admin Dashboard Template",
    description:
      "A clean admin template with charts, KPI cards, and reusable layout patterns for analytics products.",
    badge: "Admin Panel",
    badgeTone: "bg-violet-500/90 text-white",
    filters: ["Web Application", "Other"],
    tech: [
      { name: "React", color: "bg-[#61DAFB]" },
      { name: "Tailwind", color: "bg-[#38BDF8]" },
      { name: "Chart.js", color: "bg-[#FF6384]" },
    ],
    liveUrl: "#",
    githubUrl: "#",
    thumb: "admin-charts",
  },
  {
    id: "fitness",
    title: "Fitness Tracker App",
    description:
      "A mobile-first fitness companion for logging workouts, tracking progress, and staying consistent daily.",
    badge: "Mobile App",
    badgeTone: "bg-orange-500/90 text-white",
    filters: ["Other"],
    tech: [
      { name: "React Native", color: "bg-[#61DAFB]" },
      { name: "Firebase", color: "bg-[#FFCA28]" },
    ],
    liveUrl: "#",
    githubUrl: "#",
    thumb: "fitness-mobile",
  },
  {
    id: "blog",
    title: "Tech Blog",
    description:
      "A fast content site for technical writing with MDX posts, clean typography, and category browsing.",
    badge: "Blog",
    badgeTone: "bg-sky-500/90 text-white",
    filters: ["Web Application", "Other"],
    tech: [
      { name: "Next.js", color: "bg-slate-900" },
      { name: "MDX", color: "bg-[#FCBC0A]" },
      { name: "Tailwind", color: "bg-[#38BDF8]" },
    ],
    liveUrl: "#",
    githubUrl: "#",
    thumb: "tech-blog",
  },
] as const;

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
    href: "https://www.linkedin.com/in/shax26",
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
