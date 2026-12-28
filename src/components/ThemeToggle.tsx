import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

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
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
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
