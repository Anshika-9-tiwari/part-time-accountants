import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  ClipboardCheck,
  Clock3,
  FileText,
  KeyRound,
  ListChecks,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { CountryTabs } from "@/components/ui/CountryTabs";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { PageHero } from "@/components/ui/PageHero";
import { PricingCard } from "@/components/ui/PricingCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SoftwareStrip } from "@/components/ui/SoftwareStrip";
import { StatCounter } from "@/components/ui/StatCounter";
import { StepTimeline } from "@/components/ui/StepTimeline";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { faqs } from "@/content/faqs";
import { home } from "@/content/home";
import { industries } from "@/content/industries";
import { ctaLinks, routes } from "@/content/navigation";
import { plans } from "@/content/pricing";
import { homeProcessSteps } from "@/content/process";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { testimonials } from "@/content/testimonials";

export const metadata: Metadata = {
  title: home.metadata.title,
  description: home.metadata.description,
};

const sectionWidth = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const sectionSpacing = "py-16 md:py-24";
const sectionLink =
  "btn btn-outline mt-8 rounded-full";

const highlights = [
  Users,
  ClipboardCheck,
  FileText,
  Wallet,
  RefreshCw,
  MessageSquare,
  ListChecks,
  Clock3,
] as const;

const audienceCards = [
  {
    content: home.audiences.business,
    Icon: Briefcase,
    action: ctaLinks.hire,
  },
  {
    content: home.audiences.firm,
    Icon: Users,
    action: ctaLinks.trial,
  },
];

const teaserPlans = [plans[0], plans[1], plans[2]] as const;

const certificationBadges = [
  { label: "ISO 27001", enabled: site.security.certificationFlags.iso27001 },
  { label: "SOC 2", enabled: site.security.certificationFlags.soc2 },
  { label: "GDPR aligned", enabled: site.security.certificationFlags.gdprAligned },
];

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow={home.hero.eyebrow}
        title={home.hero.title}
        description={<p>{home.hero.description}</p>}
        showBreadcrumbs={false}
        image={home.hero.image}
        imageOverlay={
          <dl className="absolute inset-x-2 bottom-2 grid grid-cols-2 gap-2 sm:inset-x-4 sm:bottom-4 sm:gap-3">
            {home.hero.imageFacts.map(({ label, value }) => (
              <div key={label} className="rounded-box border border-base-300 bg-base-100/95 p-3 shadow-lg sm:p-4">
                <dt className="text-xs text-base-content/80">{label}</dt>
                <dd className="mt-1 font-display text-lg font-bold text-primary tabular-nums sm:text-xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        }
      >
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-base-content/85">
          {home.hero.trustPoints.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
              {point}
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-labelledby="home-software" className="bg-base-100 py-12">
        <div className={sectionWidth}>
          <SectionHeading id="home-software" {...home.software} />
          <div className="mt-6"><SoftwareStrip /></div>
        </div>
      </section>

      <section
        data-theme="branddark"
        aria-labelledby="home-stats"
        className="bg-base-100 py-12 text-base-content"
      >
        <div className={sectionWidth}>
          <SectionHeading id="home-stats" title={home.stats.title} />
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {site.stats.map((stat) => <StatCounter key={stat.label} {...stat} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-audiences" className={`bg-base-100 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-audiences"
            eyebrow={home.audiences.eyebrow}
            title={home.audiences.title}
            description={home.audiences.description}
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {audienceCards.map(({ content, Icon, action }) => (
              <article key={content.title} className="card card-border border-base-300 bg-base-200">
                <div className="card-body">
                  <span className="grid size-11 place-items-center rounded-field bg-primary/10 text-primary">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="card-title mt-2 font-display">{content.title}</h3>
                  <p className="font-medium">{content.description}</p>
                  <p className="leading-relaxed text-base-content/80">{content.details}</p>
                  <div className="card-actions mt-4">
                    <Link href={action.href} className="btn btn-primary rounded-full">
                      {action.label}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-hiring" className={`bg-base-200 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-hiring"
            eyebrow={home.hiring.eyebrow}
            title={home.hiring.title}
            description={home.hiring.description}
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[home.hiring.challenge, home.hiring.approach].map((item) => (
              <article key={item.title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-services" className={`bg-base-100 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-services"
            eyebrow={home.services.eyebrow}
            title={home.services.title}
            description={home.services.description}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
          <Link href={routes.services} className={sectionLink}>
            {home.services.link}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="home-process" className={`bg-base-200 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-process"
            eyebrow={home.process.eyebrow}
            title={home.process.title}
            description={home.process.description}
          />
          <div className="mt-8"><StepTimeline steps={homeProcessSteps} compact /></div>
          <Link href={routes.howItWorks} className={sectionLink}>
            {home.process.link}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="home-countries" className={`bg-base-100 ${sectionSpacing}`}>
        <div className={`${sectionWidth} grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]`}>
          <SectionHeading id="home-countries" {...home.countries} />
          <CountryTabs />
        </div>
      </section>

      <section aria-labelledby="home-comparison" className={`bg-base-200 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-comparison"
            eyebrow={home.comparison.eyebrow}
            title={home.comparison.title}
            description={home.comparison.description}
          />
          <div className="mt-8">
            <ComparisonTable
              caption={home.comparison.title}
              columns={home.comparison.columns}
              rows={home.comparison.rows}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="home-calculator" className={`bg-base-100 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading id="home-calculator" {...home.calculator} />
          <div className="mt-8"><SavingsCalculator /></div>
        </div>
      </section>

      <section aria-labelledby="home-features" className={`bg-base-200 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-features"
            eyebrow={home.features.eyebrow}
            title={home.features.title}
            description={home.features.description}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {home.features.items.map((feature, index) => {
              const Icon = highlights[index] ?? Check;

              return (
                <article
                  key={feature.title}
                  className={`rounded-box border border-base-300 bg-base-100 p-6 ${
                    index === 0 || index === home.features.items.length - 1 ? "lg:col-span-2" : ""
                  }`}
                >
                  <span className="grid size-11 place-items-center rounded-field bg-primary/10 text-primary">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-base-content/80">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="home-industries" className={`bg-base-100 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-industries"
            eyebrow={home.industries.eyebrow}
            title={home.industries.title}
            description={home.industries.description}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industries.map((industry) => (
              <IndustryCard key={industry.slug} industry={industry} compact />
            ))}
          </div>
          <Link href={routes.industries} className={sectionLink}>
            {home.industries.link}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="home-pricing" className={`bg-base-200 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading
            id="home-pricing"
            eyebrow={home.pricing.eyebrow}
            title={home.pricing.title}
            description={home.pricing.description}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {teaserPlans.map((plan) => <PricingCard key={plan.id} plan={plan} showInclusions={false} />)}
          </div>
          <Link href={routes.pricing} className={sectionLink}>
            {home.pricing.link}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="home-security" className={`bg-base-100 ${sectionSpacing}`}>
        <div className={`${sectionWidth} grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]`}>
          <div>
            <SectionHeading
              id="home-security"
              eyebrow={home.security.eyebrow}
              title={home.security.title}
              description={home.security.description}
            />

            <ul aria-label="Security and privacy standards" className="mt-5 flex flex-wrap gap-2">
              {certificationBadges.filter(({ enabled }) => enabled).map(({ label }) => (
                <li key={label} className="badge badge-outline">
                  <ShieldCheck size={14} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-display text-xl font-bold">{home.security.reviewTitle}</h3>
            <p className="mt-3 leading-relaxed text-base-content/80">{home.security.reviewBody}</p>
          </div>

          <ul className="grid gap-3 rounded-box border border-base-300 bg-base-200 p-5 sm:grid-cols-2 sm:p-6">
            {site.security.practices.map((practice) => (
              <li key={practice} className="flex items-start gap-3 rounded-field bg-base-100 p-4 text-sm font-medium">
                <KeyRound size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                {practice}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="home-testimonials" className={`bg-base-200 ${sectionSpacing}`}>
        <div className={sectionWidth}>
          <SectionHeading id="home-testimonials" {...home.testimonials} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion items={faqs.home} id="home-faq" />
      <CtaBand />
    </main>
  );
}