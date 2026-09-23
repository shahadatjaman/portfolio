"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "MERN Stack Developer",
  "Frontend Engineer",
   "Backend Developer",
  "React Specialist",
] as const;

type RoleTitleProps = {
  roles?: readonly string[];
  className?: string;
};

export function RoleTitle({
  roles = ROLES,
  className = "mt-1.5 text-sm font-semibold text-[#5BA3F5] dark:text-blue-300",
}: RoleTitleProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex] ?? "";
    const doneTyping = !deleting && text === current;
    const doneDeleting = deleting && text === "";

    let delay = deleting ? 36 : 72;

    if (doneTyping) delay = 1800;
    if (doneDeleting) delay = 320;

    const timer = window.setTimeout(() => {
      if (doneTyping) {
        setDeleting(true);
        return;
      }

      if (doneDeleting) {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
        return;
      }

      const nextLength = text.length + (deleting ? -1 : 1);
      setText(current.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, roleIndex, roles, text]);

  return (
    <p className={className} aria-live="polite">
      <span>{text}</span>
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-[#5BA3F5] dark:bg-blue-300" />
    </p>
  );
}
