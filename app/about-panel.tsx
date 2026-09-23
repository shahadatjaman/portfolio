import Image from "next/image";
import { Caveat } from "next/font/google";

const signatureFont = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const stats = [
  {
    value: "1+",
    label: "Year Experience",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <rect x="3.5" y="8" width="17" height="11" rx="2" />
        <path d="M8 8V6.6A2.4 2.4 0 0 1 10.4 4.2h3.2A2.4 2.4 0 0 1 16 6.6V8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "10+",
    label: "Projects Completed",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <path d="M4 7.5h16v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-11Z" strokeLinejoin="round" />
        <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "100%",
    label: "Team Collaboration",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <circle cx="9" cy="8" r="2.5" />
        <circle cx="16" cy="9" r="2.2" />
        <path d="M4.5 18.5c.9-2.6 2.7-4 4.5-4s3.6 1.4 4.5 4" strokeLinecap="round" />
        <path d="M13.2 18.5c.5-1.8 1.6-2.8 2.8-2.8 1.1 0 2 .7 2.6 2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "100%",
    label: "Passion for Learning",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5">
        <path d="M12 4.5 14.2 9l4.8.5-3.6 3.3.9 4.7L12 15.4 7.7 17.5l.9-4.7L5 9.5 9.8 9 12 4.5Z" strokeLinejoin="round" />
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
    value: "Bogura District, Rajshahi Division, Bangladesh",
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
    value: "+8801811808391",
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
            I completed my SSC in 2019. Due to the COVID-19 pandemic, I had to pause my academic
            journey — but I used that time to explore programming.
          </p>

          <div className="mt-4 space-y-3 text-[14px] leading-7 text-slate-600 dark:text-slate-300">
            <p>
              I got a computer and started learning JavaScript. I wrote my first line of code,
              printing <span className="font-semibold text-navy">&quot;Hello, World&quot;</span>, which
              marked the beginning of my journey into tech.
            </p>
            <p>
              Despite family challenges and not being able to continue formal education, I stayed
              committed and became a self-taught full-stack developer. With my parents&apos; support
              and strong personal dedication, I kept growing and pushing my boundaries.
            </p>
            <p>
              Today, I&apos;m focused on solving real-world problems through clean code, automation,
              and purposeful software.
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
          priority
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
            My Philosophy
          </h3>

          <p className="mt-5 text-[14px] leading-7 text-slate-600 dark:text-slate-300">
            Dedication beats circumstance. I build with clean code, automation, and purpose — solving
            real problems for real people, one thoughtful line at a time.
          </p>

          <div className="mt-8">
            <p className={`${signatureFont.className} text-3xl font-semibold text-primary dark:text-blue-300`}>
              Shahadat Jaman
            </p>
            <p className="mt-1 text-[12px] font-semibold tracking-wide text-primary/80 dark:text-blue-300/80">
              Full Stack Developer
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
