import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SoftwareStrip } from "@/components/ui/SoftwareStrip";
import {
  getIndustryBySlug,
  industries,
  industryScenarioLabel,
} from "@/content/industries";
import { industryDetail } from "@/content/industries-page";
import { routes } from "@/content/navigation";
import { plans } from "@/content/pricing";
import { getServiceBySlug } from "@/content/services";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const spacing = "py-16 md:py-24";
const breadcrumbs = [{ label: "Industries", href: routes.industries }] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return {
    title: `Accounting Support for ${industry.title}`,
    description: industry.intro,
  };
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relatedServices = industry.relatedServices
    .map(getServiceBySlug)
    .filter((service) => service !== undefined);

  const recommendedPlan = plans.find((plan) => plan.id === industry.recommendedPlan);
  const { exampleScenario } = industry;

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow="Industry Guide"
        title={industry.title}
        description={<p>{industry.intro}</p>}
        breadcrumbs={breadcrumbs}
      />

      <section aria-label={`Accounting challenges and support for ${industry.title}`} className={`bg-base-100 ${spacing}`}>
        <div className={`${container} grid items-start gap-6 lg:grid-cols-2`}>
          <article className="rounded-box border border-base-300 bg-base-200 p-6 sm:p-8">
            <SectionHeading {...industryDetail.challenges} />
            <ul className="mt-6 list-disc space-y-3 pl-5 leading-relaxed">
              {industry.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </article>

          <article className="rounded-box border border-base-300 bg-base-200 p-6 sm:p-8">
            <SectionHeading {...industryDetail.support} />
            <ul className="mt-6 space-y-3 leading-relaxed">
              {industry.howWeHelp.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section aria-labelledby="industry-tasks" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="industry-tasks" {...industryDetail.tasks} />

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {industry.typicalTasks.map((task) => (
              <li key={task} className="rounded-box border border-base-300 bg-base-100 p-4 leading-relaxed">
                {task}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="industry-kpis" className={`bg-base-100 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-2`}>
          <SectionHeading id="industry-kpis" {...industryDetail.kpis} />
          <ul className="divide-y divide-base-300 rounded-box border border-base-300 bg-base-200">
            {industry.kpis.map((kpi) => (
              <li key={kpi} className="px-5 py-4 font-medium">{kpi}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="industry-software" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="industry-software" {...industryDetail.software} />
          <div className="mt-6">
            <SoftwareStrip tools={industry.software} label={`Software for ${industry.title}`} />
          </div>
        </div>
      </section>

      <section aria-labelledby="industry-scenario" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <div className="rounded-box border border-base-300 bg-base-200 p-6 sm:p-8">
            <SectionHeading
              id="industry-scenario"
              eyebrow={exampleScenario.isSample ? industryScenarioLabel : undefined}
              title={exampleScenario.title.replace(/^Illustrative scenario — /, "")}
              description={<p>{exampleScenario.description}</p>}
            />
          </div>
        </div>
      </section>

      {recommendedPlan && (
        <section aria-labelledby="industry-plan" className={`bg-base-200 ${spacing}`}>
          <div className={`${container} grid items-start gap-8 lg:grid-cols-2`}>
            <div>
              <SectionHeading
                id="industry-plan"
                eyebrow={industryDetail.plan.eyebrow}
                title={industryDetail.plan.title}
                description={industryDetail.plan.description}
              />
              {recommendedPlan.unit !== "custom" && (
                <p className="mt-3 text-sm text-base-content/75">
                  The card shows illustrative USD pricing.
                </p>
              )}
              <Link href={routes.pricing} className="btn btn-outline mt-6 rounded-full">
                {industryDetail.plan.linkLabel}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="w-full max-w-md">
              <PricingCard plan={recommendedPlan} showInclusions={false} />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="industry-services" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="industry-services" {...industryDetail.related} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {relatedServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion id="industry-faq" items={industry.faqs} />
      <CtaBand {...industryDetail.cta} />
    </main>
  );
}