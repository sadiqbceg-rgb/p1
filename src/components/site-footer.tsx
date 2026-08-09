import { socialIcons } from "@/components/icons";
import { navItems } from "@/data/navigation";
import { site, socials } from "@/data/site";

export function SiteFooter() {
  const footerSocials = socials.filter((social) => social.inFooter);

  return (
    <footer className="bg-graphite-card">
      <div className="container-page py-56">
        <div className="flex flex-col gap-40 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-body-lg font-w480 text-ivory-text">
              {site.name}
            </p>
            <p className="mt-4 text-body-sm text-ash-text">
              {site.professionalTitle}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="-my-8 flex flex-wrap gap-x-24">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-body-sm text-ash-text transition-colors duration-200 hover:text-ivory-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-12">
            {footerSocials.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-button text-ash-text hover:text-ivory-text"
                  >
                    {Icon ? <Icon className="h-20 w-20" /> : null}
                    <span className="sr-only">
                      {social.label} (opens in a new tab)
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Disclaimer strip — minimal visual weight, per DESIGN.md. */}
        <div className="rule mt-40" />
        <p className="mt-24 text-caption text-ash-text">{site.copyright}</p>
      </div>
    </footer>
  );
}
