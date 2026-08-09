import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, Download, Mail, socialIcons } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { contactCopy, site, socials } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-y bg-onyx-canvas"
    >
      <div className="container-page">
        <div className="grid gap-56 lg:grid-cols-12 lg:gap-40">
          <Reveal className="lg:col-span-5">
            <div>
              <p className="eyebrow">
                <span
                  aria-hidden="true"
                  className="h-px w-24 bg-slate-border/60"
                />
                Contact
              </p>

              <h2
                id="contact-heading"
                className="mt-16 text-heading-sm font-w480 md:text-heading lg:text-heading-lg"
              >
                {contactCopy.heading}
              </h2>

              <p className="mt-16 max-w-[520px] text-body text-ash-text md:text-body-lg">
                {contactCopy.body}
              </p>

              <a
                href={`mailto:${site.email}`}
                className="mt-32 inline-flex min-h-[44px] items-center gap-12 text-body-lg text-ivory-text underline decoration-slate-border underline-offset-4 transition-colors duration-200 hover:decoration-ivory-text"
              >
                <Mail className="h-20 w-20 shrink-0" />
                {site.email}
              </a>

              <ul className="mt-32 flex flex-wrap gap-12">
                {socials.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-button border border-mist-border/20 hover:border-mist-border/60"
                      >
                        {Icon ? (
                          <Icon className="h-20 w-20" />
                        ) : (
                          <ArrowUpRight className="h-20 w-20" />
                        )}
                        <span className="sr-only">
                          {social.label} (opens in a new tab)
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              {site.resumeUrl ? (
                <a
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost mt-32"
                >
                  <Download className="h-16 w-16" />
                  Download Resume
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7">
            <div className="card">
              <h3 className="text-subheading font-w480">Send a message</h3>
              <p className="mt-8 mb-24 text-body-sm text-ash-text">
                I&apos;ll get back to you at the address you leave below.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
