import type { SkillCategory } from "@/content/schema";

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function SkillTags({ categories }: { categories: SkillCategory[] }) {
  return (
    <div className="mt-6 space-y-8">
      {categories.map((group) => (
        <div key={group.category}>
          <h3 className="font-display text-text text-xl font-semibold">
            {group.category}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((skill) => {
              const sourceId = `skill-${slug(group.category)}-${slug(skill.name)}-source`;
              return (
                <li key={skill.name} className="group relative">
                  <span
                    tabIndex={0}
                    aria-describedby={sourceId}
                    className="bg-surface text-text border-water-deep/20 focus-visible:outline-accent group-hover:border-accent block cursor-default rounded-full border px-3 py-1 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {skill.name}
                  </span>
                  <span
                    id={sourceId}
                    role="tooltip"
                    className="bg-text text-surface absolute top-full left-0 z-10 mt-2 hidden rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap group-focus-within:block group-hover:block"
                  >
                    Learned from: {skill.learnedFrom}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
