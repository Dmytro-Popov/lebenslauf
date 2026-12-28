import {
  type ComponentType,
  type KeyboardEvent,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { IconWeight } from "@phosphor-icons/react";
import { BriefcaseIcon, CodeIcon, OrbitIcon, ProjectsIcon, UserIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TABS, type TabId } from "@/data/portfolio";
import { scrollToElement } from "@/lib/smooth-scroll";

const TAB_ICONS: Record<TabId, ComponentType<{ className?: string; weight?: IconWeight }>> = {
  start: OrbitIcon,
  ueber: UserIcon,
  projekte: ProjectsIcon,
  werdegang: BriefcaseIcon,
  skills: CodeIcon,
};

const MOBILE_TABS = TABS.filter((item) => item.id !== "start");

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface PillState {
  left: number;
  top: number;
  width: number;
  height: number;
  ready: boolean;
  animate: boolean;
}

const INITIAL_PILL_STATE: PillState = {
  left: 0,
  top: 0,
  width: 0,
  height: 0,
  ready: false,
  animate: false,
};

function useSlidingPill(
  activeId: TabId,
  containerRef: RefObject<HTMLDivElement | null>,
  buttonRefs: RefObject<Record<TabId, HTMLButtonElement | null>>,
): PillState {
  const [pill, setPill] = useState<PillState>(INITIAL_PILL_STATE);
  const prevActiveIdRef = useRef<TabId>(activeId);
  const readyRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = (shouldAnimate: boolean) => {
      const activeButton = buttonRefs.current[activeId];
      if (!activeButton || activeButton.offsetWidth === 0) return;

      const nextLeft = activeButton.offsetLeft;
      const nextTop = activeButton.offsetTop;
      const nextWidth = activeButton.offsetWidth;
      const nextHeight = activeButton.offsetHeight;
      const animate = readyRef.current && shouldAnimate;
      readyRef.current = true;

      setPill((prev) => {
        if (
          prev.ready &&
          prev.left === nextLeft &&
          prev.top === nextTop &&
          prev.width === nextWidth &&
          prev.height === nextHeight &&
          prev.animate === animate
        ) {
          return prev;
        }
        return {
          left: nextLeft,
          top: nextTop,
          width: nextWidth,
          height: nextHeight,
          ready: true,
          animate,
        };
      });
    };

    const tabChanged = prevActiveIdRef.current !== activeId;
    prevActiveIdRef.current = activeId;
    measure(tabChanged);

    let disposed = false;
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure(false)) : null;
    resizeObserver?.observe(container);

    if ("fonts" in document) {
      void document.fonts.ready.then(() => {
        if (!disposed) measure(false);
      });
    }

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
    };
  }, [activeId, containerRef, buttonRefs]);

  return pill;
}

interface TabNavigationProps {
  activeTab: TabId;
  onSelectTab: (next: TabId) => void;
}

export function TabNavigation({ activeTab, onSelectTab }: TabNavigationProps) {
  const desktopListRef = useRef<HTMLDivElement | null>(null);
  const mobileListRef = useRef<HTMLDivElement | null>(null);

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

  const desktopPill = useSlidingPill(activeTab, desktopListRef, desktopRefs);
  const mobilePill = useSlidingPill(mobileActiveTab, mobileListRef, mobileRefs);

  const handleSelectMobile = (next: TabId) => {
    onSelectTab(next);
    window.requestAnimationFrame(() => {
      const main = document.getElementById("main-content");
      if (!main) return;
      scrollToElement(main, { offset: -16, block: "start", duration: 0.55 });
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
      <div data-intro-chrome="true" className="no-print intro-tabbar mb-6 hidden lg:block">
        <div className="tab-bar mx-auto flex items-center justify-between gap-2 rounded-full px-2.5 py-2.5 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:px-3.5">
          <span aria-hidden="true" className="hidden xl:block" />
          <div
            ref={desktopListRef}
            role="tablist"
            aria-label="Bereiche"
            data-pill-ready={desktopPill.ready ? "true" : undefined}
            className="tab-bar-track relative inline-flex shrink-0 items-center justify-center gap-0.5 xl:gap-1.5 2xl:gap-2.5"
          >
            <span
              aria-hidden="true"
              className="tab-pill"
              data-animate={desktopPill.animate ? "true" : undefined}
              style={{
                transform: `translate3d(${desktopPill.left}px, ${desktopPill.top}px, 0)`,
                width: `${desktopPill.width}px`,
                height: `${desktopPill.height}px`,
                opacity: desktopPill.ready ? 1 : 0,
              }}
            />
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
                  className="tab-trigger relative z-10 inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2 text-[13px] font-medium whitespace-nowrap xl:gap-2 xl:px-3.5 xl:text-sm 2xl:px-4.5"
                >
                  <Icon
                    weight={isActive ? "duotone" : "regular"}
                    className={
                      isActive
                        ? "h-3.5 w-3.5 shrink-0 text-primary xl:h-4 xl:w-4"
                        : "h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4"
                    }
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="tab-bar-actions flex shrink-0 items-center justify-end">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <nav
        aria-label="Bereiche"
        className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
      >
        <div
          ref={mobileListRef}
          role="tablist"
          aria-label="Bereiche"
          data-pill-ready={mobilePill.ready ? "true" : undefined}
          className="mobile-dock relative pointer-events-auto mx-auto grid max-w-[460px] grid-cols-4 gap-1 rounded-2xl p-1.5"
        >
          <span
            aria-hidden="true"
            className="mobile-dock-pill"
            data-animate={mobilePill.animate ? "true" : undefined}
            style={{
              transform: `translate3d(${mobilePill.left}px, ${mobilePill.top}px, 0)`,
              width: `${mobilePill.width}px`,
              height: `${mobilePill.height}px`,
              opacity: mobilePill.ready ? 1 : 0,
            }}
          />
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
                className="mobile-dock-trigger relative z-10 flex min-h-[52px] min-w-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5"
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
