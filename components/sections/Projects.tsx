import { ProjectCard } from "@/components/ProjectCard";
import { content } from "@/content";

export function Projects() {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
      {content.projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
