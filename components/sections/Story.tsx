import { content } from "@/content";

export function Story() {
  const { paragraphs, targetRoles } = content.story;

  return (
    <div className="mt-6 max-w-prose space-y-4 leading-7">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-text">
          {paragraph}
        </p>
      ))}
      <div className="border-accent bg-water/30 rounded-md border-l-4 px-4 py-3">
        <p className="text-muted text-sm font-medium">Looking for</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {targetRoles.map((role) => (
            <li
              key={role}
              className="bg-surface text-text border-water-deep/20 rounded-full border px-3 py-1 text-sm font-medium"
            >
              {role}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
