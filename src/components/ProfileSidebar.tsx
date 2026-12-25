import { useEffect, useRef, useState } from "react";
import {
  BriefcaseIcon,
  CheckIcon,
  CopyIcon,
  ExternalArrowIcon,
  MailIcon,
  PrinterIcon,
} from "@/components/Icons";
import { PROFILE } from "@/data/portfolio";

interface ProfileSidebarProps {
  className?: string;
}

export function ProfileSidebar({ className = "" }: ProfileSidebarProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <aside
      data-intro-chrome="true"
      className={`surface-raised rounded-3xl p-6 lg:sticky lg:top-8 print:rounded-none print:border-0 print:border-b print:border-border print:p-0 print:pb-4 ${className}`}
    >
      {/* Pure typographic header (no avatar / monogram) */}
      <div>
        <h1 className="text-balance text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-[1.75rem]">
          {PROFILE.name}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-primary">{PROFILE.tagline}</p>
        <p className="mt-0.5 text-xs font-medium text-foreground/80">{PROFILE.qualification}</p>
        <p className="mt-1 text-xs text-muted-foreground">{PROFILE.location}</p>
      </div>

      {/* Short bio (screen only — About section covers it in print) */}
      <p className="no-print mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
        {PROFILE.bio}
      </p>

      {/* Core focus tags (screen only) */}
      <ul className="no-print mt-4 flex flex-wrap gap-1.5" aria-label="Schwerpunkte">
        {PROFILE.highlights.map((item) => (
          <li
            key={item}
            className="tag-chip rounded-lg px-2.5 py-1 text-xs font-medium text-foreground/90"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Availability status row */}
      <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground print:mt-3">
        <BriefcaseIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p>
          <span className="font-medium text-foreground">{PROFILE.status}</span>
          <br />
          <span>{PROFILE.statusMeta}</span>
        </p>
      </div>

      {/* Visible email for direct inspection/selection */}
      <p className="no-print mt-4 font-mono text-xs text-muted-foreground select-all">
        {PROFILE.email}
      </p>

      {/* Print-only clickable contact links */}
      <div className="hidden print:mt-3 print:flex print:flex-wrap print:gap-x-5 print:gap-y-1 print:text-xs print:text-muted-foreground">
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <a href={PROFILE.githubUrl}>github.com/Dmytro-Popov</a>
        <a href={PROFILE.linkedinUrl}>linkedin.com/in/dmytro-popov-dev</a>
      </div>

      {/* Contact actions */}
      <div className="no-print mt-3 flex flex-wrap items-center gap-2 sm:flex-nowrap">
        {/* Split Email + Copy pill */}
        <div className="split-accent-group inline-flex min-h-11 shrink-0 items-stretch rounded-full">
          <a
            href={`mailto:${PROFILE.email}`}
            className="split-accent-left inline-flex items-center gap-1.5 rounded-l-full pr-2.5 pl-3.5 text-xs font-semibold whitespace-nowrap"
          >
            <MailIcon className="h-3.5 w-3.5" />
            <span>E-Mail</span>
          </a>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            aria-label={copied ? "E-Mail kopiert" : "E-Mail-Adresse kopieren"}
            title={copied ? "Kopiert!" : `${PROFILE.email} kopieren`}
            className="split-accent-right inline-flex cursor-pointer items-center justify-center rounded-r-full pr-3 pl-2.5"
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
          </button>
        </div>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-tactile inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-medium whitespace-nowrap"
        >
          <span>GitHub</span>
          <ExternalArrowIcon className="h-3.5 w-3.5 text-primary" />
          <span className="sr-only"> (öffnet in neuem Tab)</span>
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-tactile inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full px-3 text-xs font-medium whitespace-nowrap"
        >
          <span>LinkedIn</span>
          <ExternalArrowIcon className="h-3.5 w-3.5 text-primary" />
          <span className="sr-only"> (öffnet in neuem Tab)</span>
        </a>

        <span className="sr-only" aria-live="polite">
          {copied ? `E-Mail-Adresse ${PROFILE.email} wurde in die Zwischenablage kopiert.` : ""}
        </span>
      </div>

      {/* Footer utility row: PDF print */}
      <div className="no-print mt-6 border-t border-border pt-4">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-tactile inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap"
        >
          <PrinterIcon className="h-3.5 w-3.5 text-primary" />
          <span>PDF drucken</span>
        </button>
      </div>
    </aside>
  );
}
