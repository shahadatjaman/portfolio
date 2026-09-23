"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Caveat } from "next/font/google";

const signatureFont = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const contactCards = [
  {
    id: "email",
    label: "Email",
    value: "shahadatjaman287@gmail.com",
    copyValue: "shahadatjaman287@gmail.com",
    tone: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m5.2 8 6.8 4.8L18.8 8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "phone",
    label: "Phone",
    value: "+8801811808391",
    copyValue: "+8801811808391",
    tone: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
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
    id: "location",
    label: "Location",
    value: "Bogura District, Rajshahi Division, Bangladesh",
    copyValue: "Bogura District, Rajshahi Division, Bangladesh",
    tone: "bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" strokeLinejoin="round" />
        <circle cx="12" cy="11" r="2.1" />
      </svg>
    ),
  },
  {
    id: "availability",
    label: "Availability",
    value: "Open to opportunities",
    copyValue: null as string | null,
    tone: "bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
        <circle cx="12" cy="12" r="7.5" />
        <path d="M12 8.5v4l2.5 1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
] as const;

const socialIcons: Record<string, ReactNode> = {
  GitHub: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path d="M6.94 8.5H3.75V20h3.19V8.5ZM5.35 7.08a1.85 1.85 0 1 0 0-3.7 1.85 1.85 0 0 0 0 3.7ZM20.25 20h-3.18v-5.6c0-1.33-.02-3.05-1.86-3.05-1.86 0-2.15 1.45-2.15 2.95V20H9.88V8.5h3.05v1.57h.04c.42-.8 1.46-1.65 3-1.65 3.21 0 3.8 2.11 3.8 4.86V20Z" />
    </svg>
  ),
  LeetCode: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.75 5.329 5.329 0 0 0 .125.75c.247.854.703 1.63 1.209 2.104l3.854 4.126 5.406 5.788a1.374 1.374 0 0 0 1.922 0c.532-.527.532-1.383 0-1.91l-5.406-5.788-3.854-4.126a2.528 2.528 0 0 1-.586-1.014 2.578 2.578 0 0 1 0-.726 2.528 2.528 0 0 1 .586-1.014l3.854-4.126 5.406-5.788c.532-.527.532-1.383 0-1.91A1.374 1.374 0 0 0 13.483 0zm.927 15.275a1.373 1.373 0 0 0-1.938 0l-2.582 2.582a1.374 1.374 0 0 0 0 1.938c.535.535 1.403.535 1.938 0l2.582-2.582a1.374 1.374 0 0 0 0-1.938zm6.01-6.01a1.373 1.373 0 0 0-1.938 0l-7.19 7.19a1.374 1.374 0 0 0 0 1.938c.535.535 1.403.535 1.938 0l7.19-7.19a1.374 1.374 0 0 0 0-1.938z" />
    </svg>
  ),
  Email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m5.2 8 6.8 4.8L18.8 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3.5">
      <rect x="8" y="8" width="11" height="11" rx="2" />
      <path d="M5 16V6.5A1.5 1.5 0 0 1 6.5 5H16" strokeLinecap="round" />
    </svg>
  );
}

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactPanel() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  async function copyValue(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("loading");
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;

      if (!response.ok) {
        setStatus("error");
        setFeedback(data?.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback("Message sent! I'll get back to you soon.");
      form.reset();
      window.setTimeout(() => {
        setStatus("idle");
        setFeedback(null);
      }, 3200);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section className="card-surface thin-scrollbar flex h-full flex-col overflow-y-auto rounded-[1.75rem] px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
      <header className="mb-7">
        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-[12px] font-semibold text-primary dark:bg-blue-500/15 dark:text-blue-300">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3.5">
            <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
            <path d="m5.2 8 6.8 4.8L18.8 8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Get In Touch
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-[2rem]">Contact Me</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          Have a project in mind or just want to say hello? Feel free to reach out — I&apos;d love to
          connect and collaborate.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3">
          {contactCards.map((card) => (
            <div
              key={card.id}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-3.5 py-3 dark:border-slate-700/80 dark:bg-slate-900/40"
            >
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${card.tone}`}>
                {card.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">{card.label}</p>
                <p className="mt-0.5 flex items-center gap-2 text-[13px] font-semibold text-navy">
                 
                  <span className="truncate">{card.value}</span>
                </p>
              </div>
              {card.copyValue ? (
                <button
                  type="button"
                  onClick={() => {
                    if (card.copyValue) copyValue(card.id, card.copyValue);
                  }}
                  aria-label={`Copy ${card.label}`}
                  className="flex size-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-primary dark:hover:bg-slate-800"
                >
                  {copiedId === card.id ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5 text-emerald-500">
                      <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <CopyIcon />
                  )}
                </button>
              ) : null}
            </div>
          ))}

          
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 dark:border-slate-700/80 dark:bg-slate-900/40 sm:p-6"
        >
          <div className="mb-5 flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-[0_8px_18px_rgba(37,99,235,0.3)]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                <path d="M4 11.5 20 4l-4.5 16-3.2-6.3L4 11.5Z" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h3 className="text-base font-bold text-navy">Send Me a Message</h3>
              <p className="mt-0.5 text-[12px] text-muted">I usually reply within 24 hours.</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-[12px] font-semibold text-navy">
              Your Name <span className="text-rose-500">*</span>
              <span className="relative mt-1.5 block">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                    <circle cx="12" cy="8" r="3" />
                    <path d="M5.5 19c1.5-3 3.9-4.5 6.5-4.5S17 16 18.5 19" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-[13px] text-navy outline-none transition focus:border-primary dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </span>
            </label>

            <label className="block text-[12px] font-semibold text-navy">
              Your Email <span className="text-rose-500">*</span>
              <span className="relative mt-1.5 block">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path d="m5.2 8 6.8 4.8L18.8 8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-[13px] text-navy outline-none transition focus:border-primary dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </span>
            </label>
          </div>

          <label className="mt-3 block text-[12px] font-semibold text-navy">
            Subject <span className="text-rose-500">*</span>
            <span className="relative mt-1.5 block">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                  <path d="M4 8h16M4 12h10M4 16h7" strokeLinecap="round" />
                </svg>
              </span>
              <select
                required
                name="subject"
                defaultValue=""
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pr-8 pl-10 text-[13px] text-navy outline-none transition focus:border-primary dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="" disabled>
                  Select a subject
                </option>
                <option value="project">Project Inquiry</option>
                <option value="collaboration">Collaboration</option>
                <option value="job">Job Opportunity</option>
                <option value="other">Other</option>
              </select>
            </span>
          </label>

          <label className="mt-3 block text-[12px] font-semibold text-navy">
            Your Message <span className="text-rose-500">*</span>
            <span className="relative mt-1.5 block">
              <span className="pointer-events-none absolute top-3 left-3 text-slate-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                  <path d="M5 6.5h14v11H5z" strokeLinejoin="round" />
                  <path d="M8 10h8M8 13.5h5" strokeLinecap="round" />
                </svg>
              </span>
              <textarea
                required
                name="message"
                rows={4}
                placeholder="Tell me about your project or idea..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-[13px] text-navy outline-none transition focus:border-primary dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </span>
          </label>

          {feedback && (
            <p
              role="status"
              className={`mt-3 rounded-xl px-3 py-2 text-[12px] font-medium ${
                status === "error"
                  ? "bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300"
                  : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
              }`}
            >
              {feedback}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-[13px] font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.3)] transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading"
              ? "Sending..."
              : status === "success"
                ? "Message Sent!"
                : "Send Message"}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
              <path d="M4 11.5 20 4l-4.5 16-3.2-6.3L4 11.5Z" strokeLinejoin="round" />
            </svg>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </div>

   
    </section>
  );
}
