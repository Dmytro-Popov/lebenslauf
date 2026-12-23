import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SkillSphere } from "@/components/SkillSphere";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { href: "#ueber", label: "Über mich" },
  { href: "#projekte", label: "Projekte" },
  { href: "#werdegang", label: "Werdegang" },
  { href: "#skills", label: "Skills" },
  { href: "#zertifikate", label: "Zertifikate" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export const Route = createFileRoute("/")({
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
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(
      (el): el is Element => el !== null,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "DKompass",
      meta: "Teamprojekt · WBS Coding School",
      description:
        "Web-App mit KI-Chat-Assistenten, die die Orientierung in der deutschen Bürokratie durch interaktive Dienstekarten, fertige Lebensszenarien und persönliches Fortschritts-Tracking vereinfacht.",
      tags: ["React", "TypeScript", "Tailwind CSS", "KI-Chat-Assistent"],
      href: "https://dkompass.netlify.app/",
    },
    {
      title: "Poké Arena Battle",
      meta: "Webprojekt",
      description:
        "Interaktive Web-App rund um Pokémon-Kämpfe mit dynamischer Benutzeroberfläche, Kampfablauf-Logik und externer API-Anbindung.",
      tags: ["Web-App", "Frontend", "REST-API", "Interactive UI"],
      href: "https://poke-arena-battle.netlify.app/",
    },
  ];

  const details = [
    { label: "Standort", value: "Hamburg" },
    { label: "Abschluss", value: "Fachinformatiker AE (IHK)" },
    { label: "Führerschein", value: "Klasse B" },
  ];

  const career = [
    {
      role: "KI-Softwareentwicklung",
      company: "WBS CODING SCHOOL",
      location: "Online",
      period: "08/2026 – 12/2026",
      points: [
        "Full-Stack-Webentwicklung mit JavaScript, TypeScript, HTML, CSS, React, Node.js und Express für moderne, responsive und komponentenbasierte Webanwendungen.",
        "Frontend-Entwicklung mit React und TypeScript: skalierbare Benutzeroberflächen, State Management, Side Effects und Integration von Echtzeit-Daten.",
        "Backend- und API-Entwicklung mit Node.js, Express und MongoDB: RESTful APIs, serverseitige Services, Datenvalidierung und Authentifizierung.",
        "Generative KI-Integration und Agentic AI: Anbindung von LLM-APIs (OpenAI, Anthropic, Google Gemini), Prompt Engineering, strukturierte Datenverarbeitung und automatisierte Workflows.",
        "Robuste, wartbare Softwareentwicklung mit TypeScript, Code-Refactoring sowie moderne Git/GitHub-Workflows und Teamarbeit (inkl. Projekt DKompass).",
      ],
    },
    {
      role: "Pflichtpraktikum Webentwicklung (im Rahmen der Umschulung)",
      company: "ADence GmbH",
      location: "Hamburg",
      period: "04/2025 – 01/2026",
      points: [
        "Entwicklung und Gestaltung responsiver Webseiten mit WordPress (Themes, Elementor, Gutenberg).",
        "Anpassung und Erweiterung von Themes und Plugins mit PHP-Snippets und JavaScript.",
        "Einsatz von KI-Tools zur Optimierung von Workflows, Recherche und Fehleranalyse.",
      ],
    },
    {
      role: "Umschulung zum Fachinformatiker für Anwendungsentwicklung (IHK)",
      company: "BBQ – Baumann Bildung und Qualifizierung GmbH",
      location: "Hamburg",
      period: "01/2024 – 01/2026",
      points: [
        "Fachunterricht für Anwendungsentwicklung: Grundlagen der Softwareentwicklung, Programmierkonzepte und objektorientierte Strukturen.",
        "Datenbankarchitektur und -verwaltung: Modellierung, Abfrage relationaler Datenbanken und effiziente Datenbankschema-Gestaltung.",
        "Klassisches und agiles Projektmanagement (Scrum), Linux-Systemtechnik & Shell (CLI) sowie IT-Fachenglisch.",
      ],
    },
    {
      role: "Deutschsprachkurs für den Beruf B1 und B2",
      company: "DAA Deutsche Angestellten-Akademie GmbH",
      location: "Hamburg",
      period: "06/2022 – 10/2023",
      points: ["Berufsbezogene Deutschqualifizierung auf den Niveaustufen B1 und B2."],
    },
  ];

  const skills = {
    "Programmiersprachen & Web": ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
    "Frameworks & Bibliotheken": ["React", "Node.js", "Express", "REST-APIs"],
    "KI & Innovation": [
      "GenAI- / LLM-Integration",
      "Model Context Protocol (MCP)",
      "Agentic AI & Prompt Engineering",
      "KI-gestützte Entwicklung",
    ],
    Datenbanken: ["MySQL", "MongoDB"],
    "CMS & Web-Entwicklung": [
      "WordPress (Custom Themes & Plugins)",
      "Elementor & Gutenberg",
      "PHP-Snippets",
    ],
    Entwicklertools: [
      "Git & GitHub",
      "GitHub Actions",
      "Vite & npm",
      "VS Code & Browser DevTools",
      "Linux (Shell)",
      "Jira & Composer",
    ],
  };

  const certificates = [
    "KI-Softwareentwicklung – WBS Coding School (12/2026)",
    "Fachinformatiker für Anwendungsentwicklung (IHK) – Abschluss (01/2026)",
    "Linux Essentials – Linux Professional Institute (LPI) (11/2025)",
    "EXIN Agile Scrum Master (10/2024)",
    "EXIN Agile Scrum Foundation (10/2024)",
  ];

  const previousCareer = [
    {
      title: "Arbeitsschutz Ingenieur",
      place: "KP Budova, Odessa (Ukraine)",
      period: "02/2018 – 02/2022",
      note: "Erstellung technischer Dokumentationen sowie Planung und Durchführung von Schulungen zur verständlichen Vermittlung komplexer Inhalte.",
    },
    {
      title: "Fortbildung Arbeitsschutzmaßnahmen",
      place: "„Navchalno-Kursovyy Kombinat Odesbud“, Odessa",
      period: "05/2016 – 09/2016",
    },
    {
      title: "Technischer Mitarbeiter im Wasserwerk",
      place: "KP Budova, Odessa (Ukraine)",
      period: "10/2014 – 07/2016",
    },
    {
      title: "Bachelor of Science (B.Sc.) – Agrobiologie und Weinbau",
      place: "Staatliche Agraruniversität Odessa, Fakultät für Agrobiologie",
      period: "09/2009 – 06/2014",
    },
  ];

  const languages = [
    { name: "Ukrainisch", level: "Muttersprache", steps: 6 },
    { name: "Russisch", level: "C2", steps: 6 },
    { name: "Deutsch", level: "B2", steps: 4 },
    { name: "Englisch", level: "B1", steps: 3 },
    { name: "Bulgarisch", level: "B1", steps: 3 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Floating pill nav */}
      <header className="pointer-events-none sticky top-0 z-40 pt-5">
        <div className="mx-auto w-[92%] max-w-[1600px] px-2 sm:px-6">
          <nav className="nav-dock pointer-events-auto flex items-center justify-between gap-4 rounded-full py-2.5 pr-2.5 pl-4 sm:py-3 sm:pr-3 sm:pl-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <a
              href="#top"
              aria-label="Dmytro Popov – Startseite"
              title="Dmytro Popov"
              className="brand-monogram inline-flex h-10 w-10 shrink-0 items-center justify-center justify-self-start rounded-full font-mono text-sm font-semibold tracking-tight text-foreground"
            >
              D<span className="text-primary">P</span>
            </a>

            <div
              aria-label="Hauptnavigation"
              className="hidden items-center gap-2 justify-self-center lg:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    data-active={isActive ? "true" : undefined}
                    aria-current={isActive ? "true" : undefined}
                    className="nav-dock-link px-4 py-2 text-sm font-medium text-muted-foreground"
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-3.5 justify-self-end">
              <ThemeToggle />
              <span aria-hidden="true" className="h-5 w-px bg-border" />
              <a
                href="mailto:dmytro.ppv.23@gmail.com"
                className="nav-cta inline-flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5 text-sm font-medium whitespace-nowrap"
              >
                <span>E-Mail</span>
                <span className="nav-cta-orb inline-flex h-8 w-8 items-center justify-center rounded-full">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="nav-cta-arrow h-4 w-4"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </span>
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* Mobile/Tablet Quick Nav */}
        <nav
          aria-label="Schnellnavigation"
          className="mx-auto w-[92%] max-w-[1600px] px-2 pt-3 sm:px-6 lg:hidden"
        >
          <div className="nav-dock-sub no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full px-2 py-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  data-active={isActive ? "true" : undefined}
                  aria-current={isActive ? "true" : undefined}
                  className="nav-dock-link shrink-0 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-muted-foreground sm:text-sm"
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>

        {/* Hero */}
        <section
          id="top"
          className="scroll-mt-20 mx-auto w-[92%] max-w-[1600px] px-2 pt-10 pb-20 sm:px-6 md:pt-20 md:pb-24"
        >
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <h1 className="text-balance text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl md:text-6xl">
                Dmytro Popov —<br />
                <span className="text-muted-foreground">
                  Frontend- &amp; Full-Stack-Entwicklung.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Fachinformatiker für Anwendungsentwicklung (IHK) mit Fokus auf JavaScript,
                TypeScript, React, Node.js und KI-gestützte Webanwendungen. Strukturiert,
                anpassungsfähig und lösungsorientiert — bereit für spannende Projekte in Ihrem Team.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#kontakt"
                  className="btn-accent inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
                >
                  Kontakt aufnehmen
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full min-w-0">
              <SkillSphere />
            </div>
          </div>
        </section>

        {/* Über mich & Eckdaten */}
        <section
          id="ueber"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 py-12 sm:px-6 md:py-16"
        >
          <div className="grid items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
            <article className="surface-raised rounded-2xl p-7 sm:p-9">
              <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                Über mich
              </h2>
              <p className="mt-5 max-w-[65ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Junior Webentwickler mit IHK-Abschluss als Fachinformatiker für
                Anwendungsentwicklung und praktischer Erfahrung in der Webentwicklung. Ich bringe
                fundierte Kenntnisse in JavaScript, TypeScript, React, Node.js, Express und
                REST-APIs sowie in der Integration generativer KI-Modelle mit. Durch meine
                Scrum-Zertifizierungen bin ich mit agilen Arbeitsweisen vertraut, arbeite proaktiv
                und verantwortungsbewusst und setze neue Herausforderungen in einem dynamischen,
                innovationsgetriebenen Umfeld zielorientiert und zügig um.
              </p>
            </article>

            <aside className="surface-raised rounded-2xl p-7 sm:p-9">
              <h2 className="text-balance text-xl font-semibold tracking-tight">Eckdaten</h2>
              <dl className="mt-5 divide-y divide-border">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm text-muted-foreground">{detail.label}</dt>
                    <dd className="text-right text-sm font-medium text-foreground">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* Projekte */}
        <section
          id="projekte"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 py-12 sm:px-6 md:py-16"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Projekte
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="surface-raised flex flex-col justify-between rounded-2xl p-7 sm:p-8"
              >
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{project.meta}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-3 max-w-[60ch] text-pretty leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tag-chip rounded-full px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-tactile inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                  >
                    <span>Live ansehen</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="arrow-nudge h-4 w-4 text-primary"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* IT-Werdegang & Praxis */}
        <section
          id="werdegang"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 py-12 sm:px-6 md:py-16"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            IT-Werdegang &amp; Praxis
          </h2>
          <div className="surface-raised mt-8 divide-y divide-border rounded-2xl">
            {career.map((item) => (
              <article
                key={item.role + item.period}
                className="grid gap-5 p-6 sm:p-8 md:grid-cols-[220px_1fr]"
              >
                <div className="flex flex-col items-start gap-1.5">
                  <div className="font-mono text-xs tabular-nums text-foreground">
                    {item.period}
                  </div>
                  <div className="text-xs text-muted-foreground">{item.location}</div>
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{item.company}</p>
                  <ul className="mt-4 max-w-[68ch] space-y-2.5 text-muted-foreground">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/85"
                        />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 py-12 sm:px-6 md:py-16"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">Skills</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="surface-raised rounded-2xl p-6">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  {group}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="tag-chip rounded-lg px-3 py-1.5 text-sm text-foreground/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Zertifikate, Sprachen & Weiterer Werdegang */}
        <section
          id="zertifikate"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 py-12 sm:px-6 md:py-16"
        >
          <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div className="space-y-6">
              <div className="surface-raised rounded-2xl p-7 sm:p-8">
                <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
                  Zertifikate
                </h2>
                <ul className="mt-5 divide-y divide-border">
                  {certificates.map((cert) => (
                    <li
                      key={cert}
                      className="py-3 text-sm leading-relaxed text-foreground/90 first:pt-0 last:pb-0 sm:text-base"
                    >
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-raised rounded-2xl p-7 sm:p-8">
                <h2 className="text-balance text-2xl font-semibold tracking-tight">
                  Weiterer Werdegang
                </h2>
                <div className="mt-5 divide-y divide-border">
                  {previousCareer.map((item) => (
                    <div key={item.title + item.period} className="py-4 first:pt-0 last:pb-0">
                      <div className="font-mono text-xs tabular-nums text-muted-foreground">
                        {item.period}
                      </div>
                      <h3 className="mt-1 text-lg font-medium tracking-tight">{item.title}</h3>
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
            </div>

            <div className="surface-raised rounded-2xl p-7 sm:p-8">
              <h2 className="text-balance text-2xl font-semibold tracking-tight">Sprachen</h2>
              <ul className="mt-6 space-y-5">
                {languages.map((lang) => (
                  <li key={lang.name} className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-medium">{lang.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{lang.level}</span>
                    </div>
                    <div className="flex gap-1.5" aria-hidden="true">
                      {[1, 2, 3, 4, 5, 6].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 flex-1 rounded-full ${
                            step <= lang.steps ? "bg-primary" : "bg-border"
                          }`}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Kontakt */}
        <section
          id="kontakt"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 pt-12 pb-20 sm:px-6 md:pt-16"
        >
          <div className="surface-raised rounded-2xl px-6 py-14 text-center md:px-12 md:py-20">
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Lassen Sie uns sprechen.
            </h2>
            <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Ich freue mich über Anfragen zu Festanstellungen oder spannenden Projekten rund um
              Frontend-, Full-Stack- und KI-gestützte Webentwicklung.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="mailto:dmytro.ppv.23@gmail.com"
                className="btn-accent rounded-full px-7 py-3 text-sm font-semibold"
              >
                dmytro.ppv.23@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/dmytro-popov-dev"
                target="_blank"
                rel="noreferrer"
                className="btn-tactile rounded-full px-6 py-3 text-sm font-medium"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Dmytro-Popov"
                target="_blank"
                rel="noreferrer"
                className="btn-tactile rounded-full px-6 py-3 text-sm font-medium"
              >
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex w-[92%] max-w-[1600px] items-center justify-between gap-4 px-2 text-sm text-muted-foreground sm:px-6">
          <span>© {new Date().getFullYear()} Dmytro Popov. Alle Rechte vorbehalten.</span>
          <a
            href="#top"
            aria-label="Nach oben"
            title="Nach oben"
            className="btn-tactile inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-foreground"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
