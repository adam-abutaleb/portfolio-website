import { content } from "@/content";

export function Story() {
  const { paragraphs, targetRoles } = content.story;

  return (
    <div className="mt-10 max-w-xl space-y-6 text-xl leading-9 md:text-2xl md:leading-10">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-text">
          {paragraph}
        </p>
      ))}
      <div className="pt-4">
        <p className="label text-muted">Looking for</p>
        <ul className="text-accent mt-3 flex flex-wrap gap-x-8 gap-y-1 italic">
          {targetRoles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
