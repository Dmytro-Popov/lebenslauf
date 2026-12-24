export type TabId = "start" | "ueber" | "projekte" | "werdegang" | "skills";

export const TABS: readonly { id: TabId; label: string; iconOnly?: boolean }[] = [
  { id: "start", label: "3D Skill-Sphäre", iconOnly: true },
  { id: "ueber", label: "Über mich" },
  { id: "projekte", label: "Projekte" },
  { id: "werdegang", label: "Werdegang" },
  { id: "skills", label: "Skills" },
] as const;

export const PROFILE = {
  name: "Dmytro Popov",
  tagline: "Frontend- & Full-Stack-Entwickler",
  location: "Hamburg, Deutschland",
  bio: "Fachinformatiker für Anwendungsentwicklung (IHK) mit Fokus auf React, TypeScript, Node.js und praxisnahe KI-Integrationen.",
  highlights: [
    "React & TypeScript",
    "Node.js & REST-APIs",
    "Tailwind CSS",
    "GenAI / LLM-APIs",
    "WordPress",
  ],
  status: "Ab sofort verfügbar",
  statusMeta: "Vollzeit · Hamburg (Hybrid / Vor Ort) & Remote",
  email: "dmytro.ppv.23@gmail.com",
  githubUrl: "https://github.com/Dmytro-Popov",
  linkedinUrl: "https://www.linkedin.com/in/dmytro-popov-dev",
} as const;

export const ABOUT_TEXT =
  "Fachinformatiker für Anwendungsentwicklung (IHK, 01/2026) aus Hamburg mit Praxiserfahrung aus der Webentwicklung bei der ADence GmbH sowie abgeschlossener Weiterbildung in KI-Softwareentwicklung (WBS Coding School, 12/2026). Ich entwickle modulare Frontend- und Full-Stack-Anwendungen mit React, TypeScript, Node.js, REST-APIs und LLM-Integrationen — von der sauberen UI-Architektur bis zum Live-Deployment. Durch meine EXIN-Scrum-Zertifizierungen bin ich mit agilen Team-Workflows, Git/GitHub und strukturierter Projektarbeit vertraut.";

export const DETAILS = [
  { label: "Verfügbarkeit", value: "Ab sofort" },
  { label: "Arbeitsmodell", value: "Vollzeit · Hybrid / Vor Ort / Remote" },
  { label: "Standort", value: "Hamburg" },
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
      "Praxisnahe Anbindung von LLM-APIs (OpenAI, Anthropic, Google Gemini), Model Context Protocol (MCP), serverseitige API-Proxys und strukturiertes Prompt Engineering.",
  },
  {
    title: "Frontend-Architektur & TypeScript",
    description:
      "Komponentenbasierte Oberflächen mit React, TypeScript und Tailwind CSS, klares State-Handling, responsives Design und strukturierte Git/GitHub-Workflows.",
  },
  {
    title: "Backend & API-Anbindung",
    description:
      "Entwicklung und Integration von REST-APIs mit Node.js, Express, MongoDB und MySQL inkl. Datenvalidierung, Fehlerbehandlung und Environment-basiertem Deployment.",
  },
  {
    title: "Agiles Arbeiten (Scrum)",
    description:
      "Zertifizierter EXIN Agile Scrum Master mit Erfahrung in Teamprojekten, strukturierten Sprints, Code-Reviews und zielorientierter Zusammenarbeit.",
  },
] as const;

export interface FeaturedProject {
  id: string;
  title: string;
  meta: string;
  description: string;
  tags: readonly string[];
  href?: string;
  repoHref: string;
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
    meta: "Teamprojekt · WBS Coding School",
    description:
      "Web-App mit KI-Chat-Assistenten, die die Orientierung in der deutschen Bürokratie durch interaktive Dienstekarten, fertige Lebensszenarien und persönliches Fortschritts-Tracking vereinfacht.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "REST-API", "LLM-Chat"],
    href: "https://dkompass.netlify.app/",
    repoHref: "https://github.com/Dmytro-Popov/dkompass-frontend",
    image: "/projects/dkompass.jpg",
    imageAlt:
      "Vorschau von DKompass – Startseite mit dem digitalen Begleiter Kompi und Navigation zu Dienstegraf und Leistungen",
    underTheHood: {
      points: [
        "Mein Beitrag: Schwerpunktarbeit am React/TypeScript-Frontend (UI-Komponenten, interaktive Dienstekarten, Fortschritts-Tracking) sowie Mitarbeit an Backend-Endpunkten und Environment-Konfiguration für das Live-Deployment.",
        "Integration des KI-Chat-Assistenten („Kompi“) über serverseitige REST-Schnittstellen für geführte Nutzerfragen.",
        "Modulare Komponentenarchitektur mit Tailwind CSS, responsivem Layout und gemeinsamer Entwicklung über Git/GitHub-Pull-Requests.",
      ],
    },
  },
  {
    id: "event-scheduler",
    title: "Event Scheduler",
    meta: "Teamprojekt · React, TypeScript & REST-API",
    description:
      "Responsive Event-Web-App mit Kalenderansicht, Kartenansicht, Benutzerauthentifizierung (Registrierung & Login) sowie Erstellen und Verwalten von Veranstaltungen über eine Node.js-REST-API.",
    tags: ["React", "TypeScript", "React Router", "Tailwind CSS", "Vite", "REST-API"],
    repoHref: "https://github.com/Dmytro-Popov/event-scheduler",
    image: "/projects/event-scheduler.png",
    imageAlt:
      "Vorschau von Event Scheduler – Startseite mit Event-Kalender sowie Navigation zu Upcoming Events, Map und Create New Event",
    underTheHood: {
      points: [
        "Mein Beitrag: Umsetzung von Registrierungs- und Login-Flow inkl. Formularvalidierung, Fehlerzuständen und Migration auf TypeScript.",
        "Client-seitiges Routing mit React Router sowie Anbindung an eine Node.js-REST-API für Authentifizierung und Event-Daten.",
        "Responsives UI mit Tailwind CSS, Vite und strukturierter Teamarbeit über Git-Feature-Branches und Pull Requests.",
      ],
    },
  },
  {
    id: "poke-arena-battle",
    title: "Poké Arena Battle",
    meta: "Teamprojekt · Frontend & REST-API",
    description:
      "Interaktive Web-App rund um Pokémon-Kämpfe mit dynamischer Benutzeroberfläche, rundenbasierter Kampfablauf-Logik und externer API-Anbindung.",
    tags: ["JavaScript", "REST-API", "HTML5 & CSS3", "Responsive UI"],
    href: "https://poke-arena-battle.netlify.app/",
    repoHref: "https://github.com/Dmytro-Popov/pokemon-battle-frontend",
    image: "/projects/poke-arena.png",
    imageAlt:
      "Vorschau von Poké Arena Battle – Retro-Kampfarena mit Teamauswahl, Start-Battle-Button und Rangliste",
    underTheHood: {
      points: [
        "Asynchrones Laden von Pokémon-Daten und Statuswerten über eine externe REST-API mit sauberem Loading- und Fehlerhandling.",
        "Rundenbasierte Kampflogik, Teamauswahl und Rangliste mit klarem State-Handling in Vanilla JavaScript (ES6+).",
        "Responsives Retro-UI mit HTML5 und CSS3 ohne externe Frontend-Frameworks.",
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
    badge: "IHK-Abschlussprojekt",
    description:
      "Eigenständiges WordPress-Plugin zur sicheren Integration der OpenAI-API per [ai_chat]-Shortcode — mit Admin-Einstellungsseite (Modell, Max Tokens, Temperatur, System-Prompt), serverseitigem AJAX-Proxy mit Nonce-Validierung, XSS-Escaping und responsivem Chat-Widget.",
    tags: ["WordPress", "PHP", "JavaScript", "OpenAI API", "AJAX & Nonce"],
  },
  {
    id: "lebenslauf",
    title: "Portfolio & Lebenslauf",
    meta: "Diese Website · Open Source",
    href: "https://github.com/Dmytro-Popov/lebenslauf",
    description:
      "Interaktive Web-Visitenkarte mit TanStack Start, React 19, Tailwind CSS v4 und einer 3D-Skill-Sphäre in Three.js — inkl. URL-synchronisierten Tabs, Barrierefreiheit und A4-Druckansicht.",
    tags: ["TanStack Start", "React 19", "TypeScript", "Tailwind CSS", "Three.js"],
  },
] as const;

export interface CareerEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  points: readonly string[];
}

export const EXPERIENCE: readonly CareerEntry[] = [
  {
    role: "Pflichtpraktikum Webentwicklung (im Rahmen der IHK-Umschulung)",
    company: "ADence GmbH",
    location: "Hamburg",
    period: "04/2025 – 01/2026",
    points: [
      "Mitarbeit im Team an Umsetzung, Anpassung und Pflege von 7–8 responsiven Kundenwebsites mit WordPress (Elementor, Gutenberg) sowie gezielten Anpassungen mit JavaScript und PHP.",
      "Entwicklung eines interaktiven Website-Preiskalkulators im Akkordeon-Format mit JavaScript für strukturierte Leistungs- und Kostenübersichten.",
      "IHK-Abschlussprojekt „AI Chat Assistant“: Konzeption und Entwicklung eines WordPress-Plugins zur OpenAI-API-Anbindung ([ai_chat]-Shortcode, WordPress-Admin-Einstellungen, serverseitiger AJAX-Proxy mit Nonce-Schutz, XSS-Escaping und HTTP-Fehlerbehandlung).",
    ],
  },
] as const;

export const EDUCATION: readonly CareerEntry[] = [
  {
    role: "Weiterbildung KI-Softwareentwicklung",
    company: "WBS Coding School",
    location: "Online",
    period: "08/2026 – 12/2026",
    points: [
      "Umsetzung von Frontend- und Full-Stack-Projekten (u. a. DKompass) im agilen Team mit React, TypeScript, Tailwind CSS, Node.js, Express und MongoDB.",
      "Integration generativer KI-Modelle über LLM-APIs (OpenAI, Anthropic, Google Gemini), Prompt Engineering und Model Context Protocol (MCP).",
      "Strukturierte Git/GitHub-Workflows, REST-API-Anbindung, Datenvalidierung und Environment-basiertes Live-Deployment.",
    ],
  },
  {
    role: "Eigenständige Weiterbildung & Bewerbungsphase",
    company: "Fokus auf Frontend & Full-Stack",
    location: "Hamburg",
    period: "02/2026 – 07/2026",
    points: [
      "Vertiefung in JavaScript, React und modernen Web-Workflows sowie aktive Stellensuche nach dem IHK-Abschluss.",
    ],
  },
  {
    role: "Umschulung zum Fachinformatiker für Anwendungsentwicklung (IHK)",
    company: "BBQ – Baumann Bildung und Qualifizierung GmbH",
    location: "Hamburg",
    period: "01/2024 – 01/2026",
    points: [
      "Grundlagen der Softwareentwicklung, objektorientierte Programmierung sowie Datenbankarchitektur und -abfragen mit SQL / MySQL.",
      "Agiles Projektmanagement (Scrum), Linux-Systemtechnik & Shell (CLI) sowie IT-Fachenglisch.",
    ],
  },
  {
    role: "Deutschsprachkurs für den Beruf B1 und B2",
    company: "DAA Deutsche Angestellten-Akademie GmbH",
    location: "Hamburg",
    period: "06/2022 – 10/2023",
    points: ["Berufsbezogene Deutschqualifizierung auf den Niveaustufen B1 und B2."],
  },
] as const;

export const CERTIFICATES: readonly string[] = [
  "KI-Softwareentwicklung – WBS Coding School (12/2026)",
  "Fachinformatiker für Anwendungsentwicklung (IHK) – Abschluss (01/2026)",
  "Linux Essentials – Linux Professional Institute (LPI) (11/2025)",
  "EXIN Agile Scrum Master (10/2024)",
  "EXIN Agile Scrum Foundation (10/2024)",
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
] as const;

export const SKILLS: Readonly<Record<string, readonly string[]>> = {
  Frontend: [
    "React",
    "TypeScript",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Responsive Design",
    "TanStack Start",
  ],
  "Backend & Datenbanken": ["Node.js", "Express", "REST-APIs", "MySQL", "SQL", "MongoDB"],
  "KI & LLM-Integration": [
    "OpenAI / Anthropic / Gemini APIs",
    "GenAI- & LLM-Integration",
    "Model Context Protocol (MCP)",
    "Prompt Engineering",
    "Agentic AI",
  ],
  "CMS & Web-Praxis": [
    "WordPress (Custom Plugins & Themes)",
    "Elementor & Gutenberg",
    "PHP (WordPress-Anpassungen)",
  ],
  "Tools & Arbeitsweise": [
    "Git & GitHub",
    "GitHub Actions (CI/CD)",
    "Vite & npm",
    "Linux (Shell / CLI)",
    "Scrum (EXIN-zertifiziert)",
    "Jira",
  ],
} as const;

export interface LanguageEntry {
  name: string;
  level: string;
  note: string;
}

export const LANGUAGES: readonly LanguageEntry[] = [
  { name: "Deutsch", level: "B2", note: "Fließend im Arbeitsalltag (zertifiziert)" },
  { name: "Englisch", level: "B1", note: "Technische Dokumentation & Code" },
  { name: "Ukrainisch", level: "Muttersprache", note: "" },
  { name: "Russisch", level: "C2", note: "Verhandlungssicher" },
] as const;
