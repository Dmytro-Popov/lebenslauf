import { createFileRoute } from "@tanstack/react-router";
import { SkillSphere } from "@/components/SkillSphere";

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
    { name: "Ukrainisch", level: "Muttersprache" },
    { name: "Russisch", level: "C2" },
    { name: "Deutsch", level: "B2" },
    { name: "Englisch", level: "B1" },
    { name: "Bulgarisch", level: "B1" },
  ];

  const details = [
    { label: "Standort", value: "Hamburg" },
    { label: "Führerschein", value: "Klasse B" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <nav className="mx-auto flex w-[90%] max-w-[1800px] items-center justify-between px-6 py-4">
          <a href="#top" className="font-semibold tracking-tight">
            Dmytro <span className="text-muted-foreground">Popov</span>
          </a>
          <div className="hidden gap-8 text-sm text-muted-foreground md:flex">
            <a href="#ueber" className="hover:text-foreground">
              Über mich
            </a>
            <a href="#projekte" className="hover:text-foreground">
              Projekte
            </a>
            <a href="#werdegang" className="hover:text-foreground">
              Werdegang
            </a>
            <a href="#skills" className="hover:text-foreground">
              Skills
            </a>
            <a href="#zertifikate" className="hover:text-foreground">
              Zertifikate
            </a>
            <a href="#kontakt" className="hover:text-foreground">
              Kontakt
            </a>
          </div>
          <a
            href="mailto:dmytro.ppv.23@gmail.com"
            className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            E-Mail schreiben
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto w-[90%] max-w-[1800px] px-6 pt-16 pb-24 md:pt-24">
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Hamburg · Offen für neue Herausforderungen
            </p>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Dmytro Popov —<br />
              <span className="text-muted-foreground">Frontend- &amp; Full-Stack-Entwicklung.</span>
            </h1>
            <p className="mt-6 max-w-4xl text-lg text-muted-foreground">
              Fachinformatiker für Anwendungsentwicklung (IHK) mit Fokus auf JavaScript, TypeScript,
              React, Node.js und KI-gestützte Webanwendungen. Strukturiert, anpassungsfähig und
              lösungsorientiert — bereit für spannende Projekte in Ihrem Team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#kontakt"
                className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Kontakt aufnehmen
              </a>
              <a
                href="#projekte"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary"
              >
                Projekte ansehen
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full min-w-0">
            <SkillSphere />
          </div>
        </div>
      </section>

      {/* Über mich */}
      <section id="ueber" className="border-t border-border bg-secondary/40">
        <div className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Über mich</h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-muted-foreground">
            Junior Webentwickler mit IHK-Abschluss als Fachinformatiker für Anwendungsentwicklung
            und praktischer Erfahrung in der Webentwicklung. Ich bringe fundierte Kenntnisse in
            JavaScript, TypeScript, React, Node.js, Express und REST-APIs sowie in der Integration
            generativer KI-Modelle mit. Durch meine Scrum-Zertifizierungen bin ich mit agilen
            Arbeitsweisen vertraut, arbeite proaktiv und verantwortungsbewusst und setze neue
            Herausforderungen in einem dynamischen, innovationsgetriebenen Umfeld zielorientiert und
            zügig um.
          </p>
        </div>
      </section>

      {/* Projekte */}
      <section id="projekte" className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Projekte</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6"
            >
              <div>
                <p className="text-sm text-muted-foreground">{project.meta}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{project.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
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
                  className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-secondary"
                >
                  Live ansehen →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* IT-Werdegang & Praxis */}
      <section id="werdegang" className="border-t border-border bg-secondary/40">
        <div className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            IT-Werdegang &amp; Praxis
          </h2>
          <div className="mt-12 space-y-10">
            {career.map((item) => (
              <article
                key={item.role + item.period}
                className="grid gap-6 border-t border-border pt-8 md:grid-cols-[220px_1fr]"
              >
                <div className="text-sm text-muted-foreground">
                  <div className="font-medium text-foreground">{item.period}</div>
                  <div>{item.location}</div>
                </div>
                <div>
                  <h3 className="text-xl font-medium">{item.role}</h3>
                  <p className="text-muted-foreground">{item.company}</p>
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Skills</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="rounded-2xl border border-border bg-background p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {group}
              </h3>
              <ul className="mt-4 space-y-2">
                {items.map((item) => (
                  <li key={item} className="text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Zertifikate, Sprachen & Weiterer Werdegang */}
      <section id="zertifikate" className="border-t border-border bg-secondary/40">
        <div className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
          <div className="grid gap-16 lg:grid-cols-[1.35fr_1fr]">
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Zertifikate</h2>
                <ul className="mt-8 space-y-3">
                  {certificates.map((cert) => (
                    <li key={cert} className="flex gap-3 text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Weiterer Werdegang</h2>
                <div className="mt-8 space-y-6">
                  {previousCareer.map((item) => (
                    <div key={item.title + item.period} className="border-l-2 border-border pl-6">
                      <div className="text-sm text-muted-foreground">{item.period}</div>
                      <h3 className="mt-1 text-lg font-medium">{item.title}</h3>
                      <p className="text-muted-foreground">{item.place}</p>
                      {item.note && (
                        <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Sprachen</h2>
                <ul className="mt-6 space-y-3">
                  {languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex items-baseline justify-between border-b border-border pb-2"
                    >
                      <span className="font-medium">{lang.name}</span>
                      <span className="text-sm text-muted-foreground">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Weitere Angaben</h2>
                <ul className="mt-6 space-y-3">
                  {details.map((detail) => (
                    <li
                      key={detail.label}
                      className="flex items-baseline justify-between border-b border-border pb-2"
                    >
                      <span className="font-medium">{detail.label}</span>
                      <span className="text-sm text-muted-foreground">{detail.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto w-[90%] max-w-[1800px] px-6 py-24 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Lassen Sie uns sprechen.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-80">
            Ich freue mich über Anfragen zu Festanstellungen oder spannenden Projekten rund um
            Frontend-, Full-Stack- und KI-gestützte Webentwicklung.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:dmytro.ppv.23@gmail.com"
              className="rounded-full bg-primary-foreground px-6 py-3 text-sm font-medium text-primary hover:opacity-90"
            >
              dmytro.ppv.23@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/dmytro-popov-dev"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-primary-foreground/40 px-6 py-3 text-sm font-medium hover:bg-primary-foreground/10"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Dmytro-Popov"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-primary-foreground/40 px-6 py-3 text-sm font-medium hover:bg-primary-foreground/10"
            >
              GitHub
            </a>
          </div>
          <p className="mt-10 text-sm opacity-70">Hamburg</p>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <div className="mx-auto w-[90%] max-w-[1800px] px-6">
          © {new Date().getFullYear()} Dmytro Popov. Alle Rechte vorbehalten.
        </div>
      </footer>
    </div>
  );
}
