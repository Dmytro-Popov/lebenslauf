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
  type CareerEntry,
} from "@/data/portfolio";

interface PrintCareerSectionProps {
  title: string;
  entries: readonly CareerEntry[];
}

function PrintCareerSection({ title, entries }: PrintCareerSectionProps) {
  return (
    <section>
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      <div className="mt-2 divide-y divide-border rounded-xl border border-border px-4">
        {entries.map((item) => (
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
              {item.points && item.points.length > 0 && (
                <ul className="mt-1.5 space-y-0.5 text-xs text-muted-foreground">
                  {item.points.map((point) => (
                    <li key={point}>– {point}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PrintResume() {
  return (
    <div className="hidden space-y-4 print:block">
      <section className="print-avoid-break">
        <h2 className="text-base font-semibold tracking-tight">Kurzprofil</h2>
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

      <section className="print-avoid-break">
        <h2 className="text-base font-semibold tracking-tight">Technische Kenntnisse</h2>
        <div className="mt-1.5 grid grid-cols-2 gap-2.5 text-xs">
          {Object.entries(SKILLS).map(([group, items]) => (
            <div key={group}>
              <h3 className="font-semibold text-foreground">{group}</h3>
              <p className="mt-0.5 text-muted-foreground">{items.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <PrintCareerSection title="Praxiserfahrung" entries={EXPERIENCE} />

      <section>
        <h2 className="text-base font-semibold tracking-tight">Ausgewählte Projekte</h2>
        <div className="mt-2 space-y-2.5">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="print-avoid-break rounded-xl border border-border p-3"
            >
              <h3 className="text-sm font-semibold">
                {project.title}{" "}
                <span className="text-xs font-normal text-muted-foreground">· {project.meta}</span>
              </h3>
              {project.role && (
                <p className="mt-0.5 text-xs font-medium text-foreground/80">
                  Rolle: {project.role}
                </p>
              )}
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                {project.underTheHood.points.map((point) => (
                  <li key={point}>– {point}</li>
                ))}
              </ul>
              <p className="mt-1 text-xs text-muted-foreground">{project.tags.join(" · ")}</p>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs">
                {project.href && <a href={project.href}>Live</a>}
                {project.repos.map((repo) => (
                  <a key={repo.href} href={repo.href}>
                    {project.repos.length > 1 ? `GitHub (${repo.label})` : repo.label}
                  </a>
                ))}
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
                <span className="text-xs font-normal text-muted-foreground">· {project.meta}</span>
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{project.tags.join(" · ")}</p>
              {project.href && (
                <div className="mt-1 text-xs">
                  <a href={project.href}>GitHub</a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <PrintCareerSection title="Ausbildung & Weiterbildung" entries={EDUCATION} />

      <section className="print-avoid-break">
        <h2 className="text-base font-semibold tracking-tight">Zertifikate</h2>
        <ul className="mt-1.5 space-y-1 text-xs text-muted-foreground">
          {CERTIFICATES.map((cert) => (
            <li key={cert.title} className="flex items-baseline justify-between gap-4">
              <span>{cert.title}</span>
              <span className="shrink-0 font-mono tabular-nums">{cert.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="print-avoid-break">
        <h2 className="text-base font-semibold tracking-tight">Sprachen</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          {LANGUAGES.map((lang) =>
            lang.note
              ? `${lang.name} (${lang.level}, ${lang.note})`
              : `${lang.name} (${lang.level})`,
          ).join(" · ")}
        </p>
      </section>

      <section className="print-avoid-break">
        <h2 className="text-base font-semibold tracking-tight">Weiterer Werdegang</h2>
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
  );
}
