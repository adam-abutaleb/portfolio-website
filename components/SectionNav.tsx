export const sections = [
  { id: "story", label: "Story" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "connect", label: "Connect" },
] as const;

export function SectionNav() {
  return (
    <nav aria-label="Sections" className="border-water-deep/20 border-b">
      <ul className="mx-auto flex max-w-5xl gap-x-6 overflow-x-auto px-4 py-3">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="text-muted hover:text-accent focus-visible:outline-accent block rounded px-1 py-1 text-sm font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-0"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
