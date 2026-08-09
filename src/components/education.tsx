import { Cap } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" heading="Academic background">
      <ul className="grid gap-24 lg:grid-cols-2">
        {education.map((entry, index) => (
          <Reveal as="li" key={entry.institution} delay={index * 70}>
            <div className="card h-full">
              <Cap className="h-24 w-24 text-ash-text" />

              <h3 className="mt-20 text-subheading font-w480 md:text-heading-sm">
                {entry.institution}
              </h3>
              <p className="mt-8 text-body text-ivory-text">{entry.degree}</p>

              <p className="mt-12 text-body-sm text-ash-text">
                {entry.period}
                <span aria-hidden="true"> · </span>
                {entry.location}
              </p>

              <p className="mt-20 text-body text-ash-text">
                {entry.description}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
