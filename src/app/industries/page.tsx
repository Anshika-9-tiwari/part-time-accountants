import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content/faqs";
import {
  featuredIndustrySlugs,
  getIndustryBySlug,
  industries,
} from "@/content/industries";
import {
  featuredIndustryCopy,
  industriesPage,
} from "@/content/industries-page";
import { industryHref } from "@/content/navigation";

export const metadata: Metadata = industriesPage.metadata;

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const spacing = "py-16 md:py-24";

export default function IndustriesPage() {
  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow={industriesPage.hero.eyebrow}
        title={industriesPage.hero.title}
        description={<p>{industriesPage.hero.description}</p>}
        image={industriesPage.hero.image}
      />

      <section aria-labelledby="industries-directory" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="industries-directory" {...industriesPage.directory} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <IndustryCard key={industry.slug} industry={industry} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="industries-fit" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="industries-fit"
            eyebrow={industriesPage.fit.eyebrow}
            title={industriesPage.fit.title}
            description={industriesPage.fit.description}
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {industriesPage.fit.items.map(({ title, body }) => (
              <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="industries-featured" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="industries-featured"
            eyebrow={industriesPage.featured.eyebrow}
            title={industriesPage.featured.title}
            description={industriesPage.featured.description}
          />

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {featuredIndustrySlugs.map((slug) => {
              const industry = getIndustryBySlug(slug);
              const copy = featuredIndustryCopy[slug];

              if (!industry || !copy) {
                return null;
              }

              return (
                <article key={slug} className="card card-border border-base-300 bg-base-200">
                  <div className="card-body">
                    <p className="text-sm font-semibold text-primary">{industry.title}</p>
                    <h3 className="font-display text-xl font-bold">{copy.heading}</h3>
                    <div className="mt-2 space-y-3 leading-relaxed text-base-content/80">
                      {copy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                    <div className="card-actions mt-5">
                      <Link
                        href={industryHref(slug)}
                        aria-label={`Read the ${industry.title} guide`}
                        className="btn btn-outline rounded-full"
                      >
                        {industriesPage.featured.linkLabel}
                        <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FaqAccordion id="industries-faq" items={faqs.industries} />
      <CtaBand {...industriesPage.cta} />
    </main>
  );
}