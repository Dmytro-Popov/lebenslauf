import { useEffect, useRef, useState } from "react";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Express",
  "REST API",
  "MongoDB",
  "MySQL",
  "GenAI / MCP",
  "WordPress",
];

/**
 * Тонкая React-обёртка: монтирует ванильную Three.js-сцену в контейнер.
 * Вся 3D-логика живёт в src/three/* и не зависит от React.
 */
export function SkillSphere({ onSkillClick }: { onSkillClick?: (skill: string) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let scene: { dispose: () => void } | null = null;

    void import("@/three/SphereScene").then(({ SphereScene }) => {
      if (disposed) return;
      scene = new SphereScene({
        container,
        skills: SKILLS,
        onSkillClick: (skill) => {
          setActive(skill);
          onSkillClick?.(skill);
        },
      });
    });

    return () => {
      disposed = true;
      scene?.dispose();
    };
  }, [onSkillClick]);

  return (
    <div className="relative flex w-full min-w-0 flex-col items-center">
      <div
        ref={containerRef}
        aria-hidden
        className="mx-auto aspect-square w-full max-w-[420px] md:max-w-[580px] lg:max-w-[720px]"
      />
      <p className="mt-2 min-h-6 text-center text-sm text-muted-foreground" aria-live="polite">
        {active ? active : "Technologien, mit denen ich arbeite"}
      </p>
    </div>
  );
}
