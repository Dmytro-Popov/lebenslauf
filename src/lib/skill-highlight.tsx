import { Fragment } from "react";

/** Maps sphere skill names to exact text / chip terms to highlight on destination tabs. */
export const SKILL_HIGHLIGHT_TERMS: Record<string, readonly string[]> = {
  HTML5: ["HTML5"],
  CSS3: ["CSS3"],
  JavaScript: ["JavaScript"],
  TypeScript: ["TypeScript"],
  React: ["React"],
  "Node.js": ["Node.js"],
  Express: ["Express"],
  "REST API": ["REST-APIs", "REST-API", "RESTful APIs", "REST API"],
  MongoDB: ["MongoDB"],
  MySQL: ["MySQL"],
  "GenAI / MCP": [
    "LLM-API-Integration (OpenAI, Anthropic, Google Gemini)",
    "LLM-API-Integration",
    "LLM-APIs",
    "LLM-API",
    "Model Context Protocol (MCP)",
    "OpenAI API",
    "OpenAI",
    "MCP",
    "Agentic Workflows",
  ],
  WordPress: ["WordPress"],
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function matchesSkillChip(chipText: string, skill: string | null): boolean {
  if (!skill) return false;
  const terms = SKILL_HIGHLIGHT_TERMS[skill];
  if (!terms || terms.length === 0) return false;
  const lower = chipText.toLowerCase();
  return terms.some((term) => lower.includes(term.toLowerCase()));
}

interface HighlightedTextProps {
  text: string;
  skill: string | null;
}

export function HighlightedText({ text, skill }: HighlightedTextProps) {
  if (!skill) return text;
  const terms = SKILL_HIGHLIGHT_TERMS[skill];
  if (!terms || terms.length === 0) return text;

  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(pattern);
  if (parts.length === 1) return text;

  return (
    <>
      {parts.map((part, index) => {
        if (index % 2 === 1) {
          return (
            <mark key={`${index}-${part}`} data-skill-highlight="true" className="skill-mark">
              {part}
            </mark>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
