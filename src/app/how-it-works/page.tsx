import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SoftwareStrip } from "@/components/ui/SoftwareStrip";
import { StepTimeline } from "@/components/ui/StepTimeline";
import { faqs } from "@/content/faqs";
import { howItWorks } from "@/content/how-it-works";
import { routes } from "@/content/navigation";
import { plans } from "@/content/pricing";
import {
  clientSetupChecklist,
  first30Days,
  onboardingSteps,
} from "@/content/process";
import { engagementModels } from "@/content/roles";

export const metadata: Metadata = {
  ...howItWorks.metadata,
  title: { absolute: howItWorks.metadata.title },
};

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const spacing = "py-16 md:py-24";

export default function HowItWorksPage() {
  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow={howItWorks.hero.eyebrow}
        title={howItWorks.hero.title}
        description={<p>{howItWorks.hero.description}</p>}
        image={howItWorks.hero.image}
      />

      <section aria-labelledby="process-timeline" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="process-timeline" {...howItWorks.timeline} />
          <div className="mt-8">
            <StepTimeline steps={onboardingSteps} />
          </div>
        </div>
      </section>

      <section aria-labelledby="process-first-month" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="process-first-month" {...howItWorks.firstMonth} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {first30Days.map(({ period, title, description }) => (
              <li key={period} className="rounded-box border border-base-300 bg-base-100 p-6">
                <p className="font-semibold text-primary">{period}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="process-checklist" className={`bg-base-100 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-2`}>
          <div>
            <SectionHeading
              id="process-checklist"
              eyebrow={howItWorks.checklist.eyebrow}
              title={howItWorks.checklist.title}
              description={howItWorks.checklist.description}
            />
            <p className="mt-4 text-sm leading-relaxed text-base-content/80">
              {howItWorks.checklist.accessNote}
            </p>
          </div>

          <ul className="space-y-3 rounded-box border border-base-300 bg-base-200 p-5 sm:p-6">
            {clientSetupChecklist.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-field bg-base-100 p-4">
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-communication" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="process-communication"
            eyebrow={howItWorks.communication.eyebrow}
            title={howItWorks.communication.title}
            description={howItWorks.communication.description}
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {howItWorks.communication.items.map(({ title, body }) => (
              <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{body}</p>
              </article>
            ))}
          </div>

          <p className="mt-5 text-sm text-base-content/80">
            {howItWorks.communication.invoiceNote}
          </p>
        </div>
      </section>

      <section aria-labelledby="process-tools" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="process-tools" {...howItWorks.tools} />
          <div className="mt-6">
            <SoftwareStrip />
          </div>
        </div>
      </section>

      <section aria-labelledby="process-security" className={`bg-base-200 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]`}>
          <SectionHeading
            id="process-security"
            eyebrow={howItWorks.security.eyebrow}
            title={howItWorks.security.title}
            description={howItWorks.security.description}
          />

          <ol className="space-y-4">
            {howItWorks.security.steps.map(({ title, body }) => (
              <li key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/80">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="process-continuity" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="process-continuity"
            eyebrow={howItWorks.continuity.eyebrow}
            title={howItWorks.continuity.title}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {howItWorks.continuity.items.map(({ title, body }) => (
              <article key={title} className="rounded-box border border-base-300 bg-base-200 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="process-engagements" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="process-engagements"
            eyebrow={howItWorks.engagements.eyebrow}
            title={howItWorks.engagements.title}
            description={howItWorks.engagements.description}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {engagementModels.map(({ title, description, planIds }) => {
              const planNames = planIds.map(
                (id) => plans.find((plan) => plan.id === id)?.name ?? id,
              );

              return (
                <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                  <h3 className="font-display text-lg font-bold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-base-content/80">{description}</p>
                  <ul aria-label={`${title} plans`} className="mt-4 flex flex-wrap gap-2">
                    {planNames.map((name) => (
                      <li key={name} className="badge badge-outline">{name}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <Link href={routes.pricing} className="btn btn-outline mt-8 rounded-full">
            {howItWorks.engagements.linkLabel}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FaqAccordion id="process-faq" items={faqs.howItWorks} />
      <CtaBand {...howItWorks.cta} />
    </main>
  );
}