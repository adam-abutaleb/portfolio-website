import type { ReactNode } from "react";
import { SectionNav, sections } from "@/components/SectionNav";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Story } from "@/components/sections/Story";
import { content } from "@/content";

type SectionId = (typeof sections)[number]["id"];

const comingSoon = <p className="text-muted mt-4">Coming soon</p>;

const sectionBodies: Record<SectionId, ReactNode> = {
  story: <Story />,
  projects: <Projects />,
  experience: <Experience />,
  education: <Education />,
  skills: <Skills />,
  connect: comingSoon,
};

export default function HomePage() {
  return (
    <>
      <header className="bg-surface/90 sticky top-0 z-40 backdrop-blur">
        <SectionNav />
      </header>
      <main id="main" className="mx-auto max-w-5xl px-4">
        {sections.map(({ id, label }) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-heading`}
            className="scroll-mt-16 py-16"
          >
            <h2
              id={`${id}-heading`}
              className="font-display text-text text-3xl font-semibold"
            >
              {label}
            </h2>
            {sectionBodies[id]}
          </section>
        ))}
      </main>
      <footer className="border-water-deep/20 border-t">
        <p className="text-muted mx-auto max-w-5xl px-4 py-6 text-sm">
          {content.site.name}
        </p>
      </footer>
    </>
  );
}
