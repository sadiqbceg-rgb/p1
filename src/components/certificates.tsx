import { ArrowUpRight, Certificate as CertificateIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Section } from "@/components/section";
import { certificates } from "@/data/certificates";

/**
 * Each row is a single link covering the whole credential, so the target is
 * large on touch and reads as one item to a screen reader. The accessible
 * name includes the issuing organisation, since "View credential" alone would
 * be ambiguous when repeated four times.
 */
export function Certificates() {
  return (
    <Section
      id="certificates"
      eyebrow="Certificates"
      heading="Certifications & credentials"
      tone="card"
    >
      <ul className="flex flex-col">
        {certificates.map((certificate, index) => (
          <Reveal as="li" key={certificate.credentialUrl} delay={index * 60}>
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid items-center gap-16 border-t border-slate-border/40 py-24 transition-colors duration-200 hover:bg-obsidian-button/40 md:grid-cols-12 md:gap-24 md:px-16"
            >
              <div className="flex items-center gap-16 md:col-span-7">
                <CertificateIcon className="h-24 w-24 shrink-0 text-ash-text" />
                <h3 className="text-body-lg font-w480 text-ivory-text">
                  {certificate.name}
                </h3>
              </div>

              <p className="text-body-sm text-ash-text md:col-span-3">
                {certificate.organization}
              </p>

              <div className="flex items-center justify-between gap-16 md:col-span-2 md:justify-end">
                <span className="text-body-sm text-ash-text">
                  {certificate.date}
                </span>
                <ArrowUpRight className="h-16 w-16 shrink-0 text-ash-text transition-colors duration-200 group-hover:text-ivory-text" />
              </div>

              <span className="sr-only">
                View credential from {certificate.organization} (opens in a new
                tab)
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
