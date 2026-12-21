import { ProjectCard } from "@/components/ProjectCard";
import { content } from "@/content";

export function Projects() {
  return (
    <ol className="divide-muted/30 border-muted/30 mt-10 divide-y border-y">
      {content.projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard project={project} index={index} />
        </li>
      ))}
    </ol>
  );
}
