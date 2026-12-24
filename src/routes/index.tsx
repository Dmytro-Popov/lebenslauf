import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalArrowIcon, OrbitIcon } from "@/components/Icons";
import { ProfileSidebar } from "@/components/ProfileSidebar";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillSphere } from "@/components/SkillSphere";
import { ThemeToggle } from "@/components/ThemeToggle";
import { HighlightedText, matchesSkillChip } from "@/lib/skill-highlight";
import {
  ABOUT_TEXT,
  CERTIFICATES,
  DETAILS,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  LANGUAGES,
  MORE_PROJECTS,
  PREVIOUS_CAREER,
  SKILLS,
  TABS,
  WORKFLOW_ITEMS,
  type TabId,
} from "@/data/portfolio";

type SearchParams = {
  tab?: Exclude<TabId, "start">;
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): SearchParams => {
    const raw = search.tab;
    if (raw === "ueber" || raw === "projekte" || raw === "werdegang" || raw === "skills") {
      return { tab: raw };
    }
    return {};
  },
  head: () => ({
    meta: [
      {
        title: "Dmytro Popov – Fachinformatiker für Anwendungsentwicklung | Frontend & Full-Stack",
      },
      {
        name: "description",
        content:
          "Dmytro Popov aus Hamburg – Fachinformatiker für Anwendungsentwicklung (IHK) mit Fokus auf Frontend- und Full-Stack-Entwicklung (React, TypeScript, Node.js, GenAI). Portfolio, Projekte, Skills und Kontakt.",
      },
      {
        property: "og:title",
        content: "Dmytro Popov – Frontend- & Full-Stack-Entwickler in Hamburg",
      },
      {
        property: "og:description",
        content:
          "Fachinformatiker für Anwendungsentwicklung (IHK) – JavaScript, TypeScript, React, Node.js, REST-APIs, GenAI & WordPress.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:locale", content: "de_DE" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    start: null,
    ueber: null,
    projekte: null,
    werdegang: null,
    skills: null,
  });

  const activeTab: TabId = tab ?? "start";
  const [highlightedSkill, setHighlightedSkill] = useState<{
    skill: string;
    nonce: number;
  } | null>(null);
  const activeHighlight = highlightedSkill?.skill ?? null;

  useEffect(() => {
    if (activeTab !== "start" && document.documentElement.dataset.intro) {
      delete document.documentElement.dataset.intro;
    }
  }, [activeTab]);

  useEffect(() => {
    if (!highlightedSkill) return;

    const rafId = window.requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>("[data-skill-highlight='true']");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const outOfView = rect.top < 96 || rect.bottom > window.innerHeight - 48;
      if (outOfView) {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "center",
        });
      }
    });

    const timeoutId = window.setTimeout(() => {
      setHighlightedSkill(null);
    }, 2950);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
    };
  }, [highlightedSkill, activeTab]);

  const setTab = useCallback(
    (next: TabId, highlightSkill?: string) => {
      setHighlightedSkill(highlightSkill ? { skill: highlightSkill, nonce: Date.now() } : null);
      void navigate({
        search: next === "start" ? {} : { tab: next },
        resetScroll: false,
      });
    },
    [navigate],
  );

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let targetIndex = -1;

    if (event.key === "ArrowRight") {
      targetIndex = (currentIndex + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      targetIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const targetTab = TABS[targetIndex];
    setTab(targetTab.id);
    tabRefs.current[targetTab.id]?.focus();
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="btn-accent sr-only rounded-full px-4 py-2 text-sm font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >
        Zum Inhalt springen
      </a>

      <div className="mx-auto w-[94%] max-w-[1360px] px-2 py-6 sm:px-4 sm:py-8 lg:py-10 print:w-full print:max-w-full print:px-0 print:py-0">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-9 xl:grid-cols-[390px_minmax(0,1fr)] xl:gap-12 print:block">
          {/* Left sticky profile sidebar */}
          <ProfileSidebar className="intro-sidebar" />

          {/* Right tabbed content column */}
          <main id="main-content" tabIndex={-1} className="min-w-0 focus:outline-none">
            {/* Pill tab navigation (screen only) */}
            <div
              data-intro-chrome="true"
              className="no-print intro-tabbar sticky top-3 z-30 mb-5 lg:static"
            >
              <div className="tab-bar flex items-center justify-between gap-1 rounded-full p-1">
                <div
                  role="tablist"
                  aria-label="Bereiche"
                  className="flex min-w-0 flex-1 items-center gap-1"
                >
                  {(() => {
                    const startTab = TABS[0];
                    const isStartActive = activeTab === startTab.id;
                    return (
                      <button
                        ref={(el) => {
                          tabRefs.current[startTab.id] = el;
                        }}
                        id={`tab-${startTab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={isStartActive}
                        aria-controls={`panel-${startTab.id}`}
                        aria-label={startTab.label}
                        title={startTab.label}
                        tabIndex={isStartActive ? 0 : -1}
                        data-active={isStartActive ? "true" : undefined}
                        onClick={() => setTab(startTab.id)}
                        onKeyDown={(event) => handleTabKeyDown(event, 0)}
                        className="tab-trigger relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full before:absolute before:-inset-0.5 before:content-[''] sm:h-9 sm:w-9"
                      >
                        <OrbitIcon
                          className={`h-[18px] w-[18px] ${isStartActive ? "text-primary" : ""}`}
                        />
                      </button>
                    );
                  })()}

                  <div className="no-scrollbar flex min-w-0 flex-1 items-center justify-around gap-0.5 overflow-x-auto sm:justify-center sm:gap-1 sm:overflow-visible">
                    {TABS.slice(1).map((item, idx) => {
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          ref={(el) => {
                            tabRefs.current[item.id] = el;
                          }}
                          id={`tab-${item.id}`}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls={`panel-${item.id}`}
                          tabIndex={isActive ? 0 : -1}
                          data-active={isActive ? "true" : undefined}
                          onClick={() => setTab(item.id)}
                          onKeyDown={(event) => handleTabKeyDown(event, idx + 1)}
                          className="tab-trigger flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-full px-2 text-xs font-medium whitespace-nowrap sm:min-h-9 sm:px-4 sm:text-sm"
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex shrink-0 items-center pr-1">
                  <ThemeToggle />
                </div>
              </div>
            </div>

            {/* Active interactive panel (screen only) */}
            <div className="print:hidden">
              {activeTab === "start" && (
                <section
                  key="start"
                  id="panel-start"
                  role="tabpanel"
                  aria-labelledby="tab-start"
                  className="tab-panel flex flex-col items-center pt-1 sm:pt-2"
                >
                  <SkillSphere variant="stage" onNavigateTab={setTab} />
                </section>
              )}

              {activeTab === "ueber" && (
                <section
                  key="ueber"
                  id="panel-ueber"
                  role="tabpanel"
                  aria-labelledby="tab-ueber"
                  className="tab-panel space-y-5"
                >
                  {/* Über mich & Eckdaten */}
                  <div className="grid items-start gap-5 xl:grid-cols-[1.45fr_1fr]">
                    <article className="surface-raised rounded-2xl p-6 sm:p-7">
                      <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                        Über mich
                      </h2>
                      <p className="mt-3.5 max-w-[65ch] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                        {ABOUT_TEXT}
                      </p>
                    </article>

                    <aside className="surface-raised rounded-2xl p-6 sm:p-7">
                      <h2 className="text-balance text-lg font-semibold tracking-tight">
                        Eckdaten
                      </h2>
                      <dl className="mt-4 divide-y divide-border">
                        {DETAILS.map((detail) => (
                          <div
                            key={detail.label}
                            className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                          >
                            <dt className="text-xs text-muted-foreground sm:text-sm">
                              {detail.label}
                            </dt>
                            <dd className="text-right text-xs font-medium text-foreground sm:text-sm">
                              {detail.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </aside>
                  </div>

                  {/* Schwerpunkte & Arbeitsweise */}
                  <article className="surface-raised rounded-2xl p-6 sm:p-7">
                    <h2 className="text-balance text-lg font-semibold tracking-tight sm:text-xl">
                      Schwerpunkte &amp; Arbeitsweise
                    </h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {WORKFLOW_ITEMS.map((item) => (
                        <div key={item.title} className="tag-chip rounded-xl p-4">
                          <h3 className="text-sm font-semibold tracking-tight text-foreground">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-pretty text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {item.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                </section>
              )}

              {activeTab === "projekte" && (
                <section
                  key="projekte"
                  id="panel-projekte"
                  role="tabpanel"
                  aria-labelledby="tab-projekte"
                  className="tab-panel space-y-5"
                >
                  <div className="space-y-4">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      Ausgewählte Projekte
                    </h2>
                    {FEATURED_PROJECTS.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        highlightSkill={activeHighlight}
                      />
                    ))}
                  </div>

                  <div className="pt-2">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                      Weitere Projekte
                    </h2>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {MORE_PROJECTS.map((project) => (
                        <article
                          key={project.id}
                          className="surface-raised flex flex-col justify-between rounded-2xl p-5"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <h3 className="text-base font-semibold tracking-tight text-foreground">
                                  {project.title}
                                </h3>
                                <p className="mt-0.5 text-xs font-medium text-primary">
                                  {project.meta}
                                </p>
                              </div>
                              {project.href ? (
                                <a
                                  href={project.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${project.title} auf GitHub ansehen (öffnet in neuem Tab)`}
                                  title="Auf GitHub ansehen"
                                  className="btn-tactile relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-foreground before:absolute before:-inset-0.5 before:content-['']"
                                >
                                  <ExternalArrowIcon className="arrow-diag-nudge h-4 w-4 text-primary" />
                                </a>
                              ) : (
                                project.badge && (
                                  <span className="tag-chip shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-muted-foreground">
                                    {project.badge}
                                  </span>
                                )
                              )}
                            </div>
                            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                              <HighlightedText text={project.description} skill={activeHighlight} />
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => {
                              const isHighlighted = matchesSkillChip(tag, activeHighlight);
                              return (
                                <span
                                  key={tag}
                                  data-skill-highlight={isHighlighted ? "true" : undefined}
                                  className={`tag-chip rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground ${
                                    isHighlighted ? "skill-chip-highlight" : ""
                                  }`}
                                >
                                  {tag}
                                </span>
                              );
                            })}
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {activeTab === "werdegang" && (
                <section
                  key="werdegang"
                  id="panel-werdegang"
                  role="tabpanel"
                  aria-labelledby="tab-werdegang"
                  className="tab-panel space-y-5"
                >
                  {/* Praxiserfahrung */}
                  <div className="space-y-3">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      Praxiserfahrung
                    </h2>
                    <div className="surface-raised divide-y divide-border rounded-2xl">
                      {EXPERIENCE.map((item) => (
                        <article
                          key={item.role + item.period}
                          className="grid gap-3 p-5 sm:p-6 md:grid-cols-[150px_1fr] md:gap-5"
                        >
                          <div className="flex flex-col items-start gap-1">
                            <div className="font-mono text-xs tabular-nums text-foreground">
                              {item.period}
                            </div>
                            <div className="text-xs text-muted-foreground">{item.location}</div>
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                              {item.role}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-primary">
                              {item.company}
                            </p>
                            <ul className="mt-3 max-w-[68ch] space-y-2 text-sm text-muted-foreground">
                              {item.points.map((point) => (
                                <li key={point} className="flex gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="shrink-0 leading-relaxed text-muted-foreground/55 select-none"
                                  >
                                    –
                                  </span>
                                  <span className="leading-relaxed">
                                    <HighlightedText text={point} skill={activeHighlight} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  {/* Aus- & Weiterbildung */}
                  <div className="space-y-3">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      Aus- &amp; Weiterbildung
                    </h2>
                    <div className="surface-raised divide-y divide-border rounded-2xl">
                      {EDUCATION.map((item) => (
                        <article
                          key={item.role + item.period}
                          className="grid gap-3 p-5 sm:p-6 md:grid-cols-[150px_1fr] md:gap-5"
                        >
                          <div className="flex flex-col items-start gap-1">
                            <div className="font-mono text-xs tabular-nums text-foreground">
                              {item.period}
                            </div>
                            <div className="text-xs text-muted-foreground">{item.location}</div>
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                              {item.role}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-primary">
                              {item.company}
                            </p>
                            <ul className="mt-3 max-w-[68ch] space-y-2 text-sm text-muted-foreground">
                              {item.points.map((point) => (
                                <li key={point} className="flex gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="shrink-0 leading-relaxed text-muted-foreground/55 select-none"
                                  >
                                    –
                                  </span>
                                  <span className="leading-relaxed">
                                    <HighlightedText text={point} skill={activeHighlight} />
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  {/* Zertifikate */}
                  <div className="surface-raised rounded-2xl p-5 sm:p-6">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                      Zertifikate
                    </h2>
                    <ul className="mt-4 divide-y divide-border">
                      {CERTIFICATES.map((cert) => (
                        <li
                          key={cert}
                          className="py-2.5 text-sm leading-relaxed text-foreground/90 first:pt-0 last:pb-0"
                        >
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Frühere Berufserfahrung & Studium */}
                  <div className="surface-raised rounded-2xl p-5 sm:p-6">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                      Frühere Berufserfahrung &amp; Studium
                    </h2>
                    <div className="mt-4 divide-y divide-border">
                      {PREVIOUS_CAREER.map((item) => (
                        <div key={item.title + item.period} className="py-3.5 first:pt-0 last:pb-0">
                          <div className="font-mono text-xs tabular-nums text-muted-foreground">
                            {item.period}
                          </div>
                          <h3 className="mt-1 text-base font-medium tracking-tight text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">{item.place}</p>
                          {item.note && (
                            <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                              {item.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {activeTab === "skills" && (
                <section
                  key="skills"
                  id="panel-skills"
                  role="tabpanel"
                  aria-labelledby="tab-skills"
                  className="tab-panel space-y-5"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    {Object.entries(SKILLS).map(([group, items]) => (
                      <div key={group} className="surface-raised rounded-2xl p-5">
                        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          {group}
                        </h2>
                        <ul className="mt-3.5 flex flex-wrap gap-2">
                          {items.map((item) => {
                            const isHighlighted = matchesSkillChip(item, activeHighlight);
                            return (
                              <li
                                key={item}
                                data-skill-highlight={isHighlighted ? "true" : undefined}
                                className={`tag-chip rounded-lg px-3 py-1.5 text-xs font-medium text-foreground/90 sm:text-sm ${
                                  isHighlighted ? "skill-chip-highlight" : ""
                                }`}
                              >
                                {item}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Sprachen */}
                  <div className="surface-raised rounded-2xl p-5 sm:p-6">
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                      Sprachen
                    </h2>
                    <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                      {LANGUAGES.map((lang) => (
                        <li key={lang.name} className="tag-chip rounded-xl px-4 py-3">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-medium text-foreground">{lang.name}</span>
                            <span className="font-mono text-xs font-medium text-primary">
                              {lang.level}
                            </span>
                          </div>
                          {lang.note && (
                            <p className="mt-1 text-xs text-muted-foreground">{lang.note}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}
            </div>

            {/* Complete A4 print layout (print only) */}
            <div className="hidden space-y-4 print:block">
              <section className="print-avoid-break">
                <h2 className="text-base font-semibold tracking-tight">Über mich</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{ABOUT_TEXT}</p>
                <dl className="mt-2.5 grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
                  {DETAILS.map((detail) => (
                    <div key={detail.label} className="flex gap-2">
                      <dt className="text-muted-foreground">{detail.label}:</dt>
                      <dd className="font-medium text-foreground">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h2 className="text-base font-semibold tracking-tight">Praxiserfahrung</h2>
                <div className="mt-2 divide-y divide-border rounded-xl border border-border px-4">
                  {EXPERIENCE.map((item) => (
                    <article
                      key={item.role + item.period}
                      className="print-avoid-break grid grid-cols-[125px_1fr] gap-4 py-2.5"
                    >
                      <div>
                        <div className="font-mono text-xs tabular-nums">{item.period}</div>
                        <div className="text-xs text-muted-foreground">{item.location}</div>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold">{item.role}</h3>
                        <p className="text-xs font-medium text-primary">{item.company}</p>
                        <ul className="mt-1.5 space-y-1 text-xs text-muted-foreground">
                          {item.points.map((point) => (
                            <li key={point}>– {point}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-base font-semibold tracking-tight">Aus- &amp; Weiterbildung</h2>
                <div className="mt-2 divide-y divide-border rounded-xl border border-border px-4">
                  {EDUCATION.map((item) => (
                    <article
                      key={item.role + item.period}
                      className="print-avoid-break grid grid-cols-[125px_1fr] gap-4 py-2.5"
                    >
                      <div>
                        <div className="font-mono text-xs tabular-nums">{item.period}</div>
                        <div className="text-xs text-muted-foreground">{item.location}</div>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold">{item.role}</h3>
                        <p className="text-xs font-medium text-primary">{item.company}</p>
                        <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                          {item.points.map((point) => (
                            <li key={point}>– {point}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-base font-semibold tracking-tight">Projekte</h2>
                <div className="mt-2 space-y-2.5">
                  {FEATURED_PROJECTS.map((project) => (
                    <article
                      key={project.id}
                      className="print-avoid-break rounded-xl border border-border p-3"
                    >
                      <h3 className="text-sm font-semibold">
                        {project.title}{" "}
                        <span className="text-xs font-normal text-muted-foreground">
                          · {project.meta}
                        </span>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                      <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                        {project.underTheHood.points.map((point) => (
                          <li key={point}>– {point}</li>
                        ))}
                      </ul>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {project.tags.join(" · ")}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs">
                        {project.href && <a href={project.href}>Live</a>}
                        <a href={project.repoHref}>GitHub</a>
                      </div>
                    </article>
                  ))}
                  {MORE_PROJECTS.map((project) => (
                    <article
                      key={project.id}
                      className="print-avoid-break rounded-xl border border-border p-3"
                    >
                      <h3 className="text-sm font-semibold">
                        {project.title}{" "}
                        <span className="text-xs font-normal text-muted-foreground">
                          · {project.meta}
                        </span>
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {project.tags.join(" · ")}
                      </p>
                      {project.href && (
                        <div className="mt-1 text-xs">
                          <a href={project.href}>GitHub</a>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>

              <section className="print-avoid-break">
                <h2 className="text-base font-semibold tracking-tight">Skills &amp; Sprachen</h2>
                <div className="mt-1.5 grid grid-cols-2 gap-2.5 text-xs">
                  {Object.entries(SKILLS).map(([group, items]) => (
                    <div key={group}>
                      <h3 className="font-semibold text-foreground">{group}</h3>
                      <p className="mt-0.5 text-muted-foreground">{items.join(", ")}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 text-xs">
                  <span className="font-semibold text-foreground">Sprachen: </span>
                  <span className="text-muted-foreground">
                    {LANGUAGES.map((l) =>
                      l.note ? `${l.name} (${l.level}, ${l.note})` : `${l.name} (${l.level})`,
                    ).join(" · ")}
                  </span>
                </div>
              </section>

              <section className="print-avoid-break">
                <h2 className="text-base font-semibold tracking-tight">Zertifikate</h2>
                <ul className="mt-1.5 space-y-0.5 text-xs text-muted-foreground">
                  {CERTIFICATES.map((cert) => (
                    <li key={cert}>– {cert}</li>
                  ))}
                </ul>
              </section>

              <section className="print-avoid-break">
                <h2 className="text-base font-semibold tracking-tight">
                  Frühere Berufserfahrung &amp; Studium
                </h2>
                <div className="mt-1.5 space-y-1.5 text-xs">
                  {PREVIOUS_CAREER.map((item) => (
                    <div key={item.title + item.period}>
                      <span className="font-mono text-muted-foreground">{item.period}</span> —{" "}
                      <span className="font-semibold">{item.title}</span>,{" "}
                      <span className="text-muted-foreground">{item.place}</span>
                      {item.note && <p className="text-muted-foreground">{item.note}</p>}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
