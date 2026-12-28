import { type CSSProperties, useCallback, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CareerList } from "@/components/CareerList";
import { ExternalArrowIcon } from "@/components/Icons";
import { PrintResume } from "@/components/PrintResume";
import { ProfileSidebar } from "@/components/ProfileSidebar";
import { ProjectCard } from "@/components/ProjectCard";
import { SkillSphere } from "@/components/SkillSphere";
import { TabNavigation } from "@/components/TabNavigation";
import { HighlightedText, matchesSkillChip } from "@/lib/skill-highlight";
import { refreshSmoothScroll, scrollToElement, scrollToTop } from "@/lib/smooth-scroll";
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
        title: "Dmytro Popov – Junior Full-Stack- & Webentwickler | Fachinformatiker AE (IHK)",
      },
      {
        name: "description",
        content:
          "Dmytro Popov aus Hamburg – Fachinformatiker für Anwendungsentwicklung (IHK) mit Fokus auf Full-Stack- und Webentwicklung (React, TypeScript, Node.js, Express, LLM-APIs, MCP). Portfolio, Projekte, Skills und Kontakt.",
      },
      {
        property: "og:title",
        content: "Dmytro Popov – Junior Full-Stack- & Webentwickler in Hamburg",
      },
      {
        property: "og:description",
        content:
          "Fachinformatiker für Anwendungsentwicklung (IHK) – React, TypeScript, Node.js, Express, LLM-APIs, MCP & WordPress.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:locale", content: "de_DE" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function staggerStyle(index: number): CSSProperties {
  return { "--stagger": index } as CSSProperties;
}

function AboutContent() {
  return (
    <>
      <div className="grid items-start gap-5 xl:grid-cols-[1.45fr_1fr]">
        <article
          className="surface-raised reveal-card rounded-2xl p-6 sm:p-7"
          style={staggerStyle(0)}
        >
          <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
            Über mich
          </h2>
          <p className="mt-3.5 max-w-[65ch] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
            {ABOUT_TEXT}
          </p>
        </article>

        <aside
          className="surface-raised reveal-card rounded-2xl p-6 sm:p-7"
          style={staggerStyle(1)}
        >
          <h2 className="text-balance text-lg font-semibold tracking-tight">Eckdaten</h2>
          <dl className="mt-4 divide-y divide-border">
            {DETAILS.map((detail) => (
              <div
                key={detail.label}
                className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
              >
                <dt className="text-xs text-muted-foreground sm:text-sm">{detail.label}</dt>
                <dd className="text-right text-xs font-medium text-foreground sm:text-sm">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="surface-raised reveal-card rounded-2xl p-5 sm:p-6" style={staggerStyle(2)}>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Zertifikate</h2>
        <ul className="mt-4 divide-y divide-border">
          {CERTIFICATES.map((cert) => (
            <li
              key={cert.title}
              className="flex items-baseline justify-between gap-4 py-2.5 text-sm leading-relaxed text-foreground/90 first:pt-0 last:pb-0"
            >
              <span>{cert.title}</span>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                {cert.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Index() {
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();

  const activeTab: TabId = tab ?? "start";
  const [isDesktop, setIsDesktop] = useState(false);
  const [highlightedSkill, setHighlightedSkill] = useState<{
    skill: string;
    nonce: number;
  } | null>(null);
  const activeHighlight = highlightedSkill?.skill ?? null;

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const isDesktopViewport = window.matchMedia("(min-width: 1024px)").matches;
    if ((activeTab !== "start" || !isDesktopViewport) && document.documentElement.dataset.intro) {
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
        scrollToElement(target, { block: "center", duration: 0.65 });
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
      window.requestAnimationFrame(() => {
        refreshSmoothScroll();
        if (
          !highlightSkill &&
          window.matchMedia("(min-width: 1024px)").matches &&
          window.scrollY > 24
        ) {
          scrollToTop();
        }
      });
    },
    [navigate],
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <a
        href="#main-content"
        className="btn-accent sr-only rounded-full px-4 py-2 text-sm font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >
        Zum Inhalt springen
      </a>

      <div className="mx-auto w-[94%] max-w-[1360px] px-2 pt-6 pb-[calc(6.25rem+env(safe-area-inset-bottom))] sm:px-4 sm:pt-8 sm:pb-[calc(6.5rem+env(safe-area-inset-bottom))] lg:py-10 print:w-full print:max-w-full print:px-0 print:py-0">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-9 xl:grid-cols-[390px_minmax(0,1fr)] xl:gap-12 print:block">
          <ProfileSidebar className="intro-sidebar" />

          <main id="main-content" tabIndex={-1} className="min-w-0 scroll-mt-4 focus:outline-none">
            <TabNavigation activeTab={activeTab} onSelectTab={setTab} />

            <div className="print:hidden">
              {activeTab === "start" && (
                <>
                  <section
                    key="start"
                    id="panel-start"
                    role="tabpanel"
                    aria-labelledby="tab-start"
                    className="tab-panel hidden flex-col items-center pt-1 sm:pt-2 lg:flex"
                  >
                    {isDesktop && <SkillSphere variant="stage" onNavigateTab={setTab} />}
                  </section>
                  <section
                    key="ueber-mobile"
                    id="panel-ueber"
                    role="tabpanel"
                    aria-labelledby="mobile-tab-ueber"
                    className="tab-panel space-y-5 lg:hidden"
                  >
                    <AboutContent />
                  </section>
                </>
              )}

              {activeTab === "ueber" && (
                <section
                  key="ueber"
                  id="panel-ueber"
                  role="tabpanel"
                  aria-labelledby="tab-ueber"
                  className="tab-panel space-y-5"
                >
                  <AboutContent />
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
                    <h2
                      className="reveal-card text-lg font-semibold tracking-tight text-foreground sm:text-xl"
                      style={staggerStyle(0)}
                    >
                      Ausgewählte Projekte
                    </h2>
                    {FEATURED_PROJECTS.map((project, index) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        highlightSkill={activeHighlight}
                        className="reveal-card"
                        style={staggerStyle(index + 1)}
                      />
                    ))}
                  </div>

                  <div className="pt-2">
                    <h2
                      className="reveal-card text-lg font-semibold tracking-tight text-foreground"
                      style={staggerStyle(FEATURED_PROJECTS.length + 1)}
                    >
                      Weitere Projekte
                    </h2>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {MORE_PROJECTS.map((project, index) => (
                        <article
                          key={project.id}
                          className="surface-raised reveal-card flex flex-col justify-between rounded-2xl p-5"
                          style={staggerStyle(FEATURED_PROJECTS.length + 2 + index)}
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
                  <CareerList
                    title="Praxiserfahrung"
                    entries={EXPERIENCE}
                    highlightSkill={activeHighlight}
                    className="reveal-card"
                    style={staggerStyle(0)}
                  />

                  <CareerList
                    title="Ausbildung & Weiterbildung"
                    entries={EDUCATION}
                    highlightSkill={activeHighlight}
                    className="reveal-card"
                    style={staggerStyle(1)}
                  />

                  <div
                    className="surface-raised reveal-card rounded-2xl p-5 sm:p-6"
                    style={staggerStyle(2)}
                  >
                    <h2 className="text-lg font-semibold tracking-tight text-foreground">
                      Weiterer Werdegang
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
                    {Object.entries(SKILLS).map(([group, items], index) => (
                      <div
                        key={group}
                        className="surface-raised reveal-card rounded-2xl p-5"
                        style={staggerStyle(index)}
                      >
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

                  <article
                    className="surface-raised reveal-card rounded-2xl p-6 sm:p-7"
                    style={staggerStyle(Object.keys(SKILLS).length)}
                  >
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

                  <div
                    className="surface-raised reveal-card rounded-2xl p-5 sm:p-6"
                    style={staggerStyle(Object.keys(SKILLS).length + 1)}
                  >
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

            <PrintResume />
          </main>
        </div>
      </div>
    </div>
  );
}
