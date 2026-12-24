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
    detail: "Poké Arena Battle · WBS & ADence GmbH",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  TypeScript: {
    detail: "DKompass · WBS Coding School",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  React: {
    detail: "DKompass & Poké Arena · WBS Coding School",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  "Node.js": {
    detail: "Backend & REST-APIs · WBS Coding School",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
  Express: {
    detail: "RESTful APIs · WBS Coding School",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
  "REST API": {
    detail: "Poké Arena Battle & Backend-Services",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  MongoDB: {
    detail: "NoSQL-Datenbanken · WBS Coding School",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
  MySQL: {
    detail: "Datenbankarchitektur · BBQ (IHK)",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
  "GenAI / MCP": {
    detail: "DKompass KI-Chat · LLM-Integration",
    href: "#projekte",
    tab: "projekte",
    label: "Projekte",
  },
  WordPress: {
    detail: "Pflichtpraktikum · ADence GmbH",
    href: "#werdegang",
    tab: "werdegang",
    label: "Werdegang",
  },
};

const SKILLS = Object.keys(SKILL_PROOF);

interface SkillSphereProps {
  onSkillClick?: (skill: string) => void;
  onNavigateTab?: (tab: TabId) => void;
  variant?: "stage" | "compact" | "hero";
  className?: string;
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
    let scene: { dispose: () => void } | null = null;

    const waitForFonts =
      "fonts" in document
        ? Promise.race([
            document.fonts.ready,
            new Promise<void>((resolve) => {
              window.setTimeout(resolve, 600);
            }),
          ])
        : Promise.resolve();

    void waitForFonts
      .then(() => import("@/three/SphereScene"))
      .then(({ SphereScene }) => {
        if (disposed) return;
        scene = new SphereScene({
          container,
          skills: SKILLS,
          onSkillClick: (skill) => {
            setActive(skill);
            onSkillClick?.(skill);
          },
        });
      })
      .catch(() => {
        if (!disposed) setWebglFailed(true);
      });

    return () => {
      disposed = true;
      scene?.dispose();
    };
  }, [onSkillClick]);

  const proof = active ? SKILL_PROOF[active] : null;
  const sizeClass =
    variant === "compact"
      ? "mx-auto aspect-square w-full max-w-[min(100%,300px)] sm:max-w-[min(100%,350px)] lg:max-w-[min(100%,370px)]"
      : variant === "stage"
        ? "mx-auto aspect-square w-full max-w-[min(100%,440px)] sm:max-w-[min(100%,540px)] lg:max-w-[min(100%,68vh,620px)] xl:max-w-[min(100%,74vh,680px)]"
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
        <div
          className={
            variant === "stage"
              ? "flex w-full flex-1 items-center justify-center"
              : "flex w-full items-center justify-center"
          }
        >
          <div ref={containerRef} aria-hidden="true" className={sizeClass} />
        </div>
      )}

      {/* Interactive proof readout */}
      <div
        className={`inline-flex min-h-7 max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2 py-1 text-center text-xs text-muted-foreground/85 ${
          variant === "compact" ? "mt-1" : "-mt-2"
        }`}
        aria-live="polite"
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            active ? "bg-primary" : "bg-muted-foreground/45"
          }`}
        />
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
                onClick={() => onNavigateTab(proof.tab)}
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
              className="ml-0.5 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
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
