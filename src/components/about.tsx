import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { aboutParagraphs, positioning } from "@/data/about";

export function About() {
  return (
    <Section id="about" eyebrow="About" heading="A little about me">
      <div className="grid gap-56 lg:grid-cols-12 lg:gap-40">
        <Reveal className="lg:col-span-7">
          <div className="flex flex-col gap-24">
            {aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="text-body text-ash-text md:text-body-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        {/* Positioning reads as a stacked list rather than a card grid, so
            it stays a supporting column instead of competing with the prose. */}
        <div className="lg:col-span-5 lg:col-start-9">
          <ul className="flex flex-col gap-12">
            {positioning.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 60}>
                <div className="card">
                  <h3 className="text-subheading font-w480">{item.title}</h3>
                  <p className="mt-8 text-body text-ash-text">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
