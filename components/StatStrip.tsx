import { content } from "@/content";

export function StatStrip() {
  return (
    <dl className="border-muted/30 @container flex border-b">
      {content.site.stats.map(({ value, label }) => (
        <div
          key={label}
          className="border-muted/30 flex flex-auto flex-col-reverse justify-end gap-2 px-4 py-8 not-first:border-l first:pl-0 sm:px-6"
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
