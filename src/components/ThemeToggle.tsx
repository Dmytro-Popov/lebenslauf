import { useEffect, useState } from "react";

/**
 * Tactile dark/light theme switch.
 * Visual state is driven by `.dark` on `<html>` in CSS so SSR and light-mode
 * reloads never cause a visible knob jump; React state keeps `aria-checked` accurate.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts.
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Dunkles Design"
      title={isDark ? "Helles Design aktivieren" : "Dunkles Design aktivieren"}
      onClick={toggle}
      className="theme-switch theme-track relative flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-1 before:absolute before:-inset-2 before:content-['']"
    >
      {/* Subtle track icons */}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="theme-icon-sun pointer-events-none absolute left-1.5 h-3 w-3 text-primary-foreground transition-[opacity,transform] duration-200 motion-reduce:transition-none"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="theme-icon-moon pointer-events-none absolute right-1.5 h-3 w-3 text-muted-foreground transition-[opacity,transform] duration-200 motion-reduce:transition-none"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>

      {/* Tactile circular knob positioned purely by CSS `.dark` selector */}
      <span className="theme-knob relative z-10 flex h-5 w-5 items-center justify-center rounded-full">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="theme-glyph-moon h-2.5 w-2.5"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="theme-glyph-sun h-3 w-3"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </span>
    </button>
  );
}
