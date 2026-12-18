import type { Project } from "@/content/schema";

const linkClass =
  "text-accent focus-visible:outline-accent rounded font-sans text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  return (
    <article className="border-muted/30 border-t py-10 first:border-t-0 first:pt-0">
      <p className="label text-muted">
        {pad(index + 1)} / {pad(total)}
      </p>
      <h3 className="font-display text-accent-soft mt-4 text-[clamp(2rem,5vw,3.5rem)]">
        {project.title}
      </h3>
      <p className="text-text mt-5 max-w-2xl text-lg leading-8">
        {project.outcome}
      </p>
      <ul className="label text-muted mt-6 flex flex-wrap gap-y-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="border-muted/40 px-3 not-first:border-l first:pl-0"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-6">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Repo<span className="sr-only">: {project.title}</span>
          <span aria-hidden="true"> ↗</span>
        </a>
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Demo<span className="sr-only">: {project.title}</span>
            <span aria-hidden="true"> ↗</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}
