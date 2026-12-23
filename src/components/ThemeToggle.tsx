import { useEffect, useState } from "react";

/**
 * Tactile dark/light theme switch inspired by hardware toggle switches.
 * Defaults to dark mode to match SSR output and avoid hydration mismatches.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        // Ignore storage errors in restricted contexts.
      }
      return next;
    });
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Helles Design aktivieren" : "Dunkles Design aktivieren"}
      title={isDark ? "Helles Design aktivieren" : "Dunkles Design aktivieren"}
      onClick={toggle}
      className={`relative flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full p-1 ${
        isDark ? "theme-track-dark" : "surface-inset"
      }`}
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
        className={`pointer-events-none absolute left-2 h-3.5 w-3.5 transition-opacity duration-200 ${
          isDark ? "text-primary-foreground/85 opacity-80" : "opacity-0"
        }`}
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
        className={`pointer-events-none absolute right-2 h-3.5 w-3.5 transition-opacity duration-200 ${
          isDark ? "opacity-0" : "text-muted-foreground opacity-80"
        }`}
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      </svg>

      {/* Tactile circular knob */}
      <span
        className={`theme-knob relative z-10 flex h-6 w-6 items-center justify-center rounded-full ${
          isDark
            ? "translate-x-6 bg-background text-primary-highlight shadow-[0_2px_6px_oklch(0_0_0_/_45%),inset_0_1px_0_oklch(1_0_0_/_12%)]"
            : "surface-raised-sm translate-x-0 text-primary"
        }`}
      >
        {isDark ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3 w-3"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        )}
      </span>
    </button>
  );
}
