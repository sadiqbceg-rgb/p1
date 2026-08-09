import { ArrowDown, Download } from "@/components/icons";
import { site } from "@/data/site";

/**
 * Full-bleed opening statement.
 *
 * DESIGN.md calls for a full-bleed photographic hero. No photography ships
 * with this project and adding stock imagery was explicitly ruled out, so the
 * atmosphere is rendered from palette-bound gradients (see `.atmosphere` in
 * globals.css) — the same cinematic blue-hour read, no invented assets.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="atmosphere" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      {/* Settles the canvas back to onyx at the fold so the next section
          joins without a seam. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-128 bg-gradient-to-b from-transparent to-onyx-canvas"
      />

      <div className="container-page relative">
        {/* Symmetric block padding keeps the stack optically centred once the
            72px header is accounted for. */}
        <div className="flex max-w-[760px] flex-col items-start py-112">
          <p className="eyebrow">
            <span
              aria-hidden="true"
              className="inline-block h-8 w-8 rounded-3xl bg-ivory-text"
            />
            {site.availability}
          </p>

          <h1
            id="hero-heading"
            className="mt-24 text-heading font-w480 tracking-[0.01em] md:text-heading-lg lg:text-display"
          >
            Hi, I&apos;m {site.name}
          </h1>

          <p className="mt-24 text-body-lg font-w480 text-ivory-text md:text-subheading">
            {site.role}
          </p>

          <p className="mt-20 max-w-[560px] text-body text-ash-text md:text-body-lg">
            {site.intro}
          </p>

          <div className="mt-40 flex w-full flex-col gap-12 sm:w-auto sm:flex-row sm:items-center">
            <a href="#projects" className="btn btn-primary">
              View My Work
              <ArrowDown className="h-16 w-16" />
            </a>

            {/* Rendered only when a resume URL is configured — see data/site.ts. */}
            {site.resumeUrl ? (
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Download className="h-16 w-16" />
                Download Resume
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <a href="#contact" className="btn btn-ghost">
                Get in Touch
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
