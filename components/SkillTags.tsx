import type { SkillCategory } from "@/content/schema";

function slug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function SkillTags({ categories }: { categories: SkillCategory[] }) {
  return (
    <div className="mt-10 space-y-10">
      {categories.map((group) => (
        <div key={group.category}>
          <h3 className="label text-muted">{group.category}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {group.items.map((skill) => {
              const sourceId = `skill-${slug(group.category)}-${slug(skill.name)}-source`;
              return (
                <li key={skill.name} className="group relative">
                  <span
                    tabIndex={0}
                    aria-describedby={sourceId}
                    className="text-text border-muted/50 focus-visible:outline-accent group-focus-within:border-accent group-hover:border-accent block cursor-default rounded-sm border-b pb-0.5 text-lg focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {skill.name}
                  </span>
                  <span
                    id={sourceId}
                    role="tooltip"
                    className="bg-text text-surface absolute top-full left-0 z-10 mt-2 hidden w-max max-w-56 rounded-md px-3 py-1.5 font-sans text-xs font-medium group-focus-within:block group-hover:block"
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
