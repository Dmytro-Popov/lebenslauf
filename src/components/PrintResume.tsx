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

function formatCleanUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function PrintCareerSection({ title, entries, className = "mb-3.5" }: PrintCareerSectionProps) {
  return (
    <section className={className}>
      <h2 className="print-section-title">{title}</h2>
      <div className="space-y-2.5">
        {entries.map((item) => (
          <article key={item.role + item.period} className="print-avoid-break">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[9.5pt] font-bold text-[#111827]">{item.role}</h3>
              <span className="shrink-0 text-[8.5pt] tabular-nums text-[#374151]">
                {item.period}
              </span>
            </div>
            <p className="text-[8.5pt] italic text-[#374151]">
              {item.company}, {item.location}
            </p>
            {item.points && item.points.length > 0 && (
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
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
  return (
    <div className="print-resume hidden text-[9pt] leading-[1.38] text-[#1f2937] print:block">
      <header className="print-avoid-break mb-3.5 flex items-start justify-between gap-6 border-b border-[#d4d4d8] pb-3">
        <div className="min-w-0">
          <h1 className="text-[19pt] leading-[1.12] font-bold tracking-tight text-[#111827]">
            {PROFILE.name}
          </h1>
          <p className="mt-0.5 text-[9.5pt] font-semibold text-[#b53a1b]">{PROFILE.tagline}</p>
          <p className="text-[8.5pt] text-[#374151]">{PROFILE.qualification}</p>
          <p className="mt-1 text-[8.5pt] font-medium text-[#1f5c47]">
            {PROFILE.status} · {PROFILE.statusMeta}
          </p>
        </div>

        <div className="shrink-0 text-right text-[8.5pt] leading-[1.45] text-[#374151]">
          <p>{PROFILE.location}</p>
          <p>
            <a href={`mailto:${PROFILE.email}`} className="text-[#374151] no-underline">
              {PROFILE.email}
            </a>
          </p>
          <p>
            <a href={PROFILE.githubUrl} className="print-link">
              {formatCleanUrl(PROFILE.githubUrl)}
            </a>
          </p>
          <p>
            <a href={PROFILE.linkedinUrl} className="print-link">
              {formatCleanUrl(PROFILE.linkedinUrl)}
            </a>
          </p>
        </div>
      </header>

      <section className="print-avoid-break mb-3.5">
        <h2 className="print-section-title">Kurzprofil</h2>
        <p>{ABOUT_TEXT}</p>
      </section>

      <section className="print-avoid-break mb-3.5">
        <h2 className="print-section-title">Technische Kenntnisse</h2>
        <div className="grid grid-cols-[135px_1fr] gap-x-3 gap-y-1">
          {Object.entries(SKILLS).map(([group, items]) => (
            <Fragment key={group}>
              <div className="font-semibold text-[#111827]">{group}:</div>
              <div>{items.join(", ")}</div>
            </Fragment>
          ))}
        </div>
      </section>

      <PrintCareerSection title="Praxiserfahrung" entries={EXPERIENCE} className="mb-3.5" />

      <section className="mb-3.5">
        <h2 className="print-section-title">Ausgewählte Projekte</h2>
        <div className="space-y-2.5">
          {FEATURED_PROJECTS.map((project) => (
            <article key={project.id} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[9.5pt] font-bold text-[#111827]">
                  {project.title}
                  {project.id === "dkompass" && (
                    <span className="font-normal text-[#374151]">
                      {" "}
                      – KI-Web-App für deutsche Bürokratie
                    </span>
                  )}
                </h3>
                <span className="shrink-0 text-[8.5pt] tabular-nums text-[#374151]">
                  {project.meta}
                </span>
              </div>
              <div className="mt-0.5 space-y-0.5 text-[8.5pt]">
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
                        {formatCleanUrl(project.href)}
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
                        {formatCleanUrl(repo.href)}
                      </a>
                    </Fragment>
                  ))}
                </p>
                <p>
                  <strong className="font-semibold text-[#111827]">Stack:</strong>{" "}
                  {project.tags.join(", ")}
                </p>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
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
        className="mb-3.5"
      />

      <section className="print-avoid-break mb-3.5">
        <h2 className="print-section-title">Zertifikate</h2>
        <ul className="space-y-1">
          {CERTIFICATES.map((cert) => (
            <li key={cert.title} className="flex items-baseline justify-between gap-4">
              <span>{cert.title}</span>
              <span className="shrink-0 text-[8.5pt] tabular-nums text-[#374151]">{cert.date}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="print-avoid-break mb-3.5">
        <h2 className="print-section-title">Sprachen</h2>
        <p>
          {LANGUAGES.map((lang) =>
            lang.note
              ? `${lang.name} (${lang.level} – ${lang.note})`
              : `${lang.name} (${lang.level})`,
          ).join(", ")}
        </p>
      </section>

      <section>
        <h2 className="print-section-title">Weiterer Werdegang</h2>
        <div className="space-y-2">
          {PREVIOUS_CAREER.map((item) => (
            <article key={item.title + item.period} className="print-avoid-break">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-[9.5pt] font-bold text-[#111827]">{item.title}</h3>
                <span className="shrink-0 text-[8.5pt] tabular-nums text-[#374151]">
                  {item.period}
                </span>
              </div>
              <p className="text-[8.5pt] italic text-[#374151]">{item.place}</p>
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
