export type TabId = "start" | "ueber" | "projekte" | "werdegang" | "skills";

export interface TabDefinition {
  id: TabId;
  label: string;
  mobileLabel: string;
}

export const TABS: readonly TabDefinition[] = [
  { id: "start", label: "Start", mobileLabel: "Start" },
  { id: "ueber", label: "Über mich", mobileLabel: "Über mich" },
  { id: "projekte", label: "Projekte", mobileLabel: "Projekte" },
  { id: "werdegang", label: "Werdegang", mobileLabel: "Werdegang" },
  { id: "skills", label: "Skills", mobileLabel: "Skills" },
] as const;

export const PROFILE = {
  name: "Dmytro Popov",
  avatar: "/avatar.jpg",
  portrait: "/portrait.jpg",
  avatarAlt: "Porträtfoto von Dmytro Popov",
  tagline: "Junior Full-Stack- & Frontend-Entwickler",
  qualification: "Fachinformatiker für Anwendungsentwicklung (IHK)",
  location: "Hamburg, Deutschland",
  bio: "Fachinformatiker für Anwendungsentwicklung (IHK) mit 10 Monaten Praxis in der Webentwicklung (Zeugnis: sehr gut) sowie aktueller Full-Stack-Weiterbildung in React, TypeScript, Node.js und Express.",
  highlights: [
    "React & TypeScript",
    "Node.js & Express",
    "Tailwind CSS",
    "MongoDB & MySQL",
    "WordPress",
  ],
  status: "Ab sofort verfügbar",
  statusMeta: "Junior Full-Stack / Frontend · Raum Hamburg oder Remote",
  email: "dmytro.ppv.23@gmail.com",
  githubUrl: "https://github.com/Dmytro-Popov",
  linkedinUrl: "https://www.linkedin.com/in/dmytro-popov-dev",
} as const;

export const ABOUT_TEXT =
  "Als ausgebildeter Fachinformatiker für Anwendungsentwicklung (IHK) bringe ich 10 Monate praktische Erfahrung aus der Webentwicklung bei der ADence GmbH in Hamburg mit — von der WordPress-Umsetzung „from scratch“ bis zum direkten Austausch mit Projektbeteiligten und Kunden. Mit meiner anschließenden Weiterbildung an der WBS Coding School habe ich meinen Schwerpunkt gezielt auf moderne Full-Stack-Entwicklung mit React, TypeScript, Node.js, Express und MongoDB ausgebaut und in drei Teamprojekten praktisch umgesetzt. Ich arbeite strukturiert, nutze KI-Entwicklungstools gezielt im Alltag und suche ab sofort eine Junior-Position im Raum Hamburg oder remote.";

export const DETAILS = [
  { label: "Verfügbarkeit", value: "Ab sofort" },
  { label: "Zielposition", value: "Junior Full-Stack / Frontend" },
  { label: "Standort", value: "Raum Hamburg oder Remote" },
  { label: "Abschluss", value: "Fachinformatiker AE (IHK, 01/2026)" },
] as const;

export interface ProjectRepoLink {
  label: string;
  href: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  printTitle?: string;
  meta: string;
  role?: string;
  description: string;
  tags: readonly string[];
  href?: string;
  repos: readonly ProjectRepoLink[];
  image: string;
  imageAlt: string;
  underTheHood: {
    points: readonly string[];
  };
}

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    id: "dkompass",
    title: "DKompass",
    printTitle: "DKompass – KI-gestützte Web-App für deutsche Bürokratie",
    meta: "WBS Coding School · Teamprojekt (3 Personen) · 12/2026",
    role: "Interaktive Dienstekarte, Dashboard & Progress-API",
    description:
      "KI-gestützte Web-App zur Orientierung in der deutschen Bürokratie mit interaktiver Dienstekarte, persönlichem Fortschritts-Dashboard und integriertem KI-Assistenten.",
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Router",
      "Framer Motion",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "REST-API",
    ],
    href: "https://dkompass.netlify.app/",
    repos: [
      { label: "Frontend", href: "https://github.com/Dmytro-Popov/dkompass-frontend" },
      { label: "Backend", href: "https://github.com/Dmytro-Popov/dkompass-backend" },
    ],
    image: "/projects/dkompass.jpg",
    imageAlt:
      "Vorschau von DKompass – Startseite mit dem digitalen Begleiter Kompi und Navigation zu Dienstegraf und Leistungen",
    underTheHood: {
      points: [
        "Entwicklung der interaktiven Dienstekarte (/map) mit animierten SVG-Verbindungen, Pan-&-Zoom-Steuerung (Ctrl+Scroll), zweistufiger Filterung, Desktop-Split-Screen sowie mobilem Bottom-Sheet mit Swipe-Geste",
        "Aufbau des persönlichen Fortschritts-Dashboards (/dashboard) inkl. größenveränderbarem Split-Pane, Akkordeon-Sidebar, Status-Toggles und Map/Dashboard-Umschaltung",
        "Umsetzung des MongoDB-Datenmodells und der Express-REST-Endpunkte für Nutzerfortschritte (in-progress-Status, Zeitstempel, /api/graph-Erweiterungen)",
        "Migration der Dienstekarte von statischem JSON auf die Backend-API sowie Umstellung der Fortschritts-Persistenz von localStorage auf JWT-Authentifizierung",
      ],
    },
  },
  {
    id: "poke-arena-battle",
    title: "Poké Arena Battle",
    meta: "WBS Coding School · Teamprojekt (3 Personen) · 11/2026",
    role: "Frontend-Setup, UI-Komponenten & Suche",
    description:
      "Interaktive Web-App für rundenbasierte Pokémon-Kämpfe mit Team-Roster, Suche, Authentifizierung, Rangliste und Anbindung an eine REST-API.",
    tags: ["React", "TypeScript", "React Router", "Tailwind CSS", "Vite", "REST-API"],
    href: "https://poke-arena-battle.netlify.app/",
    repos: [{ label: "GitHub", href: "https://github.com/Dmytro-Popov/pokemon-battle-frontend" }],
    image: "/projects/poke-arena.png",
    imageAlt:
      "Vorschau von Poké Arena Battle – Retro-Kampfarena mit Teamauswahl, Start-Battle-Button und Rangliste",
    underTheHood: {
      points: [
        "Initiales Projekt-Setup mit React, TypeScript, Vite und Tailwind CSS (globales Retro-Theme) sowie Aufbau der Ordner-, Layout- und Routing-Struktur (React Router)",
        "Entwicklung zentraler UI-Komponenten: Hero-Section, typisierte Pokémon-Karten, Detail-Modal mit „Add to Roster“-Statusfeedback sowie Suche, Random- und Shuffle-Funktion",
        "Umsetzung der Login-, Registrierungs- und Leaderboard-Seiten, der Header-Navigation sowie Integration von Battle-Soundeffekten",
      ],
    },
  },
  {
    id: "event-scheduler",
    title: "Event Scheduler",
    meta: "WBS Coding School · Teamprojekt (3 Personen) · 10/2026",
    role: "Auth-Seiten & Responsive Navigation",
    description:
      "Responsive Event-Web-App mit Kalender- und Kartenansicht, Benutzerauthentifizierung sowie Verwaltung von Veranstaltungen über eine REST-API.",
    tags: [
      "React",
      "JavaScript (ES6+)",
      "React Router",
      "Tailwind CSS",
      "daisyUI",
      "Vite",
      "Leaflet",
      "REST-API",
    ],
    repos: [{ label: "GitHub", href: "https://github.com/Dmytro-Popov/event-scheduler" }],
    image: "/projects/event-scheduler.png",
    imageAlt:
      "Vorschau von Event Scheduler – Startseite mit Event-Kalender sowie Navigation zu Upcoming Events, Map und Create New Event",
    underTheHood: {
      points: [
        "Umsetzung und responsives Styling der Registrierungs- und Login-Seiten inkl. Formularstruktur, animiertem Hintergrund und mobiler Button-Anordnung",
        "Entwicklung der mobilen Navigation (Burger-Menü), Navbar-Optimierungen sowie eines „Back-to-Top“-Buttons",
        "Einrichtung von Leaflet (react-leaflet), globaler Tailwind-Basisstyles und konsistenter englischsprachiger UI-Texte",
      ],
    },
  },
] as const;

export interface MoreProject {
  id: string;
  title: string;
  meta: string;
  description: string;
  tags: readonly string[];
  href?: string;
  badge?: string;
}

export const MORE_PROJECTS: readonly MoreProject[] = [
  {
    id: "lebenslauf",
    title: "Portfolio & Lebenslauf",
    meta: "Diese Website · Open Source",
    href: "https://github.com/Dmytro-Popov/lebenslauf",
    description:
      "Interaktive Web-Visitenkarte mit TanStack Start, React 19, Tailwind CSS v4 und einer 3D-Skill-Sphäre in Three.js — mit URL-synchronisierten Tabs, Barrierefreiheit und A4-Druckansicht.",
    tags: ["TanStack Start", "React 19", "TypeScript", "Tailwind CSS", "Three.js"],
  },
] as const;

export interface CareerEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  points?: readonly string[];
}

export const EXPERIENCE: readonly CareerEntry[] = [
  {
    role: "Webentwickler (Pflichtpraktikum im Rahmen der IHK-Umschulung)",
    company: "ADence GmbH",
    location: "Hamburg",
    period: "04/2025 – 01/2026",
    points: [
      "Konzeption und ganzheitliche Umsetzung von 2 internen Unternehmens-Websites „from scratch“ (Planung bis Go-Live) im 3-köpfigen Team mit WordPress und Elementor",
      "Laufende Pflege, Layout-Anpassung und technische Optimierung von rund 10 bestehenden WordPress-Websites unter Berücksichtigung von UI/UX-Prinzipien und Plugin-Integrationen",
      "Entwicklung individueller interaktiver Seitenelemente (z. B. Akkordeons und benutzerdefinierte Komponenten) mit JavaScript, HTML5 und CSS3",
      "Strukturierte Umsetzung von Anforderungen, Fehleranalyse sowie regelmäßiger Austausch mit internen Projektbeteiligten und Kunden inkl. Fortschrittsdokumentation (Zeugnis: „sehr gut“)",
    ],
  },
] as const;

export const EDUCATION: readonly CareerEntry[] = [
  {
    role: "Weiterbildung: KI-Softwareentwicklung",
    company: "WBS Coding School",
    location: "Online",
    period: "08/2026 – 12/2026",
    points: [
      "Praxisorientierte Full-Stack-Entwicklung mit TypeScript, React, Tailwind CSS, Node.js, Express und MongoDB inkl. REST-APIs und JWT-Authentifizierung",
      "Umsetzung von drei agilen Teamprojekten (DKompass, Poké Arena Battle, Event Scheduler) mit Git/GitHub-Workflows, Pull Requests und Code-Reviews",
      "Prompt Engineering, KI-gestützte Entwicklung sowie Grundlagen in LLM-Integration und Model Context Protocol (MCP)",
    ],
  },
  {
    role: "Bewerbungsphase & eigenständige fachliche Vertiefung",
    company: "Selbststudium · Moderne Webentwicklung",
    location: "Hamburg",
    period: "02/2026 – 07/2026",
    points: [
      "Aktive Bewerbungsphase nach dem IHK-Abschluss sowie gezielte Weiterentwicklung in JavaScript (ES6+), TypeScript und React als Vorbereitung auf die anschließende Full-Stack-Weiterbildung",
    ],
  },
  {
    role: "Umschulung zum Fachinformatiker für Anwendungsentwicklung (IHK)",
    company: "BBQ – Baumann Bildung und Qualifizierung GmbH",
    location: "Hamburg",
    period: "01/2024 – 01/2026",
    points: [
      "Erfolgreicher IHK-Abschluss inkl. 10-monatiger betrieblicher Praxisphase (ADence GmbH)",
      "Schwerpunkte: objektorientierte Programmierung, relationale Datenbankmodellierung (SQL/MySQL) und Linux-Systemtechnik (CLI)",
      "Anwendung agiler (Scrum) und klassischer Projektmanagementmethoden im Software-Lebenszyklus",
    ],
  },
  {
    role: "Deutschsprachkurs für den Beruf (B1 & B2)",
    company: "DAA Deutsche Angestellten-Akademie GmbH",
    location: "Hamburg",
    period: "06/2022 – 10/2023",
  },
] as const;

export interface CertificateEntry {
  title: string;
  date: string;
}

export const CERTIFICATES: readonly CertificateEntry[] = [
  { title: "Zertifikat KI-Softwareentwicklung – WBS Coding School", date: "12/2026" },
  { title: "Fachinformatiker für Anwendungsentwicklung – IHK", date: "01/2026" },
  { title: "Linux Essentials – Linux Professional Institute (LPI)", date: "11/2025" },
  { title: "EXIN Agile Scrum Master (inkl. Scrum Foundation)", date: "10/2024" },
] as const;

export interface PreviousCareerEntry {
  title: string;
  place: string;
  period: string;
  note?: string;
}

export const PREVIOUS_CAREER: readonly PreviousCareerEntry[] = [
  {
    title: "Arbeitsschutzingenieur",
    place: "KP Budova, Odessa (Ukraine)",
    period: "02/2018 – 02/2022",
    note: "Erstellung technischer Dokumentationen sowie Planung und Durchführung von Fachschulungen zur verständlichen Vermittlung komplexer Inhalte.",
  },
  {
    title: "Technischer Mitarbeiter (Wasserwerk)",
    place: "KP Budova, Odessa (Ukraine)",
    period: "10/2014 – 07/2016",
  },
  {
    title: "Bachelor of Science (B.Sc.) – Agrobiologie und Weinbau",
    place: "Staatliche Agraruniversität Odessa, Fakultät für Agrobiologie",
    period: "09/2009 – 06/2014",
  },
] as const;

export const SKILLS: Readonly<Record<string, readonly string[]>> = {
  "Sprachen & Web": ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SQL"],
  Frontend: ["React", "React Router", "Tailwind CSS", "Responsive Webdesign", "Framer Motion"],
  "Backend & APIs": ["Node.js", "Express", "REST-APIs", "JWT-Authentifizierung"],
  Datenbanken: ["MongoDB", "MySQL"],
  "KI-Tools & Prompting": [
    "Prompt Engineering",
    "KI-gestützte Entwicklung (Claude Code, GitHub Copilot, Antigravity)",
  ],
  "CMS, Tools & Methodik": [
    "WordPress (Elementor, Plugins)",
    "Git & GitHub",
    "Vite",
    "Linux (Shell)",
    "Jira",
    "Scrum",
  ],
} as const;

export interface LanguageEntry {
  name: string;
  level: string;
  note?: string;
}

export const LANGUAGES: readonly LanguageEntry[] = [
  { name: "Deutsch", level: "B2" },
  { name: "Englisch", level: "B1" },
  { name: "Ukrainisch", level: "Muttersprache" },
  { name: "Russisch", level: "C2", note: "Verhandlungssicher" },
  { name: "Bulgarisch", level: "B1" },
] as const;
