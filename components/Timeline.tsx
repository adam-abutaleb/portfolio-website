export type TimelineItem = {
  title: string;
  subtitle: string;
  dateRange: string;
  bullets: string[];
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="border-muted/30 mt-10 space-y-12 border-l pl-6 md:pl-10">
      {items.map((item) => (
        <li key={`${item.title}-${item.subtitle}-${item.dateRange}`}>
          <p className="label text-muted">{item.dateRange}</p>
          <h3 className="font-display text-accent-soft mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">
            {item.title}
          </h3>
          <p className="text-text mt-2 font-sans">{item.subtitle}</p>
          <ul className="text-text marker:text-accent mt-5 max-w-2xl list-disc space-y-3 pl-5 text-lg leading-8">
            {item.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
