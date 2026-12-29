import Image from "next/image";
import { experiences } from "./data";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3.5">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3.5V7M16 3.5V7M3.5 10h17" strokeLinecap="round" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3.5">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" strokeLinejoin="round" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export function ExperiencePanel() {
  return (
    <section className="card-surface thin-scrollbar flex h-full flex-col overflow-y-auto rounded-[1.75rem] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
      <header className="mb-8 flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-6">
            <rect x="3.5" y="8" width="17" height="11" rx="2" />
            <path d="M8 8V6.6A2.4 2.4 0 0 1 10.4 4.2h3.2A2.4 2.4 0 0 1 16 6.6V8" strokeLinecap="round" />
            <path d="M3.5 12.5h17" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-[1.85rem]">Experience</h2>
          <p className="mt-1 text-sm text-muted">My professional journey and the roles I&apos;ve worked in</p>
        </div>
      </header>

      <div className="relative">
        {experiences.map((job, index) => {
          const isFirst = index === 0;
          const isLast = index === experiences.length - 1;

          return (
            <article key={job.id} className="relative flex gap-4 sm:gap-5">
              <div className="relative z-10 flex w-4 shrink-0 flex-col items-center self-stretch overflow-visible">
                <span
                  className={`timeline-node ${isFirst ? "timeline-node--active" : ""}`}
                  aria-hidden
                >
                  {isFirst && <span className="timeline-node__ring" />}
                  <span className="timeline-node__dot" />
                </span>

                {!isLast && <span className="timeline-segment" aria-hidden />}
              </div>

              <div className={`min-w-0 flex-1 ${isLast ? "pb-0" : "pb-6"}`}>
                <div className="rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-300 hover:border-blue-100 hover:shadow-[0_10px_28px_rgba(37,99,235,0.08)] dark:border-slate-700/80 dark:bg-slate-900/40 dark:hover:border-blue-500/30 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div
                      className={`size-11 shrink-0 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 ${job.logo.className}`}
                    >
                      <Image
                        src={job.logo.src}
                        alt={`${job.company} logo`}
                        width={44}
                        height={44}
                        className="size-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-navy sm:text-lg">{job.company}</h3>
                      <p className="mt-0.5 text-sm font-semibold text-primary dark:text-blue-300">{job.role}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarIcon />
                          {job.period}
                        </span>
                        {job.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <LocationIcon />
                            {job.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold text-primary dark:bg-blue-500/15 dark:text-blue-300">
                    {job.type}
                  </span>
                </div>

                {job.summary && (
                  <p className="mt-5 rounded-xl bg-blue-50/70 px-4 py-3 text-[13px] font-medium leading-relaxed text-slate-700 dark:bg-blue-500/10 dark:text-slate-200">
                    {job.summary}
                  </p>
                )}

                <div className="mt-5">
                  <h4 className="text-[13px] font-bold text-navy">Key Responsibilities</h4>
                  <ul className="mt-2.5 space-y-2">
                    {job.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h4 className="text-[13px] font-bold text-navy">Technologies Used</h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
