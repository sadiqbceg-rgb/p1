import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { skills, skillsIntro } from "@/data/skills";

/**
 * The source content supplies a flat list, so this renders as an indexed
 * editorial run rather than a wall of identical badges — the numbering gives
 * the eye somewhere to land without inventing categories.
 */
export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      heading="Skills & Technologies"
      intro={skillsIntro}
      tone="card"
    >
      <ul className="grid grid-cols-1 gap-x-40 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <Reveal as="li" key={skill} delay={Math.min(index, 8) * 30}>
            <div className="flex items-baseline gap-16 border-t border-slate-border/40 py-20">
              <span
                aria-hidden="true"
                className="text-caption font-w480 text-ash-text tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-body-lg font-w480 text-ivory-text">
                {skill}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
