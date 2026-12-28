import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { MoonIcon, SunIcon } from "@/components/Icons";

let activeTransitionId = 0;

function applyTheme(next: boolean, onSync: (isDark: boolean) => void) {
  document.documentElement.classList.toggle("dark", next);
  onSync(next);
  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch {}
}

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startViewTransition =
      typeof document.startViewTransition === "function"
        ? document.startViewTransition.bind(document)
        : null;

    if (!isDesktop || prefersReduced || !startViewTransition) {
      applyTheme(next, setIsDark);
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
    const y = rect ? rect.top + rect.height / 2 : 48;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transitionId = ++activeTransitionId;

    const transition = startViewTransition(async () => {
      document.documentElement.classList.add("theme-transitioning");
      flushSync(() => {
        applyTheme(next, setIsDark);
      });
      await Promise.resolve();
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
          },
          {
            duration: 1500,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});

    void transition.finished.finally(() => {
      if (activeTransitionId === transitionId) {
        document.documentElement.classList.remove("theme-transitioning");
      }
    });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Farbschema wechseln"
      title={isDark ? "Zu hellem Design wechseln" : "Zu dunklem Design wechseln"}
      onClick={toggle}
      className="theme-switch theme-track relative inline-grid h-10 w-[76px] shrink-0 cursor-pointer grid-cols-2 items-center rounded-full p-1 before:absolute before:-inset-1 before:content-['']"
    >
      <span
        aria-hidden="true"
        className="theme-thumb pointer-events-none absolute top-1 left-1 h-8 w-[34px] rounded-full"
      />
      <span className="theme-slot-sun relative z-10 flex items-center justify-center">
        <SunIcon weight={isDark ? "regular" : "duotone"} className="h-4 w-4" />
      </span>
      <span className="theme-slot-moon relative z-10 flex items-center justify-center">
        <MoonIcon weight={isDark ? "duotone" : "regular"} className="h-4 w-4" />
      </span>
    </button>
  );
}
