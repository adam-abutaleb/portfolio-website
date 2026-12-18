import { content } from "@/content";

export const sections = [
  { id: "story", label: "Story" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "connect", label: "Connect" },
] as const;

const numerals = [
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
] as const;

export function roman(index: number): string {
  return numerals[index] ?? String(index + 1);
}

const baseLinkClass =
  "label tracking-[0.14em] focus-visible:outline-accent block rounded px-1 py-1 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-0";
const linkClass = `${baseLinkClass} text-muted hover:text-accent`;

export function SectionNav() {
  return (
    <nav aria-label="Sections" className="border-muted/20 border-b">
      <div className="mx-auto flex max-w-6xl [scrollbar-width:none] items-center gap-x-6 overflow-x-auto px-5 py-3 md:px-8">
        <a
          href="#main"
          className="font-display text-text focus-visible:outline-accent shrink-0 rounded text-xl tracking-tight whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {content.site.name}
        </a>
        <ul className="ml-auto flex shrink-0 items-center gap-x-3">
          {sections.map(({ id, label }, index) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass}>
                <span aria-hidden="true" className="text-accent mr-1.5">
                  {roman(index)}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={content.site.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseLinkClass} text-accent shrink-0 underline underline-offset-4`}
        >
          Résumé<span aria-hidden="true"> ↗</span>
        </a>
      </div>
    </nav>
  );
}
