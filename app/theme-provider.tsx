"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  dark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = "portfolio-theme";
const REVEAL_MS = 720;

function getPreferredTheme(): Theme {
  const stored = window.localStorage.getItem(STORAGE_KEY) as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  return "dark";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function revealRadius() {
  return Math.hypot(window.innerWidth, window.innerHeight);
}

async function transitionTheme(next: Theme) {
  const root = document.documentElement;

  if (prefersReducedMotion() || !("startViewTransition" in document)) {
    applyTheme(next);
    return;
  }

  root.classList.add("theme-revealing");

  const transition = document.startViewTransition(() => {
    applyTheme(next);
  });

  try {
    await transition.ready;

    const radius = revealRadius();
    root.animate(
      {
        clipPath: [
          `circle(0px at 0px 0px)`,
          `circle(${radius}px at 0px 0px)`,
        ],
      },
      {
        duration: REVEAL_MS,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  } finally {
    try {
      await transition.finished;
    } catch {
      // Transition may be skipped; still clean up.
    }
    root.classList.remove("theme-revealing");
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const themeRef = useRef<Theme>("dark");
  const transitioning = useRef(false);

  useEffect(() => {
    const next = document.documentElement.classList.contains("dark")
      ? "dark"
      : getPreferredTheme();
    themeRef.current = next;
    setThemeState(next);
    applyTheme(next);
  }, []);

  const changeTheme = useCallback(async (next: Theme) => {
    if (next === themeRef.current || transitioning.current) return;

    transitioning.current = true;
    themeRef.current = next;
    setThemeState(next);
    window.localStorage.setItem(STORAGE_KEY, next);

    try {
      await transitionTheme(next);
    } finally {
      transitioning.current = false;
    }
  }, []);

  const setTheme = useCallback(
    (next: Theme) => {
      void changeTheme(next);
    },
    [changeTheme],
  );

  const toggleTheme = useCallback(() => {
    void changeTheme(themeRef.current === "dark" ? "light" : "dark");
  }, [changeTheme]);

  const value = useMemo(
    () => ({
      theme,
      dark: theme === "dark",
      toggleTheme,
      setTheme,
    }),
    [setTheme, theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
