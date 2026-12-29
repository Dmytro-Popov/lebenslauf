import { Fragment } from "react";
import {
  ABOUT_TEXT,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  FEATURED_PROJECTS,
  LANGUAGES,
  PREVIOUS_CAREER,
  PROFILE,
  SKILLS,
  type CareerEntry,
} from "@/data/portfolio";

interface PrintCareerSectionProps {
  title: string;
  entries: readonly CareerEntry[];
  className?: string;
}

function PrintCareerSection({ title, entries, className = "mb-4" }: PrintCareerSectionProps) {
  return (
    <section className={className}>
      <h2 className="print-section-title">{title}</h2>
      <div className="space-y-4">
        {entries.map((item) => (
          <article key={item.role + item.period} className="print-avoid-break">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[10pt] font-bold text-[#111827]">{item.role}</h3>
              <span className="shrink-0 text-[9.5pt] tabular-nums text-[#374151]">
                {item.period}
              </span>
            </div>
            <p className="italic text-[#374151]">
              {item.company}, {item.location}
            </p>
            {item.points && item.points.length > 0 && (
              <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function PrintResume() {
  const featuredProjects = FEATURED_PROJECTS.slice(0, 2);

  return (
    <div className="print-resume hidden text-[9.5pt] leading-[1.42] text-[#1f2937] print:block">
      <header className="mb-5">
        <h1 className="text-[22pt] leading-[1.15] font-bold tracking-tight text-[#111827]">
          {PROFILE.name}
        </h1>
        <p className="mt-1 text-[10.5pt] font-semibold text-[#111827]">
          {PROFILE.tagline} | {PROFILE.qualification}
        </p>
        <div className="mt-2.5 space-y-0.5 text-[9pt] text-[#374151]">
          <p>
            {PROFILE.location} ·{" "}
            <a href={`mailto:${PROFILE.email}`} className="text-[#374151] no-underline">
              {PROFILE.email}
            </a>
          </p>
          <p>
            GitHub:{" "}
            <a href={PROFILE.githubUrl} className="print-link">
              github.com/Dmytro-Popov
            </a>{" "}
            · LinkedIn:{" "}
            <a href={PROFILE.linkedinUrl} className="print-link">
              linkedin.com/in/dmytro-popov-dev
            </a>
          </p>
          <p>
            <strong className="font-semibold text-[#111827]">{PROFILE.status}</strong> ·{" "}
            {PROFILE.statusMeta}
          </p>
        </div>
      </header>

      <section className="print-avoid-break mb-4">
        <h2 className="print-section-title">Kurzprofil</h2>
        <p>{ABOUT_TEXT}</p>
      </section>

      <section className="print-avoid-break mb-4">
        <h2 className="print-section-title">Technische Kenntnisse</h2>
        <div className="grid grid-cols-[145px_1fr] gap-x-4 gap-y-1.5">
          {Object.entries(SKILLS).map(([group, items]) => (
            <Fragment key={group}>
              <div className="font-semibold text-[#111827]">{group}:</div>
              <div>{items.join(", ")}</div>
            </Fragment>
          ))}
        </div>
      </section>

      <PrintCareerSection title="Praxiserfahrung" entries={EXPERIENCE} className="mb-4" />

      <section className="print-avoid-break">
        <h2 className="print-section-title">Ausgewählte Projekte</h2>
        <div className="space-y-4">
          {featuredProjects.map((project) => (
            <article key={project.id} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[10pt] font-bold text-[#111827]">
                  {project.printTitle ?? project.title}
                </h3>
                <span className="shrink-0 text-[9.5pt] tabular-nums text-[#374151]">
                  {project.meta}
                </span>
              </div>
              <div className="mt-1.5 space-y-0.5">
                <p>
                  {project.role && (
                    <>
                      <strong className="font-semibold text-[#111827]">Rolle:</strong>{" "}
                      {project.role}
                      {project.href ? " · " : ""}
                    </>
                  )}
                  {project.href && (
                    <>
                      <strong className="font-semibold text-[#111827]">Live-Demo:</strong>{" "}
                      <a href={project.href} className="print-link">
                        {project.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                    </>
                  )}
                </p>
                <p>
                  <strong className="font-semibold text-[#111827]">GitHub:</strong>{" "}
                  {project.repos.map((repo, index) => (
                    <Fragment key={repo.href}>
                      {index > 0 && " · "}
                      <a href={repo.href} className="print-link">
                        {repo.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                    </Fragment>
                  ))}
                </p>
                <p>
                  <strong className="font-semibold text-[#111827]">Stack:</strong>{" "}
                  {project.tags.join(", ")}
                </p>
              </div>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
                {project.underTheHood.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <PrintCareerSection
        title="Ausbildung & Weiterbildung"
        entries={EDUCATION}
        className="print-page-break mb-5"
      />

      <section className="print-avoid-break mb-5">
        <h2 className="print-section-title">Zertifikate</h2>
        <ul className="space-y-1.5">
          {CERTIFICATES.map((cert) => (
            <li key={cert.title} className="flex items-baseline justify-between gap-4">
              <span>{cert.title}</span>
              <span className="shrink-0 tabular-nums text-[#374151]">{cert.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="print-avoid-break mb-5">
        <h2 className="print-section-title">Sprachen</h2>
        <p>
          {LANGUAGES.map((lang) =>
            lang.note
              ? `${lang.name} (${lang.level} – ${lang.note})`
              : `${lang.name} (${lang.level})`,
          ).join(", ")}
        </p>
      </section>

      <section className="print-avoid-break">
        <h2 className="print-section-title">Weiterer Werdegang</h2>
        <div className="space-y-3.5">
          {PREVIOUS_CAREER.map((item) => (
            <article key={item.title + item.period} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[10pt] font-bold text-[#111827]">{item.title}</h3>
                <span className="shrink-0 text-[9.5pt] tabular-nums text-[#374151]">
                  {item.period}
                </span>
              </div>
              <p className="italic text-[#374151]">{item.place}</p>
              {item.note && (
                <ul className="mt-1 list-disc pl-4">
                  <li>{item.note}</li>
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
