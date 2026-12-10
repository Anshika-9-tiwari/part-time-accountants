import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceDirectory } from "@/components/sections/ServiceDirectory";
import { CountryTabs } from "@/components/ui/CountryTabs";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SoftwareStrip } from "@/components/ui/SoftwareStrip";
import { faqs } from "@/content/faqs";
import { routes } from "@/content/navigation";
import { services } from "@/content/services";
import { servicesPage } from "@/content/services-page";

export const metadata: Metadata = servicesPage.metadata;

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const spacing = "py-16 md:py-24";

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow={servicesPage.hero.eyebrow}
        title={servicesPage.hero.title}
        description={<p>{servicesPage.hero.description}</p>}
        image={servicesPage.hero.image}
      />

      <section aria-labelledby="services-directory" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="services-directory"
            eyebrow={servicesPage.directory.eyebrow}
            title={servicesPage.directory.title}
            description={servicesPage.directory.description}
          />
          <div className="mt-8">
            <ServiceDirectory services={services} />
          </div>
        </div>
      </section>

      <section aria-labelledby="services-markets" className={`bg-base-200 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-2`}>
          <SectionHeading id="services-markets" {...servicesPage.markets} />
          <CountryTabs />
        </div>
      </section>

      <section aria-labelledby="services-software" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="services-software"
            eyebrow={servicesPage.software.eyebrow}
            title={servicesPage.software.title}
            description={servicesPage.software.description}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {servicesPage.software.groups.map(({ title, tools }) => (
              <section key={title} className="rounded-box border border-base-300 bg-base-200 p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <div className="mt-4">
                  <SoftwareStrip tools={tools} label={`${title} tools`} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-month" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="services-month"
            eyebrow={servicesPage.monthly.eyebrow}
            title={servicesPage.monthly.title}
            description={servicesPage.monthly.description}
          />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {servicesPage.monthly.weeks.map(({ label, title, body }) => (
              <li key={label} className="rounded-box border border-base-300 bg-base-100 p-6">
                <p className="font-semibold text-primary">{label}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="services-quality" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="services-quality"
            eyebrow={servicesPage.quality.eyebrow}
            title={servicesPage.quality.title}
            description={servicesPage.quality.description}
          />
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {servicesPage.quality.steps.map(({ title, body }) => (
              <li key={title} className="rounded-box border border-base-300 bg-base-200 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="services-pricing" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="services-pricing"
            eyebrow={servicesPage.pricing.eyebrow}
            title={servicesPage.pricing.title}
            description={servicesPage.pricing.description}
          />
          <Link href={routes.pricing} className="btn btn-primary mt-6 rounded-full">
            {servicesPage.pricing.linkLabel}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FaqAccordion id="services-faq" items={faqs.services} />
      <CtaBand {...servicesPage.cta} />
    </main>
  );
}