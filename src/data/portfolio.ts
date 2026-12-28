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
  tagline: "Junior Full-Stack- & Webentwickler",
  qualification: "Fachinformatiker für Anwendungsentwicklung (IHK)",
  location: "Hamburg, Deutschland",
  bio: "Fachinformatiker für Anwendungsentwicklung (IHK) mit 10 Monaten Praxiserfahrung in der Webentwicklung sowie Fokus auf React, TypeScript, Node.js, Express und KI-Integration (LLM-APIs, MCP).",
  highlights: [
    "React & TypeScript",
    "Node.js & Express",
    "Tailwind CSS",
    "LLM-APIs & MCP",
    "WordPress",
  ],
  status: "Ab sofort verfügbar",
  statusMeta: "Junior Full-Stack / Frontend · Raum Hamburg oder Remote",
  email: "dmytro.ppv.23@gmail.com",
  githubUrl: "https://github.com/Dmytro-Popov",
  linkedinUrl: "https://www.linkedin.com/in/dmytro-popov-dev",
} as const;

export const ABOUT_TEXT =
  "Fachinformatiker für Anwendungsentwicklung (IHK) mit 10 Monaten Praxiserfahrung in der Webentwicklung sowie Spezialisierung auf modernes Full-Stack-Engineering (React, TypeScript, Node.js, Express) und KI-Integration (LLM-APIs, MCP). Verbindet solide Frontend- und WordPress-Praxis mit dem Aufbau eigener Full-Stack-Webanwendungen inklusive Unit-Tests und strukturierter Git-Workflows. Sucht eine Junior-Position in der Full-Stack- oder Frontend-Entwicklung im Raum Hamburg oder remote.";

export const DETAILS = [
  { label: "Verfügbarkeit", value: "Ab sofort" },
  { label: "Zielposition", value: "Junior Full-Stack / Frontend" },
  { label: "Standort", value: "Raum Hamburg oder Remote" },
  { label: "Abschluss", value: "Fachinformatiker AE (IHK, 01/2026)" },
] as const;

export interface WorkflowItem {
  title: string;
  description: string;
}

export const WORKFLOW_ITEMS: readonly WorkflowItem[] = [
  {
    title: "KI- & LLM-Integration",
    description:
      "Integration von LLM-APIs (OpenAI, Anthropic, Google Gemini), Model Context Protocol (MCP), strukturiertes Prompt Engineering und Agentic Workflows.",
  },
  {
    title: "Frontend-Architektur & TypeScript",
    description:
      "Modulare Oberflächen mit React, TypeScript und Tailwind CSS — inklusive State Management, responsivem Webdesign und praxiserprobter WordPress-Umsetzung.",
  },
  {
    title: "Backend, APIs & Datenbanken",
    description:
      "Entwicklung und Anbindung von REST-APIs mit Node.js und Express, Authentifizierung, Datenvalidierung sowie Datenmodellierung mit MySQL und MongoDB.",
  },
  {
    title: "Qualität, Testing & Git-Workflows",
    description:
      "Typsicherer Code, Refactoring und Absicherung zentraler Logik durch Unit-Tests — kombiniert mit Branching, Pull Requests, CI/CD (GitHub Actions), Jira und Scrum.",
  },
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
    meta: "Teamprojekt (3 Personen) · 12/2026",
    role: "Frontend & Backend-Integration",
    description:
      "KI-gestützte Web-App für deutsche Bürokratie mit interaktiven Dienstekarten, Lebensszenarien, persönlichem Fortschritts-Tracking und integriertem KI-Chat-Assistenten.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "LLM-API"],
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
        "Konzeption und Umsetzung der modularen Frontend-Architektur mit React, TypeScript und Tailwind CSS (interaktive Dienstekarten, Lebensszenarien und persönliches Fortschritts-Tracking)",
        "Integration eines KI-Chat-Assistenten über REST-APIs sowie Umsetzung von State Management und responsivem UI-Design",
        "Mitarbeit an der Backend-Entwicklung mit Node.js, Express und MongoDB (API-Endpunkte, Datenvalidierung und Schnittstellenanbindung)",
        "Zusammenarbeit im 3-köpfigen Entwicklerteam mit Git/GitHub (Branching, Pull Requests) sowie Absicherung zentraler Logik durch Unit-Tests",
      ],
    },
  },
  {
    id: "event-scheduler",
    title: "Event Scheduler",
    meta: "Teamprojekt (3 Personen) · React, TypeScript & REST-API",
    role: "Authentifizierung & TypeScript-Migration",
    description:
      "Responsive Event-Web-App mit Kalender- und Kartenansicht, Benutzerauthentifizierung (Registrierung & Login) sowie Verwaltung von Veranstaltungen über eine Node.js-REST-API.",
    tags: ["React", "TypeScript", "React Router", "Tailwind CSS", "Vite", "REST-API"],
    repos: [{ label: "GitHub", href: "https://github.com/Dmytro-Popov/event-scheduler" }],
    image: "/projects/event-scheduler.png",
    imageAlt:
      "Vorschau von Event Scheduler – Startseite mit Event-Kalender sowie Navigation zu Upcoming Events, Map und Create New Event",
    underTheHood: {
      points: [
        "Umsetzung von Registrierungs- und Login-Flow inkl. Formularvalidierung, Fehlerzuständen und Migration auf TypeScript",
        "Client-seitiges Routing mit React Router sowie Anbindung an eine Node.js-REST-API für Authentifizierung und Event-Daten",
        "Responsives UI mit Tailwind CSS, Vite und Teamarbeit über Git-Feature-Branches und Pull Requests",
      ],
    },
  },
  {
    id: "poke-arena-battle",
    title: "Poké Arena Battle",
    meta: "Teamprojekt (3 Personen) · JavaScript & REST-API",
    description:
      "Interaktive Web-App für rundenbasierte Pokémon-Kämpfe mit Teamauswahl, Rangliste und Anbindung an eine externe REST-API.",
    tags: ["JavaScript (ES6+)", "REST-API", "HTML5", "CSS3", "Responsive Webdesign"],
    href: "https://poke-arena-battle.netlify.app/",
    repos: [{ label: "GitHub", href: "https://github.com/Dmytro-Popov/pokemon-battle-frontend" }],
    image: "/projects/poke-arena.png",
    imageAlt:
      "Vorschau von Poké Arena Battle – Retro-Kampfarena mit Teamauswahl, Start-Battle-Button und Rangliste",
    underTheHood: {
      points: [
        "Asynchrones Laden von Pokémon-Daten und Statuswerten über eine externe REST-API mit Loading- und Fehlerhandling",
        "Rundenbasierte Kampflogik, Teamauswahl und Rangliste mit klarem State Management in Vanilla JavaScript (ES6+)",
        "Responsives Retro-UI mit HTML5 und CSS3 ohne externe Frontend-Frameworks",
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
    id: "ai-chat-plugin",
    title: "AI Chat Assistant",
    meta: "IHK-Abschlussprojekt · WordPress-Plugin",
    href: "https://github.com/Dmytro-Popov/wp-chatgpt-plugin",
    description:
      "WordPress-Plugin zur OpenAI-API-Integration per [ai_chat]-Shortcode — mit Admin-Einstellungen (Modell, Max Tokens, Temperatur, System-Prompt), serverseitigem AJAX-Proxy mit Nonce-Validierung, XSS-Escaping und responsivem Chat-Widget.",
    tags: ["WordPress", "PHP", "JavaScript", "OpenAI API", "AJAX & Nonce"],
  },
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
      "Umsetzung und Pflege responsiver Kunden-Webseiten mit WordPress, Elementor und Gutenberg",
      "Entwicklung individueller JavaScript-Snippets zur funktionalen Erweiterung von Themes und Plugins",
      "Anpassung von Layouts, Komponenten und Styles nach Design- und Kundenanforderungen (HTML5, CSS3)",
      "Strukturierte Fehleranalyse, Debugging und Optimierung bestehender Webseiten und Arbeitsabläufe",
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
      "Praxisorientierte Full-Stack-Entwicklung mit TypeScript, React, Node.js, Express und MongoDB inklusive REST-APIs und Authentifizierung",
      "Integration von LLM-APIs (OpenAI, Anthropic, Google Gemini), Prompt Engineering, Model Context Protocol (MCP) und automatisierten Workflows",
      "Qualitätssicherung durch typsicheren Code, Refactoring, Unit-Tests sowie Git-Workflows und CI/CD-Grundlagen",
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
  Frontend: ["React", "Tailwind CSS", "Responsive Webdesign", "State Management"],
  "Backend & APIs": ["Node.js", "Express", "REST-APIs", "Authentifizierung & Datenvalidierung"],
  Datenbanken: ["MySQL", "MongoDB"],
  "KI & Automatisierung": [
    "LLM-API-Integration (OpenAI, Anthropic, Google Gemini)",
    "Model Context Protocol (MCP)",
    "Prompt Engineering",
    "Agentic Workflows",
  ],
  "CMS, Tools & Qualität": [
    "WordPress (Elementor, Gutenberg, Custom Themes & Plugins)",
    "Git",
    "GitHub",
    "GitHub Actions (CI/CD)",
    "Vite",
    "Linux (Shell)",
    "Unit-Tests",
    "Jira",
  ],
} as const;

export interface LanguageEntry {
  name: string;
  level: string;
  note?: string;
}

export const LANGUAGES: readonly LanguageEntry[] = [
  { name: "Deutsch", level: "B2", note: "Fließend im Arbeitsalltag (zertifiziert)" },
  { name: "Englisch", level: "B1", note: "Technische Dokumentation & Code" },
  { name: "Ukrainisch", level: "Muttersprache" },
  { name: "Russisch", level: "C2", note: "Verhandlungssicher" },
  { name: "Bulgarisch", level: "B1" },
] as const;
