import { ProjectCard } from "@/components/ProjectCard";
import { content } from "@/content";

export function Projects() {
  const total = content.projects.length;

  return (
    <div className="mt-10">
      {content.projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={index}
          total={total}
        />
      ))}
    </div>
  );
}
