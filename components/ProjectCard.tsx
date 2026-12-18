import type { Project } from "@/content/schema";

const linkClass =
  "text-accent focus-visible:outline-accent rounded text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-surface border-water-deep/20 flex h-full flex-col rounded-lg border p-5">
      <h3 className="font-display text-text text-xl font-semibold">
        {project.title}
      </h3>
      <p className="text-muted mt-3 flex-1 leading-7">{project.outcome}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="bg-water/30 text-text rounded-full px-3 py-1 text-xs font-medium"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-4">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Repo<span className="sr-only">: {project.title}</span>
        </a>
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Demo<span className="sr-only">: {project.title}</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
