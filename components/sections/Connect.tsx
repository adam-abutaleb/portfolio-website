import { CopyEmail } from "@/components/CopyEmail";
import { content } from "@/content";

const linkClass =
  "text-accent focus-visible:outline-accent rounded font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4";

export function Connect() {
  const { email, linkedin, github, resumePath } = content.site;

  return (
    <ul className="mt-6 space-y-4">
      <li className="flex flex-wrap items-center gap-3">
        <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
          {email}
        </a>
        <CopyEmail email={email} />
      </li>
      <li>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          GitHub
        </a>
      </li>
      <li>
        <a href={resumePath} download className={linkClass}>
          Resume (PDF)
        </a>
      </li>
    </ul>
  );
}
