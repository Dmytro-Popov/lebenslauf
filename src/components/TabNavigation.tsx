import { type ComponentType, type KeyboardEvent, useRef } from "react";
import type { IconWeight } from "@phosphor-icons/react";
import { BriefcaseIcon, CodeIcon, OrbitIcon, ProjectsIcon, UserIcon } from "@/components/Icons";
import { TABS, type TabId } from "@/data/portfolio";

const TAB_ICONS: Record<TabId, ComponentType<{ className?: string; weight?: IconWeight }>> = {
  start: OrbitIcon,
  ueber: UserIcon,
  projekte: ProjectsIcon,
  werdegang: BriefcaseIcon,
  skills: CodeIcon,
};

const MOBILE_TABS = TABS.filter((item) => item.id !== "start");

interface TabNavigationProps {
  activeTab: TabId;
  onSelectTab: (next: TabId) => void;
}

export function TabNavigation({ activeTab, onSelectTab }: TabNavigationProps) {
  const desktopRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    start: null,
    ueber: null,
    projekte: null,
    werdegang: null,
    skills: null,
  });

  const mobileRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    start: null,
    ueber: null,
    projekte: null,
    werdegang: null,
    skills: null,
  });

  const mobileActiveTab: Exclude<TabId, "start"> = activeTab === "start" ? "ueber" : activeTab;

  const handleSelectMobile = (next: TabId) => {
    onSelectTab(next);
    window.requestAnimationFrame(() => {
      const main = document.getElementById("main-content");
      if (!main) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      main.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
    mode: "desktop" | "mobile",
  ) => {
    const list = mode === "mobile" ? MOBILE_TABS : TABS;
    let targetIndex = -1;

    if (event.key === "ArrowRight") {
      targetIndex = (currentIndex + 1) % list.length;
    } else if (event.key === "ArrowLeft") {
      targetIndex = (currentIndex - 1 + list.length) % list.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = list.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const targetTab = list[targetIndex];
    if (mode === "mobile") {
      handleSelectMobile(targetTab.id);
      mobileRefs.current[targetTab.id]?.focus();
    } else {
      onSelectTab(targetTab.id);
      desktopRefs.current[targetTab.id]?.focus();
    }
  };

  return (
    <>
      <div data-intro-chrome="true" className="no-print intro-tabbar mb-5 hidden lg:block">
        <div
          role="tablist"
          aria-label="Bereiche"
          className="tab-bar flex items-center justify-center gap-1 rounded-full p-1.5"
        >
          {TABS.map((item, idx) => {
            const isActive = activeTab === item.id;
            const Icon = TAB_ICONS[item.id];
            return (
              <button
                key={item.id}
                ref={(el) => {
                  desktopRefs.current[item.id] = el;
                }}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                data-active={isActive ? "true" : undefined}
                onClick={() => onSelectTab(item.id)}
                onKeyDown={(event) => handleKeyDown(event, idx, "desktop")}
                className="tab-trigger inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap"
              >
                <Icon
                  weight={isActive ? "duotone" : "regular"}
                  className={isActive ? "h-4 w-4 shrink-0 text-primary" : "h-4 w-4 shrink-0"}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <nav
        aria-label="Bereiche"
        className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <div
          role="tablist"
          aria-label="Bereiche"
          className="mobile-dock pointer-events-auto mx-auto grid max-w-[460px] grid-cols-4 gap-1 rounded-2xl p-1.5"
        >
          {MOBILE_TABS.map((item, idx) => {
            const isActive = mobileActiveTab === item.id;
            const Icon = TAB_ICONS[item.id];
            return (
              <button
                key={item.id}
                ref={(el) => {
                  mobileRefs.current[item.id] = el;
                }}
                id={`mobile-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                aria-label={item.label}
                tabIndex={isActive ? 0 : -1}
                data-active={isActive ? "true" : undefined}
                onClick={() => handleSelectMobile(item.id)}
                onKeyDown={(event) => handleKeyDown(event, idx, "mobile")}
                className="mobile-dock-trigger flex min-h-[52px] min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5"
              >
                <Icon
                  weight={isActive ? "duotone" : "regular"}
                  className={isActive ? "h-5 w-5 shrink-0 text-primary" : "h-5 w-5 shrink-0"}
                />
                <span
                  className={`truncate text-[10px] leading-none tracking-[-0.01em] whitespace-nowrap sm:text-[11px] ${
                    isActive ? "font-semibold" : "font-medium"
                  }`}
                >
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
