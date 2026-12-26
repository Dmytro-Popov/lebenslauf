import { type CSSProperties, useState } from "react";
import { ChevronDownIcon, CodeIcon, ExternalArrowIcon, GithubIcon } from "@/components/Icons";
import type { FeaturedProject } from "@/data/portfolio";
import { HighlightedText, matchesSkillChip } from "@/lib/skill-highlight";

interface ProjectCardProps {
  project: FeaturedProject;
  highlightSkill?: string | null;
  className?: string;
  style?: CSSProperties;
}

export function ProjectCard({
  project,
  highlightSkill = null,
  className = "",
  style,
}: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const panelId = `project-details-${project.id}`;
  const hasMultipleRepos = project.repos.length > 1;
  const primaryHref = project.href ?? project.repos[0]?.href;

  return (
    <article
      className={`surface-raised overflow-hidden rounded-2xl ${className}`}
      style={style}
    >
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-primary">{project.meta}</p>
            {project.role && (
              <p className="mt-0.5 text-xs text-muted-foreground">Rolle: {project.role}</p>
            )}
          </div>

          <div className="no-print flex shrink-0 items-center gap-1.5">
            {hasMultipleRepos
              ? project.repos.map((repo) => (
                  <a
                    key={repo.href}
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${repo.label}-Quellcode von ${project.title} auf GitHub (öffnet in neuem Tab)`}
                    title={`GitHub (${repo.label})`}
                    className="btn-tactile inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap text-muted-foreground hover:text-foreground"
                  >
                    <GithubIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>{repo.label}</span>
                  </a>
                ))
              : project.repos.map((repo) => (
                  <a
                    key={repo.href}
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Quellcode von ${project.title} auf GitHub (öffnet in neuem Tab)`}
                    title="GitHub"
                    className="btn-tactile relative inline-flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground before:absolute before:-inset-0.5 before:content-[''] hover:text-foreground"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                ))}
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live ansehen (öffnet in neuem Tab)`}
                title="Live ansehen"
                className="btn-tactile relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground before:absolute before:-inset-0.5 before:content-['']"
              >
                <ExternalArrowIcon className="arrow-diag-nudge h-4 w-4 text-primary" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-[200px_1fr] sm:items-start md:grid-cols-[220px_1fr]">
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-xl border border-border bg-surface-recessed"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              className="project-preview-img aspect-[16/10] w-full object-cover object-top"
            />
          </a>

          <div className="min-w-0">
            <p className="max-w-[65ch] text-pretty text-sm leading-relaxed text-muted-foreground">
              <HighlightedText text={project.description} skill={highlightSkill} />
            </p>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => {
                const isHighlighted = matchesSkillChip(tag, highlightSkill);
                return (
                  <span
                    key={tag}
                    data-skill-highlight={isHighlighted ? "true" : undefined}
                    className={`tag-chip rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground ${
                      isHighlighted ? "skill-chip-highlight" : ""
                    }`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="no-print border-t border-border">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
          className="disclosure-trigger flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-5 py-2.5 text-xs font-medium text-muted-foreground sm:px-6"
        >
          <span className="inline-flex items-center gap-2">
            <CodeIcon className="h-3.5 w-3.5 text-primary" />
            <span>Technische Details</span>
          </span>
          <ChevronDownIcon className={`disclosure-chevron h-4 w-4 ${open ? "rotate-180" : ""}`} />
        </button>

        <div
          id={panelId}
          className="disclosure-grid"
          data-open={open ? "true" : "false"}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="disclosure-inner">
            <div className="space-y-4 px-5 pt-2 pb-5 sm:px-6 sm:pb-6">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {project.underTheHood.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 leading-relaxed text-muted-foreground/55 select-none"
                    >
                      –
                    </span>
                    <span className="leading-relaxed">
                      <HighlightedText text={point} skill={highlightSkill} />
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? undefined : -1}
                    className="btn-tactile inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                  >
                    <span>Live ansehen</span>
                    <ExternalArrowIcon className="arrow-diag-nudge h-3.5 w-3.5 text-primary" />
                    <span className="sr-only"> ({project.title}, öffnet in neuem Tab)</span>
                  </a>
                )}
                {project.repos.map((repo) => (
                  <a
                    key={repo.href}
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? undefined : -1}
                    className="btn-tactile inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                  >
                    <GithubIcon className="h-3.5 w-3.5 text-primary" />
                    <span>{hasMultipleRepos ? `GitHub (${repo.label})` : repo.label}</span>
                    <span className="sr-only"> ({project.title}, öffnet in neuem Tab)</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
