import Image from "next/image";
import { Caveat } from "next/font/google";
import { skillCategories } from "./data";

const annotationFont = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export function SkillsPanel() {
  return (
    <section className="card-surface thin-scrollbar flex h-full flex-col overflow-y-auto rounded-[1.75rem] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
      <header className="relative mb-8">
        <div className="flex items-start gap-4 pr-0 sm:pr-40">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-6">
              <path d="M8 8 4.5 12 8 16" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 8l3.5 4L16 16" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13.4 6.6 10.6 17.4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.18em] text-primary uppercase">My Skills</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-[1.85rem]">
              Technologies & Tools I Work With
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              A practical toolkit for building modern, scalable, AI-powered web applications
              from frontend to deployment.
            </p>
          </div>
        </div>

        <div className={`pointer-events-none absolute top-0 right-0 hidden text-primary sm:block ${annotationFont.className}`}>
          <p className="rotate-[-6deg] text-xl font-semibold leading-tight dark:text-blue-300">
            Good tools build
            <br />
            great ideas
          </p>
          <svg
            viewBox="0 0 80 40"
            className="mt-1 ml-8 h-8 w-16 text-primary dark:text-blue-300"
            fill="none"
            aria-hidden
          >
            <path
              d="M8 8c18 2 28 10 40 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="3 4"
            />
            <path d="M42 20l8 6-10 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className={`rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-0.5 ${category.tone}`}
          >
            <h3 className={`text-[15px] font-bold ${category.titleColor}`}>{category.title}</h3>

            {"skills" in category ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-2.5 py-1.5 text-[12px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900/70 dark:text-slate-200"
                  >
                    <span className={`size-2.5 shrink-0 rounded-full ${skill.color}`} />
                    {skill.name}
                  </span>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-slate-700 shadow-sm dark:bg-slate-900/70 dark:text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

  
    </section>
  );
}
