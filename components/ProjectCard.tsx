import type { Project } from "@/content/schema";

const linkClass =
  "text-accent focus-visible:outline-accent rounded font-sans text-base underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="group grid gap-x-10 gap-y-4 py-10 md:grid-cols-[9rem_1fr] md:py-12">
      <div className="label text-muted flex items-baseline gap-4 md:block md:space-y-3">
        <p>
          <span aria-hidden="true">({pad(index + 1)})</span>
          <span className="sr-only">Project {index + 1}</span>
        </p>
        <p>{project.year}</p>
      </div>
      <div>
        <h3 className="font-display text-text group-hover:text-accent group-focus-within:text-accent text-[clamp(2rem,5vw,3.5rem)] transition-colors">
          {project.title}
          <span
            aria-hidden="true"
            className="ml-3 text-[0.6em] opacity-0 transition-colors group-focus-within:opacity-100 group-hover:opacity-100"
          >
            ↗
          </span>
        </h3>
        <ul className="label text-muted mt-4 flex flex-wrap gap-y-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border-muted/40 px-3 not-first:border-l first:pl-0"
            >
              {tag}
            </li>
          ))}
        </ul>
        <p className="text-text mt-5 max-w-2xl text-lg leading-8">
          {project.outcome}
        </p>
        {project.facts && project.facts.length > 0 ? (
          <dl className="border-muted/30 mt-6 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t pt-5 md:grid-cols-4">
            {project.facts.map(({ label, value }) => (
              <div key={label} className="min-w-0">
                <dt className="label text-muted">{label}</dt>
                <dd className="text-text mt-2 font-mono text-base break-words">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            View on GitHub<span className="sr-only">: {project.title}</span>
            <span aria-hidden="true"> ↗</span>
          </a>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              View demo<span className="sr-only">: {project.title}</span>
              <span aria-hidden="true"> ↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
