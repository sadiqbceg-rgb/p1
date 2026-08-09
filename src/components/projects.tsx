"use client";

import { useMemo, useState } from "react";

import { ArrowUpRight, Code, Document, Play } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  PROJECT_CATEGORIES,
  projects,
  projectsIntro,
  type Project,
  type ProjectCategory,
  type ProjectLink,
} from "@/data/projects";
import { portfolioLinks } from "@/data/site";

const linkIcons = {
  demo: Play,
  code: Code,
  document: Document,
} as const;

function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return (
    <ul className="mt-24 flex flex-wrap gap-12">
      {links.map((link) => {
        const Icon = linkIcons[link.kind];
        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-chip"
            >
              <Icon className="h-16 w-16" />
              {link.label}
              <ArrowUpRight className="h-12 w-12" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function ProjectCard({
  project,
  variant,
}: {
  project: Project;
  variant: "featured" | "grid";
}) {
  const headingId = `project-${project.id}`;
  const isFeatured = variant === "featured";

  return (
    <article
      aria-labelledby={headingId}
      className="card card-interactive flex h-full flex-col"
    >
      <div className="flex items-center justify-between gap-12">
        <span className="tag">{project.category}</span>
        {isFeatured ? (
          <span className="text-caption font-w480 tracking-[0.08em] text-ash-text uppercase">
            Featured
          </span>
        ) : null}
      </div>

      <h3
        id={headingId}
        className={[
          "mt-20 font-w480",
          isFeatured ? "text-heading-sm" : "text-subheading",
        ].join(" ")}
      >
        {project.title}
      </h3>

      <p className="mt-12 text-body text-ash-text">{project.description}</p>

      {project.highlights ? (
        <ul className="mt-20 flex flex-col gap-8">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex gap-12 text-body-sm leading-normal text-ash-text"
            >
              <span
                aria-hidden="true"
                className="mt-8 h-4 w-4 shrink-0 rounded-3xl bg-slate-border"
              />
              {highlight}
            </li>
          ))}
        </ul>
      ) : null}

      {/* Pushes the metadata block to the card floor so cards in a row
          keep their link rows aligned regardless of copy length. */}
      <div className="mt-auto">
        <ul className="mt-24 flex flex-wrap gap-8">
          {project.technologies.map((technology) => (
            <li key={technology} className="tag">
              {technology}
            </li>
          ))}
        </ul>

        <ProjectLinks links={project.links} />
      </div>
    </article>
  );
}

export function Projects() {
  const [category, setCategory] = useState<ProjectCategory>("All");

  const { featured, rest, total } = useMemo(() => {
    const matches =
      category === "All"
        ? projects
        : projects.filter((project) => project.category === category);

    // The editorial split only makes sense on the unfiltered view; a filtered
    // result set renders as one uniform grid so nothing looks arbitrarily
    // promoted.
    if (category !== "All") {
      return { featured: [], rest: matches, total: matches.length };
    }

    return {
      featured: matches.filter((project) => project.featured),
      rest: matches.filter((project) => !project.featured),
      total: matches.length,
    };
  }, [category]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-y bg-onyx-canvas"
    >
      <div className="container-page">
        <Reveal>
          <header className="max-w-[720px]">
            <p className="eyebrow">
              <span
                aria-hidden="true"
                className="h-px w-24 bg-slate-border/60"
              />
              Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-16 text-heading-sm font-w480 md:text-heading lg:text-heading-lg"
            >
              Featured Projects
            </h2>
            <p className="mt-16 text-body text-ash-text md:text-body-lg">
              {projectsIntro}
            </p>
          </header>
        </Reveal>

        {/* Filter — plain buttons with pressed state rather than a tablist,
            because the panel content is a single list, not swapped panels. */}
        <Reveal>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-32 flex flex-wrap gap-8"
          >
            {PROJECT_CATEGORIES.map((option) => {
              const isActive = option === category;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategory(option)}
                  aria-pressed={isActive}
                  className={[
                    "rounded-tags border px-20 py-12 text-body-sm transition-colors duration-200",
                    isActive
                      ? "border-ivory-text bg-obsidian-button text-ivory-text"
                      : "border-mist-border/20 text-ash-text hover:border-mist-border/50 hover:text-ivory-text",
                  ].join(" ")}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </Reveal>

        <p aria-live="polite" className="sr-only">
          {total} {total === 1 ? "project" : "projects"} shown
          {category === "All" ? "" : ` in ${category}`}.
        </p>

        {featured.length > 0 ? (
          <div className="mt-40 grid gap-24 lg:grid-cols-2">
            {featured.map((project, index) => (
              <Reveal key={project.id} delay={index * 80} className="h-full">
                <ProjectCard project={project} variant="featured" />
              </Reveal>
            ))}
          </div>
        ) : null}

        {rest.length > 0 ? (
          <div className="mt-24 grid gap-24 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((project, index) => (
              <Reveal
                key={project.id}
                delay={Math.min(index, 5) * 60}
                className="h-full"
              >
                <ProjectCard project={project} variant="grid" />
              </Reveal>
            ))}
          </div>
        ) : null}

        <Reveal>
          <div className="mt-56 flex flex-col gap-16 border-t border-slate-border/40 pt-32 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-body text-ash-text">
              More work lives outside this page.
            </p>
            <div className="flex flex-col gap-12 sm:flex-row">
              <a
                href={portfolioLinks.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {portfolioLinks.github.label}
                <ArrowUpRight className="h-16 w-16" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={portfolioLinks.product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                {portfolioLinks.product.label}
                <ArrowUpRight className="h-16 w-16" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
