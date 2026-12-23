import { createFileRoute } from "@tanstack/react-router";
import { SkillSphere } from "@/components/SkillSphere";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dmytro Popov – Fachinformatiker für Anwendungsentwicklung" },
      {
        name: "description",
        content:
          "Dmytro Popov aus Hamburg – Fachinformatiker für Anwendungsentwicklung (IHK), WordPress- und Webentwickler. Portfolio, Skills und Kontakt.",
      },
      { property: "og:title", content: "Dmytro Popov – Webentwickler in Hamburg" },
      {
        property: "og:description",
        content:
          "Fachinformatiker für Anwendungsentwicklung (IHK) mit Fokus auf WordPress, PHP und JavaScript.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const skills = {
    "Web & CMS": ["WordPress", "Elementor", "Gutenberg", "Themes & Plugins"],
    Sprachen: ["HTML5", "CSS3", "JavaScript", "PHP-Snippets", "MySQL"],
    Tools: ["Git", "VS Code", "Linux Shell", "Composer", "Jira", "DevTools"],
    Methoden: ["Scrum", "Agile", "KI-gestützte Entwicklung"],
  };

  const experience = [
    {
      role: "Praktikant Webentwicklung",
      company: "ADence GmbH",
      location: "Hamburg",
      period: "04/2025 – 01/2026",
      points: [
        "Entwicklung und Gestaltung responsiver Webseiten mit WordPress (Themes, Elementor, Gutenberg).",
        "Anpassung und Erweiterung von Themes und Plugins mit PHP-Snippets und JavaScript.",
        "Einsatz von KI-Tools zur Optimierung von Workflows, Recherche und Fehleranalyse.",
        "Wartung bestehender Websysteme: Updates, Bugfixes, Content-Anpassungen.",
      ],
    },
    {
      role: "Arbeitsschutzingenieur",
      company: "KP Budova",
      location: "Odessa, Ukraine",
      period: "02/2018 – 02/2022",
      points: [
        "Entwicklung und Umsetzung von Gesundheits- und Sicherheitskonzepten.",
        "Sicherheitsunterweisungen und Schulungen für Mitarbeitende.",
        "Überwachung der Einhaltung von Standards und Dokumentation.",
      ],
    },
    {
      role: "Technischer Mitarbeiter im Wasserwerk",
      company: "KP Budova",
      location: "Odessa, Ukraine",
      period: "10/2014 – 07/2016",
      points: [
        "Betrieb und Instandhaltung von Wasserbauwerken.",
        "Sicherstellung einer unterbrechungsfreien Wasserversorgung.",
      ],
    },
  ];

  const education = [
    {
      title: "Umschulung zum Fachinformatiker für Anwendungsentwicklung (IHK)",
      place: "BBQ – Baumann Bildung und Qualifizierung GmbH, Hamburg",
      period: "01/2024 – 01/2026",
      note: "Software-Engineering, MySQL, Linux, Scrum.",
    },
    {
      title: "Deutschsprachkurse B1 und B2",
      place: "DAA Deutsche Angestellten-Akademie GmbH, Hamburg",
      period: "2022 – 2023",
    },
    {
      title: "Studium der Agrobiologie und Weinbau",
      place: "Staatliche Agraruniversität Odessa",
      period: "2009 – 2014",
    },
  ];

  const certificates = [
    "Fachinformatiker für Anwendungsentwicklung (IHK) – 01/2026",
    "EXIN Agile Scrum Foundation",
    "EXIN Agile Scrum Master",
    "Linux Essentials",
  ];

  const languages = [
    { name: "Ukrainisch", level: "Muttersprache" },
    { name: "Russisch", level: "Verhandlungssicher" },
    { name: "Deutsch", level: "sehr gut" },
    { name: "Englisch", level: "gute Kenntnisse" },
    { name: "Bulgarisch", level: "gute Kenntnisse" },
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
            <a href="#ueber" className="hover:text-foreground">Über mich</a>
            <a href="#erfahrung" className="hover:text-foreground">Erfahrung</a>
            <a href="#skills" className="hover:text-foreground">Skills</a>
            <a href="#ausbildung" className="hover:text-foreground">Ausbildung</a>
            <a href="#kontakt" className="hover:text-foreground">Kontakt</a>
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
              Hamburg · Verfügbar ab 02/2026
            </p>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Dmytro Popov —<br />
              <span className="text-muted-foreground">
                Fachinformatiker für Anwendungsentwicklung.
              </span>
            </h1>
            <p className="mt-6 max-w-4xl text-lg text-muted-foreground">
              Ich baue und pflege moderne Websites mit WordPress, PHP und
              JavaScript. Strukturiert, zuverlässig und mit einem Blick fürs
              Detail — bereit für den nächsten Schritt in Ihrem Team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#kontakt"
                className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Zusammenarbeiten
              </a>
              <a
                href="#erfahrung"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary"
              >
                Erfahrung ansehen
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
            Nach mehreren Jahren Berufserfahrung in der Ukraine bin ich in
            Hamburg beruflich neu durchgestartet: Umschulung zum
            Fachinformatiker für Anwendungsentwicklung (IHK) und Praxis als
            Webentwickler bei einer Hamburger Agentur. Ich liebe es, Ideen
            in saubere, wartbare Websites zu übersetzen — von Design-
            Anpassungen bis zu individuellen Plugins.
          </p>
        </div>
      </section>

      {/* Erfahrung */}
      <section id="erfahrung" className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Berufserfahrung</h2>
        <div className="mt-12 space-y-10">
          {experience.map((e) => (
            <article
              key={e.role + e.period}
              className="grid gap-6 border-t border-border pt-8 md:grid-cols-[220px_1fr]"
            >
              <div className="text-sm text-muted-foreground">
                <div className="font-medium text-foreground">{e.period}</div>
                <div>{e.location}</div>
              </div>
              <div>
                <h3 className="text-xl font-medium">{e.role}</h3>
                <p className="text-muted-foreground">{e.company}</p>
                <ul className="mt-4 space-y-2 text-muted-foreground">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-border bg-secondary/40">
        <div className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Skills</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {Object.entries(skills).map(([group, items]) => (
              <div
                key={group}
                className="rounded-2xl border border-border bg-background p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {group}
                </h3>
                <ul className="mt-4 space-y-2">
                  {items.map((it) => (
                    <li key={it} className="text-foreground">{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ausbildung + Zertifikate + Sprachen */}
      <section id="ausbildung" className="mx-auto w-[90%] max-w-[1800px] px-6 py-20">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Ausbildung</h2>
            <div className="mt-10 space-y-8">
              {education.map((ed) => (
                <div key={ed.title} className="border-l-2 border-border pl-6">
                  <div className="text-sm text-muted-foreground">{ed.period}</div>
                  <h3 className="mt-1 text-lg font-medium">{ed.title}</h3>
                  <p className="text-muted-foreground">{ed.place}</p>
                  {ed.note && <p className="mt-1 text-sm text-muted-foreground">{ed.note}</p>}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Zertifikate</h2>
              <ul className="mt-6 space-y-3">
                {certificates.map((c) => (
                  <li key={c} className="flex gap-3 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Sprachen</h2>
              <ul className="mt-6 space-y-3">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between border-b border-border pb-2">
                    <span className="font-medium">{l.name}</span>
                    <span className="text-sm text-muted-foreground">{l.level}</span>
                  </li>
                ))}
              </ul>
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
            Ich freue mich über Anfragen zu Festanstellungen, Werkstudentenstellen
            oder Freelance-Projekten rund um Web- und WordPress-Entwicklung.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:dmytro.ppv.23@gmail.com"
              className="rounded-full bg-primary-foreground px-6 py-3 text-sm font-medium text-primary hover:opacity-90"
            >
              dmytro.ppv.23@gmail.com
            </a>
            <a
              href="tel:+4915732007891"
              className="rounded-full border border-primary-foreground/40 px-6 py-3 text-sm font-medium hover:bg-primary-foreground/10"
            >
              0157 3200 7891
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
          <p className="mt-10 text-sm opacity-70">
            Steinbeker Marktstraße 83, 22117 Hamburg
          </p>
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
