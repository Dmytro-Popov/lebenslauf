import type { CSSProperties } from "react";
import type { CareerEntry } from "@/data/portfolio";
import { HighlightedText } from "@/lib/skill-highlight";

interface CareerListProps {
  title: string;
  entries: readonly CareerEntry[];
  highlightSkill: string | null;
  className?: string;
  style?: CSSProperties;
}

export function CareerList({
  title,
  entries,
  highlightSkill,
  className = "",
  style,
}: CareerListProps) {
  return (
    <div className={`space-y-3 ${className}`} style={style}>
      <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">{title}</h2>
      <div className="surface-raised divide-y divide-border rounded-2xl">
        {entries.map((item) => (
          <article
            key={item.role + item.period}
            className="grid gap-3 p-5 sm:p-6 md:grid-cols-[150px_1fr] md:gap-5"
          >
            <div className="flex flex-col items-start gap-1">
              <div className="font-mono text-xs tabular-nums text-foreground">{item.period}</div>
              <div className="text-xs text-muted-foreground">{item.location}</div>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                {item.role}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-primary">{item.company}</p>
              {item.points && item.points.length > 0 && (
                <ul className="mt-3 max-w-[68ch] space-y-2 text-sm text-muted-foreground">
                  {item.points.map((point) => (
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
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
