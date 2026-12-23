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

  const quickFacts = [
    { label: "Standort", value: "Hamburg", note: "Deutschland" },
    { label: "Abschluss", value: "IHK", note: "Fachinformatiker · 01/2026" },
    { label: "Fokus", value: "Full-Stack", note: "React · TS · GenAI" },
    { label: "Agilität", value: "Scrum", note: "EXIN Master · 10/2024" },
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
    { name: "Ukrainisch", level: "Muttersprache", percent: 100 },
    { name: "Russisch", level: "C2", percent: 95 },
    { name: "Deutsch", level: "B2", percent: 75 },
    { name: "Englisch", level: "B1", percent: 58 },
    { name: "Bulgarisch", level: "B1", percent: 55 },
  ];

  const details = [
    { label: "Standort", value: "Hamburg" },
    { label: "Führerschein", value: "Klasse B" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex w-[92%] max-w-[1600px] items-center justify-between gap-4 px-2 py-3.5 sm:px-6">
          <a
            href="#top"
            className="brand-link inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight sm:text-base"
          >
            <span aria-hidden="true" className="glow-dot h-2.5 w-2.5 rounded-full" />
            <span>
              Dmytro <span className="text-muted-foreground">Popov</span>
            </span>
          </a>

          <div
            aria-label="Hauptnavigation"
            className="surface-inset hidden items-center gap-1 rounded-full p-1.5 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  data-active={isActive ? "true" : undefined}
                  aria-current={isActive ? "true" : undefined}
                  className="nav-pill-link rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground"
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="mailto:dmytro.ppv.23@gmail.com"
              className="btn-accent rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap sm:px-5 sm:text-sm"
            >
              E-Mail schreiben
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Mobile/Tablet Quick Nav */}
        <nav
          aria-label="Schnellnavigation"
          className="mx-auto w-[92%] max-w-[1600px] px-2 pt-5 sm:px-6 lg:hidden"
        >
          <div className="surface-inset no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full p-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  data-active={isActive ? "true" : undefined}
                  aria-current={isActive ? "true" : undefined}
                  className="nav-pill-link shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-muted-foreground sm:text-sm"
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

        {/* Über mich & Quick Facts */}
        <section
          id="ueber"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 py-12 sm:px-6 md:py-16"
        >
          <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
            <article className="surface-raised rounded-3xl p-7 sm:p-9 md:p-10">
              <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                Über mich
              </h2>
              <p className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Junior Webentwickler mit IHK-Abschluss als Fachinformatiker für
                Anwendungsentwicklung und praktischer Erfahrung in der Webentwicklung. Ich bringe
                fundierte Kenntnisse in JavaScript, TypeScript, React, Node.js, Express und
                REST-APIs sowie in der Integration generativer KI-Modelle mit. Durch meine
                Scrum-Zertifizierungen bin ich mit agilen Arbeitsweisen vertraut, arbeite proaktiv
                und verantwortungsbewusst und setze neue Herausforderungen in einem dynamischen,
                innovationsgetriebenen Umfeld zielorientiert und zügig um.
              </p>
            </article>

            <div className="grid grid-cols-2 gap-4">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="surface-raised-sm flex flex-col justify-between rounded-2xl p-5"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {fact.label}
                  </span>
                  <div className="mt-4">
                    <div className="text-2xl font-semibold tracking-tight sm:text-3xl">
                      {fact.value}
                    </div>
                    <p className="surface-inset mt-2 inline-flex rounded-full px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                      {fact.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
                className="surface-raised flex flex-col justify-between rounded-3xl p-7 md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="surface-inset inline-flex rounded-full px-3 py-1 text-xs font-medium text-muted-foreground">
                      {project.meta}
                    </p>
                    <span aria-hidden="true" className="glow-dot h-2 w-2 shrink-0 rounded-full" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="surface-inset rounded-full px-3 py-1 text-xs font-medium text-muted-foreground"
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
                    <span aria-hidden="true" className="arrow-nudge text-primary">
                      →
                    </span>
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
          <div className="mt-8 space-y-5">
            {career.map((item, index) => (
              <article
                key={item.role + item.period}
                className="surface-raised grid gap-6 rounded-3xl p-6 md:grid-cols-[230px_1fr] md:p-8"
              >
                <div className="flex flex-col items-start gap-2.5 text-sm text-muted-foreground">
                  <div className="surface-inset inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs tabular-nums text-foreground">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        index === 0 ? "glow-dot" : "bg-muted-foreground/45"
                      }`}
                    />
                    <span>{item.period}</span>
                  </div>
                  <div className="pl-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {item.location}
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold tracking-tight">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{item.company}</p>
                  <ul className="mt-4 space-y-2.5 text-muted-foreground">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            index === 0 ? "bg-primary/85" : "bg-muted-foreground/60"
                          }`}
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
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="surface-raised rounded-3xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {group}
                  </h3>
                  <span className="surface-inset inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 font-mono text-[11px] tabular-nums text-foreground">
                    {String(items.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="surface-inset rounded-xl px-3 py-1.5 text-sm text-foreground/90"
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
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div className="space-y-6">
              <div className="surface-raised rounded-3xl p-7 md:p-8">
                <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
                  Zertifikate
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {certificates.map((cert) => (
                    <li key={cert} className="flex items-start gap-3 text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="glow-dot mt-2 h-2 w-2 shrink-0 rounded-full"
                      />
                      <span className="leading-relaxed text-foreground/90">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-raised rounded-3xl p-7 md:p-8">
                <h2 className="text-2xl font-semibold tracking-tight">Weiterer Werdegang</h2>
                <div className="mt-6 space-y-6">
                  {previousCareer.map((item) => (
                    <div key={item.title + item.period} className="border-l border-border pl-5">
                      <div className="font-mono text-xs tabular-nums text-muted-foreground">
                        {item.period}
                      </div>
                      <h3 className="mt-1.5 text-lg font-medium tracking-tight">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.place}</p>
                      {item.note && (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {item.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="surface-raised rounded-3xl p-7 md:p-8">
                <h2 className="text-2xl font-semibold tracking-tight">Sprachen</h2>
                <ul className="mt-6 space-y-5">
                  {languages.map((lang) => (
                    <li key={lang.name} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-medium">{lang.name}</span>
                        <span className="surface-inset rounded-full px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {lang.level}
                        </span>
                      </div>
                      <div className="surface-inset h-2.5 w-full overflow-hidden rounded-full p-0.5">
                        <div
                          className="tactile-fill h-full rounded-full"
                          style={{ width: `${lang.percent}%` }}
                          aria-hidden="true"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-raised rounded-3xl p-7 md:p-8">
                <h2 className="text-2xl font-semibold tracking-tight">Weitere Angaben</h2>
                <ul className="mt-6 space-y-3">
                  {details.map((detail) => (
                    <li
                      key={detail.label}
                      className="surface-inset flex items-center justify-between gap-4 rounded-2xl px-4 py-3"
                    >
                      <span className="text-sm font-medium text-muted-foreground">
                        {detail.label}
                      </span>
                      <span className="font-mono text-sm text-foreground">{detail.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Kontakt */}
        <section
          id="kontakt"
          className="scroll-mt-24 mx-auto w-[92%] max-w-[1600px] px-2 pt-12 pb-20 sm:px-6 md:pt-16"
        >
          <div className="surface-raised relative overflow-hidden rounded-[2rem] px-6 py-16 text-center md:px-12 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
              style={{ background: "var(--primary)" }}
            />
            <div className="relative z-10">
              <div className="surface-inset inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                <span aria-hidden="true" className="glow-dot h-2 w-2 rounded-full" />
                <span>Offen für Gespräche · Hamburg</span>
              </div>

              <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
                Lassen Sie uns sprechen.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Ich freue mich über Anfragen zu Festanstellungen oder spannenden Projekten rund um
                Frontend-, Full-Stack- und KI-gestützte Webentwicklung.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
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
              <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Hamburg
              </p>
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
