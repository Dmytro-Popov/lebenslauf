import { useEffect, useRef, useState } from "react";
import type { TabId } from "@/data/portfolio";

const SKILL_PROOF: Record<string, { detail: string; href: string; tab: TabId; label: string }> = {
  HTML5: {
    detail: "Frontend-Fundament · Projekte & Praxis",
    href: "#skills",
    tab: "skills",
    label: "Skills",
  },
  CSS3: {
    detail: "Responsive UI · DKompass & ADence GmbH",
    href: "#skills",
    tab: "skills",
    label: "Skills",
  },
  JavaScript: {
    detail: "Snippets & Poké Arena Battle · Praxis & Projekte",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  TypeScript: {
    detail: "DKompass & Event Scheduler · React & TS",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  React: {
    detail: "DKompass, Event Scheduler & Portfolio",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  "Node.js": {
    detail: "Backend & REST-APIs · DKompass & WBS",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
  Express: {
    detail: "REST-APIs & Backend · DKompass & WBS",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
  "REST API": {
    detail: "DKompass & Event Scheduler · Projekte",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  MongoDB: {
    detail: "Datenbanken & Backend · DKompass & WBS",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
  MySQL: {
    detail: "Relationale Datenbanken · BBQ (IHK)",
    href: "#skills",
    tab: "skills",
    label: "Skills",
  },
  "GenAI / MCP": {
    detail: "LLM-APIs (OpenAI, Anthropic, Gemini) & MCP",
    href: "#skills",
    tab: "skills",
    label: "Skills",
  },
  WordPress: {
    detail: "Kunden-Webseiten, Elementor & Gutenberg · ADence",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
};

const SKILLS = Object.keys(SKILL_PROOF);

interface SkillSphereProps {
  onSkillClick?: (skill: string) => void;
  onNavigateTab?: (tab: TabId, highlightSkill?: string) => void;
  variant?: "stage" | "compact" | "hero";
  className?: string;
}

function computeCenterTransform(el: HTMLElement): string {
  const prevTransform = el.style.transform;
  el.style.transform = "";
  const rect = el.getBoundingClientRect();
  el.style.transform = prevTransform;

  const vpW = window.innerWidth;
  const vpH = window.innerHeight;
  const dx = vpW / 2 - (rect.left + rect.width / 2);
  const dy = vpH / 2 - (rect.top + rect.height / 2);
  const isDesktop = vpW >= 1024;
  const maxW = vpW * (isDesktop ? 0.92 : 0.96);
  const maxH = vpH * 0.86;
  const fitScale = Math.min(
    rect.width > 0 ? maxW / rect.width : 1.25,
    rect.height > 0 ? maxH / rect.height : 1.25,
  );
  const scale = isDesktop
    ? Math.min(Math.max(fitScale, 1.12), 1.32)
    : Math.min(Math.max(fitScale, 1.04), 1.18);

  return `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
}

export function SkillSphere({
  onSkillClick,
  onNavigateTab,
  variant = "stage",
  className = "",
}: SkillSphereProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let scene: { dispose: () => void; skipIntro: () => void } | null = null;
    let doneTimer: number | null = null;
    let failsafeTimer: number | null = null;
    let skipTimer: number | null = null;
    let listenersAttached = false;
    let introFinished = false;
    let introStarted = false;
    let moveStarted = false;

    const shouldRunIntro = document.documentElement.dataset.intro === "pending";

    const clearIntroTimers = () => {
      if (doneTimer !== null) {
        window.clearTimeout(doneTimer);
        doneTimer = null;
      }
      if (failsafeTimer !== null) {
        window.clearTimeout(failsafeTimer);
        failsafeTimer = null;
      }
      if (skipTimer !== null) {
        window.clearTimeout(skipTimer);
        skipTimer = null;
      }
    };

    const removeSkipListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener("pointerdown", handlePointerSkip);
      window.removeEventListener("keydown", handleKeySkip);
      window.removeEventListener("resize", handleResizeSkip);
    };

    const setIntroChromeInert = (isInert: boolean) => {
      document.querySelectorAll<HTMLElement>("[data-intro-chrome='true']").forEach((el) => {
        if (isInert) {
          el.setAttribute("inert", "");
        } else {
          el.removeAttribute("inert");
        }
      });
    };

    const finishIntroCleanup = () => {
      if (introFinished) return;
      introFinished = true;
      clearIntroTimers();
      removeSkipListeners();
      setIntroChromeInert(false);
      container.style.transform = "";
      container.style.transition = "";
      container.style.willChange = "";
      delete document.documentElement.dataset.intro;
    };

    const startMove = () => {
      if (disposed || introFinished || moveStarted) return;
      moveStarted = true;
      if (failsafeTimer !== null) {
        window.clearTimeout(failsafeTimer);
        failsafeTimer = null;
      }
      setIntroChromeInert(false);
      document.documentElement.dataset.intro = "moving";
      container.style.transition = "transform 1450ms cubic-bezier(0.22, 1, 0.36, 1)";
      container.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
      doneTimer = window.setTimeout(() => {
        doneTimer = null;
        finishIntroCleanup();
      }, 1520);
    };

    const triggerSkip = () => {
      if (introFinished || !document.documentElement.dataset.intro) return;
      moveStarted = true;
      if (failsafeTimer !== null) {
        window.clearTimeout(failsafeTimer);
        failsafeTimer = null;
      }
      if (doneTimer !== null) {
        window.clearTimeout(doneTimer);
        doneTimer = null;
      }
      removeSkipListeners();
      setIntroChromeInert(false);
      scene?.skipIntro();
      document.documentElement.dataset.intro = "skipping";
      container.style.transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)";
      container.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
      skipTimer = window.setTimeout(() => {
        finishIntroCleanup();
      }, 280);
    };

    function handlePointerSkip() {
      triggerSkip();
    }

    function handleKeySkip(event: KeyboardEvent) {
      if (
        event.key === "Escape" ||
        event.key === "Enter" ||
        event.key === " " ||
        event.key === "Tab"
      ) {
        triggerSkip();
      }
    }

    function handleResizeSkip() {
      triggerSkip();
    }

    if (shouldRunIntro) {
      setIntroChromeInert(true);
      container.style.transition = "none";
      container.style.transform = computeCenterTransform(container);
      container.style.willChange = "transform";
      failsafeTimer = window.setTimeout(() => {
        finishIntroCleanup();
      }, 5000);
    }

    const waitForFonts =
      "fonts" in document
        ? Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => {
              window.setTimeout(resolve, 400);
            }),
          ])
        : Promise.resolve();

    void Promise.all([import("@/three/SphereScene"), waitForFonts])
      .then(([{ SphereScene }]) => {
        if (disposed) return;

        const activeIntro = shouldRunIntro && document.documentElement.dataset.intro === "pending";

        if (activeIntro) {
          container.style.transition = "none";
          container.style.transform = computeCenterTransform(container);
        }

        scene = new SphereScene({
          container,
          skills: SKILLS,
          intro: activeIntro,
          onAssemblyComplete: activeIntro ? startMove : undefined,
          onSkillClick: (skill) => {
            setActive(skill);
            onSkillClick?.(skill);
          },
        });

        if (activeIntro) {
          introStarted = true;
          void container.offsetWidth;
          document.documentElement.dataset.intro = "assembling";

          listenersAttached = true;
          window.addEventListener("pointerdown", handlePointerSkip, { passive: true });
          window.addEventListener("keydown", handleKeySkip);
          window.addEventListener("resize", handleResizeSkip, { passive: true });
        }
      })
      .catch(() => {
        if (shouldRunIntro) finishIntroCleanup();
        if (!disposed) setWebglFailed(true);
      });

    return () => {
      disposed = true;
      clearIntroTimers();
      removeSkipListeners();
      if (introStarted && document.documentElement.dataset.intro) {
        finishIntroCleanup();
      } else if (shouldRunIntro) {
        setIntroChromeInert(false);
        container.style.transform = "";
        container.style.transition = "";
        container.style.willChange = "";
      }
      scene?.dispose();
    };
  }, [onSkillClick]);

  const proof = active ? SKILL_PROOF[active] : null;
  const sizeClass =
    variant === "compact"
      ? "mx-auto aspect-square w-full max-w-[min(100%,300px)] sm:max-w-[min(100%,350px)] lg:max-w-[min(100%,370px)]"
      : variant === "stage"
        ? "mx-auto w-full aspect-[1.08/1] sm:aspect-[1.22/1] lg:aspect-[1.3/1] max-w-[min(100%,520px)] sm:max-w-[min(100%,680px)] lg:max-w-[min(100%,86vh,820px)] xl:max-w-[min(100%,94vh,900px)]"
        : "mx-auto aspect-square w-full max-w-[min(100%,440px)] md:max-w-[min(100%,540px)] lg:max-w-[min(100%,72vh,640px)] xl:max-w-[min(100%,76vh,700px)]";

  return (
    <div
      className={`skill-sphere-wrap relative flex w-full min-w-0 flex-col items-center ${className}`}
    >
      {webglFailed ? (
        <div className="flex w-full max-w-[460px] flex-col gap-3 rounded-2xl p-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Technologien, mit denen ich arbeite
          </p>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => {
              const isSelected = active === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => {
                    setActive(skill);
                    onSkillClick?.(skill);
                  }}
                  className={`cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "tag-chip text-foreground/90"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          {variant === "stage" && (
            <h2 className="intro-readout text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-xs">
              Technologien, mit denen ich arbeite
            </h2>
          )}
          <div
            className={
              variant === "stage"
                ? "flex w-full flex-1 items-center justify-center"
                : "flex w-full items-center justify-center"
            }
          >
            <div
              ref={containerRef}
              aria-hidden="true"
              className={`intro-sphere-stage ${sizeClass}`}
            />
          </div>
          {/* Keyboard & screen-reader accessible mirror of the interactive WebGL skills */}
          <div
            role="group"
            aria-label="Technologien auswählen"
            className="sr-only focus-within:not-sr-only focus-within:mt-2 focus-within:flex focus-within:max-w-[560px] focus-within:flex-wrap focus-within:justify-center focus-within:gap-1.5"
          >
            {SKILLS.map((skill) => {
              const isSelected = active === skill;
              return (
                <button
                  key={skill}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setActive(skill);
                    onSkillClick?.(skill);
                  }}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "tag-chip text-foreground/90"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Interactive proof readout */}
      <div
        className={`intro-readout inline-flex min-h-7 max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2 py-1 text-center text-xs text-muted-foreground ${
          variant === "compact" ? "mt-1" : "-mt-2"
        }`}
        aria-live="polite"
      >
        {active && proof ? (
          <span
            key={active}
            className="readout-text inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
          >
            <strong className="font-mono font-medium text-foreground">{active}</strong>
            <span className="text-muted-foreground">· {proof.detail}</span>
            {onNavigateTab ? (
              <button
                type="button"
                onClick={() => onNavigateTab(proof.tab, active)}
                className="cursor-pointer font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary"
              >
                {proof.label} →
              </button>
            ) : (
              <a
                href={proof.href}
                className="font-medium text-primary underline decoration-primary/40 underline-offset-2 transition-colors hover:decoration-primary"
              >
                {proof.label} ↓
              </a>
            )}
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Auswahl zurücksetzen"
              title="Zurücksetzen"
              className="relative ml-0.5 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors before:absolute before:-inset-2 before:content-[''] hover:bg-foreground/10 hover:text-foreground"
            >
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
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </span>
        ) : (
          <span key="idle" className="readout-text">
            Ziehen zum Drehen · Skill anklicken
          </span>
        )}
      </div>
    </div>
  );
}
