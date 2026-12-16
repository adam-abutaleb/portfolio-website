import { SectionNav, sections } from "@/components/SectionNav";
import { content } from "@/content";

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
            <p className="text-muted mt-4">Coming soon</p>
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
