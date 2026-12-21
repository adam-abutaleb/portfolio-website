import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SectionNav, roman, sections } from "@/components/SectionNav";
import { CapabilityStrip } from "@/components/CapabilityStrip";
import { Connect } from "@/components/sections/Connect";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Story } from "@/components/sections/Story";
import { StatStrip } from "@/components/StatStrip";
import { content } from "@/content";

const pageTitle = "Portfolio";
const pageDescription = content.story.paragraphs[0];

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/home" },
  openGraph: {
    title: `${pageTitle} | ${content.site.name}`,
    description: pageDescription,
    type: "website",
    siteName: content.site.name,
    url: "/home",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${content.site.name}`,
    description: pageDescription,
    images: ["/twitter-image"],
  },
};

type SectionId = (typeof sections)[number]["id"];

const sectionBodies: Record<SectionId, ReactNode> = {
  story: <Story />,
  projects: (
    <>
      <Projects />
      <CapabilityStrip />
    </>
  ),
  experience: <Experience />,
  education: <Education />,
  skills: <Skills />,
  connect: <Connect />,
};

export default function HomePage() {
  return (
    <>
      <header className="bg-water-deep/80 sticky top-0 z-40 backdrop-blur">
        <SectionNav />
      </header>
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-5xl px-5 focus:outline-none md:px-8"
      >
        <div className="pt-12 md:pt-16">
          <StatStrip />
        </div>
        {sections.map(({ id, label }, index) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-heading`}
            className="border-muted/30 scroll-mt-16 border-t py-20 first-of-type:border-t-0 md:py-28"
          >
            <p aria-hidden="true" className="label text-muted">
              {roman(index)}
            </p>
            <h2
              id={`${id}-heading`}
              className="font-display text-text mt-4 text-[clamp(3rem,9vw,6rem)] break-words"
            >
              {label}
            </h2>
            {sectionBodies[id]}
          </section>
        ))}
      </main>
      <footer className="border-muted/30 border-t">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-8 md:px-8">
          <p className="font-display text-muted text-lg">{content.site.name}</p>
          <a
            href="#main"
            className="text-accent focus-visible:outline-accent rounded font-sans text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Back to top<span aria-hidden="true"> ↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
