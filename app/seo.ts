import type { Metadata } from "next";

export const siteConfig = {
  name: "Shahadat Jaman",
  shortName: "Shahadat",
  title: "Shahadat Jaman — Full Stack Developer",
  description:
    "Full Stack Developer from Bangladesh building modern web applications with React, Next.js, Node.js, and clean, high-performance code.",
  locale: "en_US",
  email: "shahadatjaman287@gmail.com",
  location: "Bogura District, Rajshahi Division, Bangladesh",
  jobTitle: "Full Stack Developer",
  ogImage: "/492401984_1220065949474227_4520889787150600440_n_euvc2o.webp",
  keywords: [
    "Shahadat Jaman",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Web Developer Bangladesh",
    "Frontend Developer",
    "Backend Developer",
    "TypeScript",
    "Portfolio",
  ],
  socials: {
    github: "https://github.com/shax26",
    linkedin: "https://www.linkedin.com/in/shax26",
    leetcode: "https://leetcode.com/u/shax26/",
  },
} as const;

export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: Readonly<PageSeoInput>): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path === "/" ? "" : path}`;
  const ogImage = `${siteUrl}${siteConfig.ogImage}`;

  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 507,
          height: 391,
          alt: `${siteConfig.name} — ${siteConfig.jobTitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function personJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteUrl,
    image: `${siteUrl}${siteConfig.ogImage}`,
    email: siteConfig.email,
    jobTitle: siteConfig.jobTitle,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bogura",
      addressRegion: "Rajshahi",
      addressCountry: "BD",
    },
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.leetcode,
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "Full Stack Development",
      "Web Applications",
    ],
  };
}

export function websiteJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
    },
  };
}

export const pageSeo = {
  experience: {
    title: "Experience",
    description:
      "Professional experience of Shahadat Jaman — Founder and Full Stack / AI Engineer at Barakain, and Full Stack Developer at Bseba and Codezye.",
    path: "/experience",
    keywords: ["Work Experience", "Career", "Barakain", "Bseba", "Codezye", "AI Engineer"],
  },
  about: {
    title: "About",
    description:
      "Learn about Shahadat Jaman, a Full Stack and AI Engineer from Bangladesh and founder of Barakain, building SaaS products with Next.js, NestJS, and LLMs.",
    path: "/about",
    keywords: ["About", "Biography", "Self-taught Developer", "Full Stack Engineer", "AI Engineer"],
  },
  skills: {
    title: "Skills",
    description:
      "Technical skills of Shahadat Jaman — React, Next.js, Node.js, AI engineering, LLM and OpenAI API integration, databases, and tools.",
    path: "/skills",
    keywords: ["Skills", "Tech Stack", "React", "Next.js", "Node.js", "AI Engineering", "LLM Integration", "OpenAI API"],
  },
  projects: {
    title: "Projects",
    description:
      "Selected projects by Shahadat Jaman — Barakain SaaS, BazaarHub eCommerce, the zkteco-terminal SDK, the nodetake CLI, and a ChatGPT extension.",
    path: "/projects",
    keywords: ["Projects", "Portfolio", "Barakain", "BazaarHub", "zkteco-terminal", "nodetake", "SaaS", "Web Applications"],
  },
  contact: {
    title: "Contact",
    description:
      "Get in touch with Shahadat Jaman for project inquiries, collaboration, or job opportunities. Based in Bangladesh and open to remote work.",
    path: "/contact",
    keywords: ["Contact", "Hire", "Collaboration", "Remote Work"],
  },
} as const;
