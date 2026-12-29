"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { RoleTitle } from "./role-title";
import { useTheme } from "./theme-provider";
import { navItems, socials } from "./data";

const socialIcons: Record<string, ReactNode> = {
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[16px]">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[15px]">
      <path d="M6.94 8.5H3.75V20h3.19V8.5ZM5.35 7.08a1.85 1.85 0 1 0 0-3.7 1.85 1.85 0 0 0 0 3.7ZM20.25 20h-3.18v-5.6c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20H9.88V8.5h3.05v1.57h.04c.42-.8 1.46-1.65 3-1.65 3.21 0 3.8 2.11 3.8 4.86V20Z" />
    </svg>
  ),
  LeetCode: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[15px]">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.75 5.329 5.329 0 0 0 .125.75c.247.854.703 1.63 1.209 2.104l3.854 4.126 5.406 5.788a1.374 1.374 0 0 0 1.922 0c.532-.527.532-1.383 0-1.91l-5.406-5.788-3.854-4.126a2.528 2.528 0 0 1-.586-1.014 2.578 2.578 0 0 1 0-.726 2.528 2.528 0 0 1 .586-1.014l3.854-4.126 5.406-5.788c.532-.527.532-1.383 0-1.91A1.374 1.374 0 0 0 13.483 0zm.927 15.275a1.373 1.373 0 0 0-1.938 0l-2.582 2.582a1.374 1.374 0 0 0 0 1.938c.535.535 1.403.535 1.938 0l2.582-2.582a1.374 1.374 0 0 0 0-1.938zm6.01-6.01a1.373 1.373 0 0 0-1.938 0l-7.19 7.19a1.374 1.374 0 0 0 0 1.938c.535.535 1.403.535 1.938 0l7.19-7.19a1.374 1.374 0 0 0 0-1.938z" />
    </svg>
  ),
  Email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="size-[15px]">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
      <path d="m5.5 8 6.5 4.5L18.5 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const navIcons: Record<string, ReactNode> = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[1.05rem]">
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
    </svg>
  ),
  about: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[1.05rem]">
      <circle cx="12" cy="8" r="3.1" />
      <path d="M5.5 19c1.5-3 3.9-4.5 6.5-4.5S17 16 18.5 19" strokeLinecap="round" />
    </svg>
  ),
  skills: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[1.05rem]">
      <path d="M8 8 4.5 12 8 16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 8l3.5 4L16 16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.4 6.6 10.6 17.4" strokeLinecap="round" />
    </svg>
  ),
  experience: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[1.05rem]">
      <rect x="3.5" y="8" width="17" height="11" rx="2" />
      <path d="M8 8V6.6A2.4 2.4 0 0 1 10.4 4.2h3.2A2.4 2.4 0 0 1 16 6.6V8" strokeLinecap="round" />
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[1.05rem]">
      <rect x="3.5" y="4.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="4.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="12.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="12.5" width="7" height="7" rx="1.5" />
    </svg>
  ),
  education: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[1.05rem]">
      <path d="M3 10.5 12 5l9 5.5-9 5.5-9-5.5Z" strokeLinejoin="round" />
      <path d="M6.5 12.5v4c0 .5 2.4 2.1 5.5 2.1s5.5-1.6 5.5-2.1v-4" strokeLinecap="round" />
    </svg>
  ),
  contact: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[1.05rem]">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m5.2 8 6.8 4.8L18.8 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function ProfileSidebar() {
  const pathname = usePathname();
  const { dark, setTheme } = useTheme();

  return (
    <aside className="card-surface panel-height relative flex w-full shrink-0 flex-col overflow-hidden rounded-[1.75rem] lg:w-[300px] xl:w-[320px]">
      <div className="relative z-0 h-24 shrink-0 overflow-hidden">
        <Image
          src="/cover.webp"
          alt=""
          fill
          className="object-cover object-center"
          sizes="320px"
          priority
        />
      </div>

      <div className="absolute top-24 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <div className="relative size-[88px]">
          <div className="size-full overflow-hidden rounded-full border-[4px] border-white bg-slate-200 shadow-[0_8px_20px_rgba(15,23,42,0.18)] dark:border-slate-800 dark:bg-slate-700">
            <Image
              src="/492401984_1220065949474227_4520889787150600440_n_euvc2o.webp"
              alt="Shahadat Jaman"
              width={176}
              height={176}
              className="size-full object-cover object-[center_20%]"
              priority
            />
          </div>
          
        </div>
      </div>

      <div className="thin-scrollbar relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-5 pt-14">
        <div className="text-center">
          <h1 className="inline-flex items-center justify-center gap-1.5 text-[1.35rem] font-extrabold tracking-tight text-navy">
            Shahadat Jaman
            <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-primary" aria-label="Verified" role="img">
              <path
                fill="currentColor"
                d="M12 2.5 14.1 4l2.5-.4.9 2.4 2.4.9-.4 2.5L21.5 12l-1.5 2.1.4 2.5-2.4.9-.9 2.4-2.5-.4L12 21.5l-2.1-1.5-2.5.4-.9-2.4-2.4-.9.4-2.5L2.5 12l1.5-2.1-.4-2.5 2.4-.9.9-2.4 2.5.4L12 2.5Z"
              />
              <path
                fill="none"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m8.2 12.1 2.4 2.4 5.2-5.2"
              />
            </svg>
          </h1>
          <RoleTitle className="mt-1 text-[13px] font-semibold text-[#5BA3F5] dark:text-blue-300" />
          <p className="mx-auto mt-3 max-w-[230px] text-[12px] leading-relaxed text-muted">
            Building modern web applications with clean code, great performance and real user impact.
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2.5">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className={`flex size-9 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5 ${social.accent}`}
            >
              {socialIcons[social.label]}
            </a>
          ))}
        </div>

        <nav aria-label="Primary" className="mt-6 space-y-1 lg:mt-3 lg:space-y-0.5">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] lg:py-2 font-semibold transition-all duration-200 ${
                  active
                    ? "bg-blue-50 text-primary dark:bg-blue-500/15 dark:text-blue-300"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-200"
                }`}
              >
                {active && (
                  <span className="absolute top-1/2 left-0 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-primary" />
                )}
                <span className={active ? "text-primary dark:text-blue-300" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"}>
                  {navIcons[item.id]}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 pt-6 lg:pt-3">
          <div
            role="group"
            aria-label="Color theme"
            className="relative grid grid-cols-2 gap-1 rounded-2xl border border-slate-100 bg-slate-100/80 p-1 dark:border-slate-700/80 dark:bg-slate-950/60"
          >
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-xl shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                dark
                  ? "translate-x-full bg-slate-800 shadow-[0_4px_14px_rgba(0,0,0,0.35)]"
                  : "translate-x-0 bg-white shadow-[0_4px_14px_rgba(37,99,235,0.12)]"
              }`}
            />
            <button
              type="button"
              onClick={() => setTheme("light")}
              aria-pressed={!dark}
              className={`relative z-10 flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[12px] font-semibold transition-colors duration-300 ${
                dark
                  ? "text-slate-400 hover:text-slate-200"
                  : "text-amber-600"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="size-3.5">
                <circle cx="12" cy="12" r="3.6" />
                <path
                  d="M12 2.8v1.7M12 19.5v1.7M4.5 12H2.8M21.2 12h-1.7M5.3 5.3l1.2 1.2M17.5 17.5l1.2 1.2M18.7 5.3l-1.2 1.2M6.5 17.5l-1.2 1.2"
                  strokeLinecap="round"
                />
              </svg>
              Light
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              aria-pressed={dark}
              className={`relative z-10 flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[12px] font-semibold transition-colors duration-300 ${
                dark
                  ? "text-blue-300"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="size-3.5">
                <path
                  d="M20 13.4A7.4 7.4 0 1 1 10.6 4 5.9 5.9 0 0 0 20 13.4Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Dark
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href="https://drive.google.com/file/d/1MU9gpuLjHP5T5GOSQE46st0xtjUxjqzA/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-primary px-2.5 py-2.5 text-[11px] font-semibold text-white shadow-[0_6px_14px_rgba(37,99,235,0.28)] transition hover:bg-blue-700 sm:text-[12px]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="size-3.5 shrink-0">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" strokeLinejoin="round" />
                <path d="M14 3v5h5M9 13h6M9 17h4" strokeLinecap="round" />
              </svg>
              View Resume
            </a>
            <a
              href={socials.find((s) => s.label === "LinkedIn")?.href ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0A66C2]/30 bg-[#0A66C2]/10 px-2.5 py-2.5 text-[11px] font-semibold text-[#0A66C2] transition hover:bg-[#0A66C2] hover:text-white dark:border-[#0A66C2]/40 dark:bg-[#0A66C2]/15 dark:text-blue-300 dark:hover:bg-[#0A66C2] dark:hover:text-white sm:text-[12px]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5 shrink-0">
                <path d="M6.94 8.5H3.75V20h3.19V8.5ZM5.35 7.08a1.85 1.85 0 1 0 0-3.7 1.85 1.85 0 0 0 0 3.7ZM20.25 20h-3.18v-5.6c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20H9.88V8.5h3.05v1.57h.04c.42-.8 1.46-1.65 3-1.65 3.21 0 3.8 2.11 3.8 4.86V20Z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
