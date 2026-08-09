/**
 * A single, self-contained icon set.
 *
 * DESIGN.md specifies "minimal line/glyph style in Ivory" — so every glyph
 * here shares one geometry: 24×24 viewBox, 1.5 stroke, round caps, no fills.
 * Keeping them local avoids pulling in an icon library for ~10 shapes and
 * guarantees no second icon style can drift in later.
 *
 * Icons are decorative by default (aria-hidden). Pass a `title` only when an
 * icon carries meaning that no adjacent text conveys.
 */

type IconProps = React.SVGProps<SVGSVGElement> & { title?: string };

function Glyph({ title, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export const ArrowUpRight = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Glyph>
);

export const ArrowDown = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </Glyph>
);

export const Menu = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </Glyph>
);

export const Close = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M6 6 18 18" />
    <path d="M18 6 6 18" />
  </Glyph>
);

export const Mail = (props: IconProps) => (
  <Glyph {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Glyph>
);

export const Document = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
  </Glyph>
);

export const Code = (props: IconProps) => (
  <Glyph {...props}>
    <path d="m9 17-5-5 5-5" />
    <path d="m15 7 5 5-5 5" />
  </Glyph>
);

export const Play = (props: IconProps) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="m10 8.5 5 3.5-5 3.5z" />
  </Glyph>
);

export const Download = (props: IconProps) => (
  <Glyph {...props}>
    <path d="M12 4v11" />
    <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
    <path d="M5 19h14" />
  </Glyph>
);

export const Certificate = (props: IconProps) => (
  <Glyph {...props}>
    <circle cx="12" cy="9" r="5" />
    <path d="m8.5 13-1 7 4.5-2.5 4.5 2.5-1-7" />
  </Glyph>
);

export const Cap = (props: IconProps) => (
  <Glyph {...props}>
    <path d="m2.5 8.5 9.5-4 9.5 4-9.5 4z" />
    <path d="M6.5 10.5v5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-5" />
  </Glyph>
);

/**
 * Brand marks. These are paths for third-party logos, so they are solid
 * fills rather than strokes — the one deliberate exception to the stroke rule.
 */
function BrandGlyph({ title, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export const GitHub = (props: IconProps) => (
  <BrandGlyph {...props}>
    <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49l-.01-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 2.5-.34c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9l-.01 2.82c0 .27.18.6.69.49A10.06 10.06 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
  </BrandGlyph>
);

export const LinkedIn = (props: IconProps) => (
  <BrandGlyph {...props}>
    <path d="M6.94 5.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.3 8.98h3.29V21H3.3zM13.6 8.75c-1.72 0-2.63.9-3.06 1.6h-.05V8.98H7.32c.04.93 0 12.02 0 12.02h3.17v-6.72c0-.29.02-.57.1-.78.24-.57.75-1.16 1.63-1.16 1.15 0 1.61.87 1.61 2.15V21h3.17v-6.87c0-2.93-1.56-4.38-3.4-4.38Z" />
  </BrandGlyph>
);

export const Twitter = (props: IconProps) => (
  <BrandGlyph {...props}>
    <path d="M17.53 3h3.17l-6.93 7.92L21.5 21h-5.9l-4.62-6.04L5.7 21H2.53l7.41-8.47L2.5 3h6.05l4.18 5.52ZM16.4 19.1h1.76L7.7 4.8H5.81Z" />
  </BrandGlyph>
);

export const Instagram = (props: IconProps) => (
  <BrandGlyph {...props}>
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.98c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.18.4-.55.22-.94.47-1.35.88-.41.41-.66.8-.88 1.35-.16.42-.35 1.04-.4 2.18-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.14.24 1.76.4 2.18.22.55.47.94.88 1.35.41.41.8.66 1.35.88.42.16 1.04.35 2.18.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.18-.4.55-.22.94-.47 1.35-.88.41-.41.66-.8.88-1.35.16-.42.35-1.04.4-2.18.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.14-.24-1.76-.4-2.18a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.42-.16-1.04-.35-2.18-.4-1.24-.06-1.59-.07-4.74-.07Zm0 3.37a4.49 4.49 0 1 1 0 8.98 4.49 4.49 0 0 1 0-8.98Zm0 7.4a2.91 2.91 0 1 0 0-5.82 2.91 2.91 0 0 0 0 5.82Zm5.72-7.6a1.05 1.05 0 1 1-2.1 0 1.05 1.05 0 0 1 2.1 0Z" />
  </BrandGlyph>
);

/** Maps a social label from data/site.ts to its mark. */
export const socialIcons: Record<
  string,
  (props: IconProps) => React.ReactElement
> = {
  GitHub,
  LinkedIn,
  Twitter,
  Instagram,
};
