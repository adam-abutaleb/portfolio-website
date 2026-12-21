import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { content } from "@/content";

const pageTitle = `${content.site.name} | ${content.site.tagline}`;
const pageDescription = `${content.site.tagline}. ${content.site.status.text}.`;

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    siteName: content.site.name,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderTagline(
  tagline: string,
  highlights: string[] = [],
): ReactNode[] {
  const terms = highlights.filter((term) => term.length > 0);
  if (terms.length === 0) return [tagline];
  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`);
  return tagline.split(pattern).map((part, index) =>
    terms.includes(part) ? (
      <em key={index} className="text-accent italic">
        {part}
      </em>
    ) : (
      part
    ),
  );
}

const linkClass =
  "font-sans text-text decoration-accent hover:text-accent focus-visible:outline-accent inline-flex min-h-11 items-center gap-1.5 rounded text-base whitespace-nowrap sm:text-lg underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";

function ExternalLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
    >
      {label}
      <span aria-hidden="true">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Landing() {
  const { name, tagline, eyebrow, highlights, resumePath, github, linkedin } =
    content.site;

  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex min-h-dvh flex-col justify-center px-6 py-12 focus:outline-none sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {eyebrow ? (
          <p className="text-accent-soft mb-3 text-lg italic sm:mb-4">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-text text-[4rem] leading-[0.88] tracking-[-0.045em] sm:text-[7rem] lg:text-[9rem] xl:text-[11rem]">
          {name}
        </h1>
        <p className="text-muted mt-4 max-w-3xl text-xl leading-snug sm:mt-6 sm:text-3xl sm:leading-normal">
          {renderTagline(tagline, highlights)}
        </p>
        <nav aria-label="Primary choices" className="mt-8 sm:mt-10">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-10">
            <li>
              <Link href="/home" className={linkClass}>
                Continue on the site
                <span aria-hidden="true">↓</span>
              </Link>
            </li>
            <li>
              <ExternalLink href={resumePath} label="Resume" />
            </li>
            <li>
              <ExternalLink href={github} label="GitHub" />
            </li>
            <li>
              <ExternalLink href={linkedin} label="LinkedIn" />
            </li>
          </ul>
        </nav>
        <StatusBadge className="mt-6 sm:absolute sm:right-10 sm:bottom-24 sm:mt-0 lg:right-16" />
      </div>
    </main>
  );
}
