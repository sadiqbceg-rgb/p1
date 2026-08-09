import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { experience, experienceIntro } from "@/data/experience";

/**
 * Editorial timeline: a hairline spine on the left, period in the margin,
 * role and company as the anchor. No cards — the rule and the whitespace
 * carry the structure, which keeps this section quieter than Projects.
 */
export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      heading="Where I've worked"
      intro={experienceIntro}
      tone="card"
    >
      <ol className="flex flex-col">
        {experience.map((entry, index) => (
          <Reveal
            as="li"
            key={`${entry.company}-${entry.position}`}
            delay={index * 70}
          >
            <div className="grid gap-16 border-t border-slate-border/40 py-32 lg:grid-cols-12 lg:gap-40">
              <div className="lg:col-span-3">
                <p className="text-body-sm text-ash-text">{entry.period}</p>
              </div>

              <div className="lg:col-span-9">
                <h3 className="text-subheading font-w480 md:text-heading-sm">
                  {entry.position}
                </h3>
                <p className="mt-4 text-body-lg text-ash-text">
                  {entry.company}
                </p>
                <p className="mt-16 max-w-[640px] text-body text-ash-text">
                  {entry.description}
                </p>

                <ul className="mt-20 flex flex-wrap gap-8">
                  {entry.skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
