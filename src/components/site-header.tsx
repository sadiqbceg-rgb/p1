"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Close, Menu } from "@/components/icons";
import { navCta, navItems } from "@/data/navigation";
import { site } from "@/data/site";

const SECTION_IDS = navItems.map((item) => item.href.replace("#", ""));

/**
 * Transparent over the hero, frosted graphite on scroll (DESIGN.md §
 * "Transparent Top Navigation Bar"). Nav items and the CTA are pills.
 *
 * The mobile panel is a proper dialog: Escape closes it, focus moves into
 * and back out of it, background scroll is locked, and the trigger reports
 * expanded state.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /* Frosted fill once the hero has started to leave. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section indicator. */
  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // The entry nearest the top of the viewport wins, so overlapping
        // sections don't cause the indicator to flicker between them.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Close on Escape and lock background scroll while the panel is open. */
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    // Move focus into the panel so the next Tab lands on a menu item.
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  /* Close the panel when the viewport grows past the mobile breakpoint. */
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const closePanel = useCallback(() => setOpen(false), []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        scrolled || open
          ? "border-b border-mist-border/10 bg-onyx-canvas/80 backdrop-blur-[20px]"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className="container-page">
        <div className="flex h-72 items-center justify-between gap-16">
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center rounded-nav text-body-lg font-w480 tracking-[0.01em] text-ivory-text"
          >
            {site.name}
            <span className="sr-only"> — back to top</span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-4">
              {navItems.map((item) => {
                const id = item.href.replace("#", "");
                const isActive = active === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={[
                        "inline-flex items-center rounded-nav px-20 py-12 text-body transition-colors duration-200",
                        isActive
                          ? "bg-obsidian-button text-ivory-text"
                          : "text-ash-text hover:text-ivory-text",
                      ].join(" ")}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <a href={navCta.href} className="btn btn-ghost">
              {navCta.label}
            </a>
          </div>

          {/* Mobile trigger — 48×48 target */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="-mr-12 inline-flex h-40 w-40 items-center justify-center rounded-nav p-8 text-ivory-text lg:hidden"
          >
            {open ? (
              <Close className="h-24 w-24" />
            ) : (
              <Menu className="h-24 w-24" />
            )}
            <span className="sr-only">
              {open ? "Close menu" : "Open menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {/* Full-height overlay rather than a dropdown — a panel only as tall as
          its items lets the page behind it show through under the last link.
          Background scroll is already locked while this is open.

          Height is set explicitly instead of with `bottom-0`: this header
          carries a backdrop-filter while the panel is open, and a
          backdrop-filter ancestor becomes the containing block for fixed
          descendants — so `bottom-0` would resolve against the 72px header
          and collapse the panel to nothing. A viewport-relative height is
          correct under either containing block. */}
      <div
        id="mobile-navigation"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-72 h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-mist-border/10 bg-onyx-canvas lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page py-24">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closePanel}
                    aria-current={isActive ? "true" : undefined}
                    className={[
                      "flex items-center rounded-nav px-20 py-16 text-body-lg transition-colors duration-200",
                      isActive
                        ? "bg-obsidian-button text-ivory-text"
                        : "text-ash-text",
                    ].join(" ")}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={navCta.href}
            onClick={closePanel}
            className="btn btn-ghost mt-24 w-full"
          >
            {navCta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
