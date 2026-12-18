export type TimelineItem = {
  title: string;
  subtitle: string;
  dateRange: string;
  bullets: string[];
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="border-water-deep/30 mt-6 space-y-8 border-l-2 pl-6">
      {items.map((item) => (
        <li
          key={`${item.title}-${item.subtitle}-${item.dateRange}`}
          className="relative"
        >
          <span
            aria-hidden="true"
            className="bg-accent border-surface absolute top-1.5 -left-[2.1rem] size-3 rounded-full border-2"
          />
          <h3 className="font-display text-text text-xl font-semibold">
            {item.title}
          </h3>
          <p className="text-text mt-1">{item.subtitle}</p>
          <p className="text-muted mt-1 text-sm">{item.dateRange}</p>
          <ul className="text-text mt-3 list-disc space-y-2 pl-5 leading-7">
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
