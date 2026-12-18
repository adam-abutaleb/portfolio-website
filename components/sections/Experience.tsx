import { Timeline, type TimelineItem } from "@/components/Timeline";
import { content } from "@/content";

export function Experience() {
  const items: TimelineItem[] = content.experience.map((entry) => ({
    title: entry.role,
    subtitle: entry.org,
    dateRange: `${entry.start} to ${entry.end}`,
    bullets: entry.bullets,
  }));

  return <Timeline items={items} />;
}
