import { content } from "@/content";

export function StatStrip() {
  return (
    <dl className="border-muted/30 @container grid grid-cols-2 border-b sm:grid-cols-4">
      {content.site.stats.map(({ value, label }) => (
        <div
          key={label}
          className="border-muted/30 flex flex-col-reverse justify-end gap-2 py-8 max-sm:even:border-l max-sm:even:pl-5 max-sm:nth-[n+3]:border-t sm:px-6 sm:not-first:border-l sm:first:pl-0"
        >
          <dt className="label text-muted">{label}</dt>
          <dd className="font-display text-text text-[clamp(1.5rem,10cqw,3.5rem)] leading-none tracking-tight sm:text-[clamp(1.75rem,calc(5.6cqw-12px),4rem)]">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
