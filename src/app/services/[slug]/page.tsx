import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CountryTabs } from "@/components/ui/CountryTabs";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SoftwareStrip } from "@/components/ui/SoftwareStrip";
import { routes } from "@/content/navigation";
import {
  getServiceBySlug,
  serviceCategories,
  services,
  type ServicePrice,
} from "@/content/services";
import { serviceDetail } from "@/content/services-page";
import { site } from "@/content/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const spacing = "py-16 md:py-24";

const breadcrumbs = [{ label: "Services", href: routes.services }] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

function formatPrice(price: ServicePrice) {
  const amount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: price.currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(price.amount);

  return `${price.from ? "From " : ""}${amount} ${price.currency} ${price.unit}`;
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedSlugs
    .map(getServiceBySlug)
    .filter((related) => related !== undefined);

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow={serviceCategories[service.category]}
        title={service.title}
        description={<p>{service.shortDescription}</p>}
        breadcrumbs={breadcrumbs}
      />

      <section aria-label={`${service.title} overview`} className={`bg-base-100 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12`}>
          <div className="space-y-5 text-base leading-relaxed text-base-content/85 md:text-lg">
            {service.longDescription.map((paragraph) =>
              paragraph ? <p key={paragraph}>{paragraph}</p> : null,
            )}
          </div>

          <aside
            aria-labelledby="service-price"
            className="rounded-box border border-base-300 bg-base-200 p-6"
          >
            <h2 id="service-price" className="font-display text-lg font-bold">
              {serviceDetail.pricing.title}
            </h2>
            <p className="mt-3 font-display text-2xl font-bold text-primary tabular-nums">
              {formatPrice(service.startingPrice)}
            </p>
            <p className="mt-3 leading-relaxed text-base-content/80">
              {serviceDetail.pricing.description}
            </p>
            <Link href={routes.pricing} className="btn btn-outline mt-5 rounded-full">
              {serviceDetail.pricing.linkLabel}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      <section aria-labelledby="service-tasks" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="service-tasks" {...serviceDetail.tasks} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {service.tasks.map((task) => (
              <li key={task} className="flex items-start gap-3 rounded-box border border-base-300 bg-base-100 p-4">
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="service-deliverables" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="service-deliverables"
            eyebrow={serviceDetail.deliverables.eyebrow}
            title={serviceDetail.deliverables.title}
            description={serviceDetail.deliverables.description}
          />
          <div
            role="region"
            aria-labelledby="service-deliverables"
            tabIndex={0}
            className="mt-8 overflow-x-auto rounded-box border border-base-300"
          >
            <table className="table">
              <caption className="sr-only">{serviceDetail.deliverables.title}</caption>
              <thead className="bg-base-200">
                <tr>
                  <th scope="col">{serviceDetail.deliverables.outputLabel}</th>
                  <th scope="col">{serviceDetail.deliverables.frequencyLabel}</th>
                </tr>
              </thead>
              <tbody>
                {service.deliverables.map(({ title, frequency }) => (
                  <tr key={title} className="hover:bg-base-200">
                    <th scope="row" className="font-medium">{title}</th>
                    <td className="capitalize">{frequency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="service-benefits" className={`bg-base-200 ${spacing}`}>
        <div className={`${container} grid gap-5 lg:grid-cols-2`}>
          <article className="rounded-box border border-base-300 bg-base-100 p-6">
            <SectionHeading id="service-benefits" title={serviceDetail.benefits.title} />
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed">
              {service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
          </article>

          <article className="rounded-box border border-base-300 bg-base-100 p-6">
            <SectionHeading title={serviceDetail.audience.title} />
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed">
              {service.whoItIsFor.map((audience) => <li key={audience}>{audience}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section aria-labelledby="service-market" className={`bg-base-100 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-2`}>
          <SectionHeading id="service-market" {...serviceDetail.market} />
          <CountryTabs countryNotes={service.countryNotes} />
        </div>
      </section>

      <section aria-labelledby="service-software" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="service-software" {...serviceDetail.software} />
          <div className="mt-6">
            <SoftwareStrip tools={service.software} label={`Software for ${service.title}`} />
          </div>
        </div>
      </section>

      <section aria-labelledby="service-process" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="service-process"
            eyebrow={serviceDetail.process.eyebrow}
            title={serviceDetail.process.title}
          />
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {serviceDetail.process.steps.map(({ title, body }, index) => (
              <li key={title} className="rounded-box border border-base-300 bg-base-200 p-6">
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-primary/10 font-bold text-primary tabular-nums"
                >
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqAccordion id="service-faq" items={service.faqs} />

      {relatedServices.length > 0 && (
        <section aria-labelledby="service-related" className={`bg-base-100 ${spacing}`}>
          <div className={container}>
            <SectionHeading id="service-related" {...serviceDetail.related} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related) => (
                <ServiceCard key={related.slug} service={related} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title={`Try ${service.title.toLowerCase()} on a defined assignment`}
        description={`Use ${site.trial.freeHours} free hours to review how we handle your records, document questions, and prepare the agreed output.`}
      />
    </main>
  );
}