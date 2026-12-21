import { content } from "@/content";

const categories = ["Languages", "Tools"];

function capabilityNames(): string[] {
  const names = content.skills
    .filter(({ category }) => categories.includes(category))
    .flatMap(({ items }) => items.map(({ name }) => name));
  return Array.from(new Set(names));
}

function Run({ names, duplicate }: { names: string[]; duplicate?: boolean }) {
  return (
    <ul
      className={`capability-run label text-muted flex shrink-0 items-center whitespace-nowrap ${duplicate ? "capability-dup" : ""}`}
    >
      {names.map((name) => (
        <li key={name} className="flex items-center">
          <span>{name}</span>
          <span className="text-accent px-8">✳</span>
        </li>
      ))}
    </ul>
  );
}

export function CapabilityStrip() {
  const names = capabilityNames();

  return (
    <div
      aria-hidden="true"
      className="capability-strip border-muted/30 mt-16 h-14 overflow-hidden border-y py-4"
    >
      <div className="capability-track flex w-max">
        <Run names={names} />
        <Run names={names} duplicate />
      </div>
    </div>
  );
}
