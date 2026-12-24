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
  bio: "Fachinformatiker für Anwendungsentwicklung (IHK) mit Fokus auf React, TypeScript, Node.js und KI-gestützte Webanwendungen.",
  highlights: [
    "React & TypeScript",
    "Node.js & Express",
    "GenAI / LLMs",
    "WordPress",
    "Linux & CLI",
  ],
  status: "Fachinformatiker für Anwendungsentwicklung (IHK)",
  statusMeta: "KI-Softwareentwicklung · WBS Coding School",
  email: "dmytro.ppv.23@gmail.com",
  githubUrl: "https://github.com/Dmytro-Popov",
  linkedinUrl: "https://www.linkedin.com/in/dmytro-popov-dev",
} as const;

export const ABOUT_TEXT =
  "Junior Webentwickler mit IHK-Abschluss als Fachinformatiker für Anwendungsentwicklung und praktischer Erfahrung in der Webentwicklung. Ich bringe fundierte Kenntnisse in JavaScript, TypeScript, React, Node.js, Express und REST-APIs sowie in der Integration generativer KI-Modelle mit. Durch meine Scrum-Zertifizierungen bin ich mit agilen Arbeitsweisen vertraut, arbeite proaktiv und verantwortungsbewusst und setze neue Herausforderungen in einem dynamischen, innovationsgetriebenen Umfeld zielorientiert und zügig um.";

export const DETAILS = [
  { label: "Standort", value: "Hamburg" },
  { label: "Abschluss", value: "Fachinformatiker AE (IHK)" },
  { label: "Fokus", value: "Frontend · Full-Stack · GenAI" },
  { label: "Führerschein", value: "Klasse B" },
] as const;

export interface WorkflowItem {
  title: string;
  description: string;
}

export const WORKFLOW_ITEMS: readonly WorkflowItem[] = [
  {
    title: "KI-gestützte Entwicklung",
    description:
      "Anbindung von LLM-APIs (OpenAI, Anthropic, Google Gemini), Model Context Protocol (MCP), Agentic AI und strukturiertes Prompt Engineering.",
  },
  {
    title: "Clean Code & TypeScript",
    description:
      "Komponentenbasierte Webanwendungen mit React & TypeScript, wartbares Refactoring und strukturierte Git/GitHub-Workflows.",
  },
  {
    title: "Agiles Arbeiten",
    description:
      "Zertifizierter EXIN Agile Scrum Master mit Praxis in kooperativer Teamarbeit, klaren Sprints und zielorientierter Umsetzung.",
  },
  {
    title: "Stack dieser Website",
    description:
      "TanStack Start, React 19, Tailwind CSS v4 und eine interaktive Three.js-Sphäre — sofortige Tab-Wechsel ohne Neuladen und vollständiger A4-Druckmodus.",
  },
] as const;

export interface FeaturedProject {
  id: string;
  title: string;
  meta: string;
  description: string;
  tags: readonly string[];
  href: string;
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
    tags: ["React", "TypeScript", "Tailwind CSS", "KI-Chat-Assistent"],
    href: "https://dkompass.netlify.app/",
    repoHref: "https://github.com/Dmytro-Popov/dkompass-frontend",
    image: "/projects/dkompass.jpg",
    imageAlt:
      "Vorschau von DKompass – Startseite mit dem digitalen Begleiter Kompi und Navigation zu Dienstegraf und Leistungen",
    underTheHood: {
      points: [
        "Interaktive Dienstekarten und fertige Lebensszenarien zur strukturierten Orientierung in der deutschen Bürokratie.",
        "Integrierter KI-Chat-Assistent („Kompi“) zur geführten Unterstützung bei individuellen Fragen.",
        "Persönliches Fortschritts-Tracking und modulares Frontend mit React, TypeScript und Tailwind CSS.",
        "Entwickelt als Teamprojekt im Rahmen der WBS Coding School mit modernen Git/GitHub-Workflows.",
      ],
    },
  },
  {
    id: "poke-arena-battle",
    title: "Poké Arena Battle",
    meta: "Webprojekt",
    description:
      "Interaktive Web-App rund um Pokémon-Kämpfe mit dynamischer Benutzeroberfläche, Kampfablauf-Logik und externer API-Anbindung.",
    tags: ["JavaScript", "Frontend", "REST-API", "Interactive UI"],
    href: "https://poke-arena-battle.netlify.app/",
    repoHref: "https://github.com/Dmytro-Popov/pokemon-battle-frontend",
    image: "/projects/poke-arena.png",
    imageAlt:
      "Vorschau von Poké Arena Battle – Retro-Kampfarena mit Teamauswahl, Start-Battle-Button und Rangliste",
    underTheHood: {
      points: [
        "Dynamische Teamauswahl, rundenbasierte Kampfablauf-Logik und Rangliste im Retro-Look.",
        "Anbindung an eine externe REST-API zum Laden von Pokémon-Daten und Statuswerten.",
        "Interaktives, responsives Frontend in JavaScript mit klarem State-Handling für den Kampfverlauf.",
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
  href: string;
}

export const MORE_PROJECTS: readonly MoreProject[] = [
  {
    id: "lebenslauf",
    title: "lebenslauf",
    meta: "Diese Website",
    description:
      "Portfolio und Lebenslauf mit TanStack Start, React 19, Tailwind CSS v4 und einer interaktiven 3D-Skill-Sphäre in Three.js. Sofortige Tab-Wechsel über URL-Search-Params und automatischer A4-Druckmodus.",
    tags: ["TanStack Start", "React 19", "Tailwind CSS", "Three.js"],
    href: "https://github.com/Dmytro-Popov/lebenslauf",
  },
] as const;

export interface CareerEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  points: readonly string[];
}

export const CAREER: readonly CareerEntry[] = [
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
] as const;

export const SKILLS: Readonly<Record<string, readonly string[]>> = {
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
} as const;

export const LANGUAGES = [
  { name: "Ukrainisch", level: "Muttersprache", steps: 6 },
  { name: "Russisch", level: "C2", steps: 6 },
  { name: "Deutsch", level: "B2", steps: 4 },
  { name: "Englisch", level: "B1", steps: 3 },
  { name: "Bulgarisch", level: "B1", steps: 3 },
] as const;
