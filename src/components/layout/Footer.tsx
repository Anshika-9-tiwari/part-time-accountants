import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { industries } from "@/content/industries";
import {
  footerCompanyLinks,
  footerLegalLinks,
  industryHref,
  routes,
  serviceHref,
} from "@/content/navigation";
import { services } from "@/content/services";
import { site, type SocialPlatform } from "@/content/site";

const socialIcons = {
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  x: FaXTwitter,
  youtube: FaYoutube,
} satisfies Record<SocialPlatform, typeof FaLinkedinIn>;

const contactEmails = [
  { label: "Sales", address: site.contact.salesEmail },
  { label: "Support", address: site.contact.supportEmail },
];

export function Footer() {
  const displayBrand = site.brand.startsWith("[")
    ? "Part Time Accountant"
    : site.brand;

  const socialLinks = site.social.filter((item) => item.href.startsWith("https://"));
  const year = new Date().getFullYear();

  return (
    <footer data-theme="branddark" className="border-t border-base-300 bg-base-100 text-base-content">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-6 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 border-b border-gray-700 pb-10 md:grid-cols-2">
          <div>
            <Link href={routes.home} className="font-display text-xl font-bold">
              {displayBrand}
            </Link>
            <p className="mt-2 text-base-content/80">{site.tagline}</p>

            {socialLinks.length > 0 && (
              <ul aria-label="Social links" className="mt-4 flex flex-wrap gap-2">
                {socialLinks.map(({ platform, label, href }) => {
                  const Icon = socialIcons[platform];

                  return (
                    <li key={platform}>
                      <a href={href} className="btn btn-outline btn-sm btn-circle border border-gray-500" aria-label={label}>
                        <Icon size={15} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold">Newsletter</h2>
            <p id="newsletter-status" className="mt-2 text-sm text-base-content/75">
              Newsletter signup is coming soon.
            </p>
            <form
              aria-label="Newsletter signup"
              aria-describedby="newsletter-status"
              className="mt-3 flex flex-wrap items-end gap-2"
            >
              <label className="grid min-w-0 flex-1 basis-48 gap-2 text-sm">
                Email address
                <input
                  type="email"
                  name="email"
                  className="input w-full border border-white/20 p-3"
                  autoComplete="email"
                  disabled
                />
              </label>
              <button type="submit" className="btn btn-primary border border-white/20" disabled>
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-5">
          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="font-display font-semibold">Company</h2>
            <ul className="mt-3 space-y-2 text-sm text-base-content/80">
              {footerCompanyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:underline">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="font-display font-semibold">Services</h2>
            <ul className="mt-3 space-y-2 text-sm text-base-content/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={serviceHref(service.slug)} className="hover:underline">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-industries">
            <h2 id="footer-industries" className="font-display font-semibold">Industries</h2>
            <ul className="mt-3 space-y-2 text-sm text-base-content/80">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link href={industryHref(industry.slug)} className="hover:underline">
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display font-semibold">Countries</h2>
            <ul className="mt-3 space-y-2 text-sm text-base-content/80">
              {site.countriesServed.map((market) => (
                <li key={market.code}>{market.name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display font-semibold">Contact</h2>
            <address className="mt-3 space-y-2 text-sm text-base-content/80 not-italic">
              {contactEmails.map(({ label, address }) => (
                <p key={label}>
                  <span className="font-medium">{label}</span>{" "}
                  {address.includes("[") ? (
                    <Link href={routes.contact} className="underline underline-offset-2">
                      Contact form
                    </Link>
                  ) : (
                    <a href={`mailto:${address}`} className="break-all hover:underline">
                      {address}
                    </a>
                  )}
                </p>
              ))}

              {site.countriesServed
                .filter((market) => !market.phone.includes("["))
                .map((market) => (
                  <p key={market.code}>
                    {market.name}{" "}
                    <a
                      href={`tel:${market.phone.replace(/[^\d+]/g, "")}`}
                      className="hover:underline"
                    >
                      {market.phone}
                    </a>
                  </p>
                ))}

              {!site.contact.whatsApp.includes("[") && (
                <p>
                  WhatsApp{" "}
                  <a
                    href={`https://wa.me/${site.contact.whatsApp.replace(/\D/g, "")}`}
                    className="hover:underline"
                  >
                    {site.contact.whatsApp}
                  </a>
                </p>
              )}

              <p>
                {site.contact.officeAddress.startsWith("[")
                  ? site.deliveryCountry
                  : site.contact.officeAddress}
              </p>
              <p>
                {site.workingHours.days}, with at least{" "}
                {site.workingHours.minimumOverlapHours} hours of daily overlap
                with your business day.
              </p>
            </address>
          </div>
        </div>

        <div className="space-y-3 border-t border-base-300 pt-6 text-sm text-base-content/80">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>© {year} {displayBrand}</p>
            <nav aria-label="Legal">
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {footerLegalLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:underline">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <p>{site.legal.taxDisclaimer.replace("[BRAND NAME]", displayBrand)}</p>
          <p>{site.legal.trademarkNote}</p>
        </div>
      </div>
    </footer>
  );
}