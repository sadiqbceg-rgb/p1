"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

type RevealProps = {
  children: React.ReactNode;
  /** Stagger offset in ms. Kept small (≤ 240ms) so the last item never lags. */
  delay?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Fade + 12px rise, played once on viewport entry.
 *
 * Uses IntersectionObserver rather than a scroll library — it costs nothing,
 * and disconnects itself after firing. Content is visible by default in the
 * markup (`.no-js .reveal` and the reduced-motion query both un-hide it), so
 * crawlers and users with JS disabled or motion reduced never see blank space.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Under reduced motion the stylesheet already renders `.reveal` at full
    // opacity regardless of `data-revealed`, so there is nothing to observe
    // and no state to set — just skip the observer entirely.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={["reveal", className].filter(Boolean).join(" ")}
      data-revealed={revealed ? "true" : "false"}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
