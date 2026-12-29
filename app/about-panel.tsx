import Image from "next/image";
import { Caveat } from "next/font/google";

const signatureFont = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const stats = [
  {
    value: "2.5",
    label: "Years Experience",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <rect x="3.5" y="8" width="17" height="11" rx="2" />
        <path d="M8 8V6.6A2.4 2.4 0 0 1 10.4 4.2h3.2A2.4 2.4 0 0 1 16 6.6V8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "3",
    label: "Professional Roles",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <circle cx="7" cy="6" r="2" />
        <circle cx="7" cy="18" r="2" />
        <path d="M7 8v8M12 6h8M12 12h6M12 18h8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "SaaS",
    label: "Founder of Barakain",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z" strokeLinejoin="round" />
        <path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: "AI",
    label: "LLM Integration",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <path d="M10.5 4c.7 4.3 2.2 5.8 6.5 6.5-4.3.7-5.8 2.2-6.5 6.5-.7-4.3-2.2-5.8-6.5-6.5 4.3-.7 5.8-2.2 6.5-6.5Z" strokeLinejoin="round" />
        <path d="M18 14.5v5M15.5 17h5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const personalDetails = [
  {
    label: "Name",
    value: "Shahadat Jaman",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <circle cx="12" cy="8" r="3" />
        <path d="M5.5 19c1.5-3 3.9-4.5 6.5-4.5S17 16 18.5 19" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Bogura, Bangladesh",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" strokeLinejoin="round" />
        <circle cx="12" cy="11" r="2.1" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "shahadatjaman287@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m5.2 8 6.8 4.8L18.8 8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+880 1811-808391",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <path
          d="M8.2 4.5h2.4l1.1 3.2-1.5 1.1a11.5 11.5 0 0 0 5 5l1.1-1.5 3.2 1.1v2.4c0 .7-.5 1.3-1.2 1.4A14.8 14.8 0 0 1 4.5 7.7c.1-.7.7-1.2 1.4-1.2Z"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Education",
    value: "SSC (2019), Mohichoron M.L High School",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <path d="M3 10.5 12 5l9 5.5-9 5.5-9-5.5Z" strokeLinejoin="round" />
        <path d="M6.5 12.5v4c0 .5 2.4 2.1 5.5 2.1s5.5-1.6 5.5-2.1v-4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Availability",
    value: "Open to opportunities",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <circle cx="12" cy="12" r="7.5" />
        <path d="M12 8.5v4l2.5 1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function AboutPanel() {
  return (
    <section className="card-surface thin-scrollbar h-full overflow-y-auto rounded-[1.75rem] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[12px] font-semibold text-primary dark:bg-blue-500/15 dark:text-blue-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3.5">
              <circle cx="12" cy="8" r="3" />
              <path d="M5.5 19c1.5-3 3.9-4.5 6.5-4.5S17 16 18.5 19" strokeLinecap="round" />
            </svg>
            About Me
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-[2.1rem]">
            Hi, I&apos;m Shahadat from Bangladesh
          </h2>

          <p className="mt-4 text-[15px] font-medium leading-7 text-primary/90 dark:text-blue-300">
            I&apos;m a Full Stack and AI Engineer with 2.5 years of professional experience in
            full-stack web development, and the founder of Barakain, an AI-powered SaaS product.
          </p>

          <div className="mt-4 space-y-3 text-[14px] leading-7 text-slate-600 dark:text-slate-300">
            <p>
              My frontend and backend expertise covers{" "}
              <span className="font-semibold text-navy">React.js, Next.js, Node.js, and NestJS</span>,
              spanning SaaS architecture, RESTful API development, and database design and
              optimization.
            </p>
            <p>
              At Barakain, I own engineering across every layer of a business management and POS
              platform, including an AI assistant that answers questions about sales, inventory, and
              accounts. Earlier, at Bseba and Codezye, I worked on e-commerce, POS, LMS, and business
              management applications.
            </p>
            <p>
              Today, I build scalable, maintainable applications and integrate AI and LLMs into
              real-world business software.
            </p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl">
         <Image
          src="/about.png"
          alt="Shahadat Jaman working at a desk"
          width={640}
          height={520}
          className="h-full w-full object-cover scale-110 sm:scale-125 lg:scale-145"
          loading="eager"
        />
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-3 rounded-2xl bg-blue-50/80 px-4 py-3.5 dark:bg-blue-500/10"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm dark:bg-slate-900 dark:text-blue-300">
              {stat.icon}
            </div>
            <div>
              <p className="text-lg font-extrabold leading-none text-navy">{stat.value}</p>
              <p className="mt-1 text-[11px] font-medium text-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 border-t border-slate-100 pt-8 dark:border-slate-700/80 lg:grid-cols-2 lg:gap-10">
        <div>
          <h3 className="flex items-center gap-2 text-base font-bold text-navy">
            <span className="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                <path d="M8 7h8M8 12h8M8 17h5" strokeLinecap="round" />
                <rect x="4" y="4" width="16" height="16" rx="2.5" />
              </svg>
            </span>
            Personal Details
          </h3>

          <ul className="mt-5 space-y-4">
            {personalDetails.map((item) => (
              <li key={item.label} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">{item.label}</p>
                  <p className="mt-0.5 text-[14px] font-semibold text-navy">{item.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:border-l lg:border-slate-100 lg:pl-10 dark:lg:border-slate-700/80">
          <h3 className="flex items-center gap-2 text-base font-bold text-navy">
            <span className="flex size-8 items-center justify-center rounded-lg bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                <path d="M12 4.5 14.2 9l4.8.5-3.6 3.3.9 4.7L12 15.4 7.7 17.5l.9-4.7L5 9.5 9.8 9 12 4.5Z" strokeLinejoin="round" />
              </svg>
            </span>
            My Journey
          </h3>

          <div className="mt-5 space-y-3 text-[14px] leading-7 text-slate-600 dark:text-slate-300">
            <p>
              I completed my SSC in 2019. When the COVID-19 pandemic paused my academic journey, I
              used that time to explore programming. My first line of JavaScript, printing{" "}
              <span className="font-semibold text-navy">&quot;Hello, World&quot;</span>, marked the
              beginning of my journey into tech.
            </p>
            <p>
              Despite family challenges and not being able to continue formal education, I stayed
              committed. With my parents&apos; support, I became a self-taught developer. I believe
              dedication beats circumstance, and I build purposeful software that solves real
              problems for real people.
            </p>
          </div>

          <div className="mt-8">
            <p className={`${signatureFont.className} text-3xl font-semibold text-primary dark:text-blue-300`}>
              Shahadat Jaman
            </p>
            <p className="mt-1 text-[12px] font-semibold tracking-wide text-primary/80 dark:text-blue-300/80">
              Full Stack Engineer | AI Engineer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
