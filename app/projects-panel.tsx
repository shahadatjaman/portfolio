"use client";

import { useState } from "react";
import { Caveat } from "next/font/google";
import { projectFilters, projects } from "./data";

const annotationFont = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

type Project = (typeof projects)[number];
type Filter = (typeof projectFilters)[number];

function ProjectThumb({ variant }: { variant: Project["thumb"] }) {
  if (variant === "dark-dashboard") {
    return (
      <div className="flex h-full gap-2 bg-slate-900 p-3">
        <div className="w-10 shrink-0 rounded-lg bg-slate-800" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="h-6 rounded-md bg-slate-800" />
          <div className="grid flex-1 grid-cols-3 gap-2">
            <div className="rounded-md bg-blue-500/40" />
            <div className="rounded-md bg-emerald-500/30" />
            <div className="rounded-md bg-violet-500/30" />
          </div>
          <div className="h-12 rounded-md bg-slate-800/80" />
        </div>
      </div>
    );
  }

  if (variant === "fashion-shop") {
    return (
      <div className="flex h-full flex-col gap-2 bg-rose-50 p-3 dark:bg-rose-950/40">
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 rounded-full bg-rose-200 dark:bg-rose-800" />
          <div className="h-3 w-10 rounded-full bg-rose-300 dark:bg-rose-700" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2">
          <div className="rounded-xl bg-linear-to-br from-rose-200 to-rose-100 dark:from-rose-800 dark:to-rose-900" />
          <div className="rounded-xl bg-linear-to-br from-amber-100 to-rose-50 dark:from-amber-900/40 dark:to-rose-950" />
          <div className="rounded-xl bg-linear-to-br from-slate-100 to-rose-100 dark:from-slate-800 dark:to-rose-900" />
          <div className="rounded-xl bg-linear-to-br from-rose-100 to-orange-50 dark:from-rose-900 dark:to-orange-950" />
        </div>
      </div>
    );
  }

  if (variant === "inventory-table") {
    return (
      <div className="flex h-full flex-col gap-2 bg-slate-950 p-3">
        <div className="flex gap-2">
          <div className="h-5 flex-1 rounded bg-slate-800" />
          <div className="h-5 w-14 rounded bg-emerald-500/40" />
        </div>
        {[0.9, 0.75, 0.85, 0.65, 0.8].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-emerald-400/70" />
            <div className="h-3 rounded bg-slate-800" style={{ width: `${w * 100}%` }} />
          </div>
        ))}
      </div>
    );
  }

  if (variant === "admin-charts") {
    return (
      <div className="flex h-full flex-col gap-2 bg-slate-50 p-3 dark:bg-slate-900">
        <div className="grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg bg-blue-100 dark:bg-blue-500/20" />
          <div className="h-10 rounded-lg bg-emerald-100 dark:bg-emerald-500/20" />
          <div className="h-10 rounded-lg bg-violet-100 dark:bg-violet-500/20" />
        </div>
        <div className="flex flex-1 items-end gap-1.5 rounded-xl bg-white p-2 dark:bg-slate-800">
          {[40, 65, 45, 80, 55, 70, 50].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-linear-to-t from-blue-500 to-sky-300"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "fitness-mobile") {
    return (
      <div className="flex h-full items-center justify-center gap-3 bg-linear-to-br from-orange-100 to-amber-50 p-3 dark:from-orange-950/50 dark:to-amber-950/30">
        <div className="flex h-[90%] w-[38%] flex-col gap-1.5 rounded-2xl border-2 border-slate-800 bg-white p-2 shadow-lg dark:border-slate-600 dark:bg-slate-900">
          <div className="mx-auto h-1 w-8 rounded-full bg-slate-300 dark:bg-slate-600" />
          <div className="mt-1 h-8 rounded-lg bg-orange-400/80" />
          <div className="h-3 rounded bg-slate-100 dark:bg-slate-800" />
          <div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800" />
          <div className="mt-auto grid grid-cols-2 gap-1">
            <div className="h-6 rounded bg-orange-100 dark:bg-orange-500/20" />
            <div className="h-6 rounded bg-amber-100 dark:bg-amber-500/20" />
          </div>
        </div>
        <div className="flex h-[78%] w-[32%] flex-col gap-1.5 rounded-2xl border-2 border-slate-700 bg-slate-900 p-2 shadow-lg">
          <div className="mx-auto h-1 w-6 rounded-full bg-slate-600" />
          <div className="mt-1 h-6 rounded-lg bg-orange-500/70" />
          <div className="h-2.5 rounded bg-slate-700" />
          <div className="h-2.5 w-3/4 rounded bg-slate-700" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-2 bg-sky-50 p-3 dark:bg-sky-950/40">
      <div className="h-4 w-24 rounded-full bg-sky-200 dark:bg-sky-800" />
      <div className="space-y-1.5">
        <div className="h-3 w-full rounded bg-white dark:bg-slate-800" />
        <div className="h-3 w-5/6 rounded bg-white dark:bg-slate-800" />
        <div className="h-3 w-4/6 rounded bg-white dark:bg-slate-800" />
      </div>
      <div className="mt-auto grid grid-cols-2 gap-2">
        <div className="h-14 rounded-lg bg-white dark:bg-slate-800" />
        <div className="h-14 rounded-lg bg-white dark:bg-slate-800" />
      </div>
    </div>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="size-3.5">
      <path d="M14 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 14 19 5" strokeLinecap="round" />
      <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" strokeLinecap="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

export function ProjectsPanel() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((project) =>
          project.filters.some((filter) => filter === activeFilter),
        );

  return (
    <section className="card-surface thin-scrollbar flex h-full flex-col overflow-y-auto rounded-[1.75rem] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
      <header className="relative mb-6">
        <div className="flex items-start gap-4 pr-0 sm:pr-44">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-6">
              <rect x="3.5" y="4.5" width="7" height="7" rx="1.5" />
              <rect x="13.5" y="4.5" width="7" height="7" rx="1.5" />
              <rect x="3.5" y="12.5" width="7" height="7" rx="1.5" />
              <rect x="13.5" y="12.5" width="7" height="7" rx="1.5" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-[0.18em] text-primary uppercase">My Work</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-[1.85rem]">
              Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Selected products and builds I&apos;ve shipped — from SaaS dashboards to stores, tools, and
              mobile experiences.
            </p>
          </div>
        </div>

        <div
          className={`pointer-events-none absolute top-0 right-0 hidden text-primary sm:block ${annotationFont.className}`}
        >
          <p className="-rotate-6 text-xl font-semibold leading-tight dark:text-blue-300">
            Building ideas into
            <br />
            real solutions
          </p>
          <svg
            viewBox="0 0 80 40"
            className="mt-1 ml-10 h-8 w-16 text-primary dark:text-blue-300"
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
            <path
              d="M42 20l8 6-10 1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </header>

      <div className="mb-6 flex flex-wrap gap-2">
        {projectFilters.map((filter) => {
          const active = filter === activeFilter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-200 ${
                active
                  ? "bg-primary text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)]"
                  : "bg-blue-50 text-primary hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-300 dark:hover:bg-blue-500/20"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-100 hover:shadow-[0_14px_32px_rgba(37,99,235,0.1)] dark:border-slate-700/80 dark:bg-slate-900/40 dark:hover:border-blue-500/30"
          >
            <div className="relative h-36 overflow-hidden sm:h-40">
              <ProjectThumb variant={project.thumb} />
              <span
                className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide shadow-sm backdrop-blur-sm ${project.badgeTone}`}
              >
                {project.badge}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="text-[15px] font-bold text-navy sm:text-base">{project.title}</h3>
              <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-muted sm:text-[13px]">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <span className={`size-2 rounded-full ${tech.color}`} />
                    {tech.name}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-4 border-t border-slate-100 pt-4 dark:border-slate-700/80">
                <a
                  href={project.liveUrl}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary transition hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200"
                >
                  <ExternalIcon />
                  View Live
                </a>
                <a
                  href={project.githubUrl}
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  <GitHubIcon />
                  GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-muted">No projects in this category yet.</p>
      )}
    </section>
  );
}
