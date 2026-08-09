import { Reveal } from "@/components/reveal";

type SectionProps = {
  id: string;
  /** Small uppercase label above the heading. */
  eyebrow: string;
  heading: string;
  intro?: string;
  children: React.ReactNode;
  /** Graphite band, used to break up long runs of canvas. */
  tone?: "canvas" | "card";
  className?: string;
};

/**
 * The one section shell every content block uses, so vertical rhythm,
 * heading level and header composition can't drift between sections.
 *
 * Each section is a landmark labelled by its own heading, which gives
 * screen-reader users a usable region list for the whole page.
 */
export function Section({
  id,
  eyebrow,
  heading,
  intro,
  children,
  tone = "canvas",
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={[
        "section-y",
        tone === "card" ? "bg-graphite-card" : "bg-onyx-canvas",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="container-page">
        <Reveal>
          <header className="max-w-[720px]">
            <p className="eyebrow">
              <span
                aria-hidden="true"
                className="h-px w-24 bg-slate-border/60"
              />
              {eyebrow}
            </p>
            <h2
              id={headingId}
              className="mt-16 text-heading-sm font-w480 md:text-heading lg:text-heading-lg"
            >
              {heading}
            </h2>
            {intro ? (
              <p className="mt-16 text-body text-ash-text md:text-body-lg">
                {intro}
              </p>
            ) : null}
          </header>
        </Reveal>

        <div className="mt-40 lg:mt-56">{children}</div>
      </div>
    </section>
  );
}
