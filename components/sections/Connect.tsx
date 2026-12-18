import { CopyEmail } from "@/components/CopyEmail";
import { content } from "@/content";

const linkClass =
  "text-accent focus-visible:outline-accent rounded font-sans underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";

export function Connect() {
  const { email, linkedin, github, resumePath } = content.site;

  return (
    <div className="mt-10">
      <a
        href={`mailto:${email}`}
        className="font-display text-accent-soft focus-visible:outline-accent block rounded text-[clamp(1.5rem,5vw,3rem)] [overflow-wrap:anywhere] underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {email}
      </a>
      <div className="mt-3">
        <CopyEmail email={email} />
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg">
        <li>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            LinkedIn<span aria-hidden="true"> ↗</span>
          </a>
        </li>
        <li>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GitHub<span aria-hidden="true"> ↗</span>
          </a>
        </li>
        <li>
          <a href={resumePath} download className={linkClass}>
            Resume (PDF)<span aria-hidden="true"> ↓</span>
          </a>
        </li>
      </ul>
    </div>
  );
}
