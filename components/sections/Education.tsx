import { Timeline, type TimelineItem } from "@/components/Timeline";
import { content } from "@/content";

export function Education() {
  const items: TimelineItem[] = content.education.map((entry) => ({
    title: entry.degree,
    subtitle: entry.school,
    dateRange: `${entry.start} to ${entry.end}`,
    bullets: [
      `Courses: ${entry.courses.join(", ")}`,
      ...(entry.honors.length > 0
        ? [`Honors: ${entry.honors.join("; ")}`]
        : []),
    ],
  }));

  return <Timeline items={items} />;
}
