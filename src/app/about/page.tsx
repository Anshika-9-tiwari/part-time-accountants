import type { Metadata } from "next";
import {
  Building2,
  Check,
  ClipboardCheck,
  FileText,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { about } from "@/content/about";
import { faqs } from "@/content/faqs";
import { selectionStages } from "@/content/process";
import { site } from "@/content/site";
import { leadershipTeam, sampleProfileLabel } from "@/content/team";

export const metadata: Metadata = about.metadata;

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const spacing = "py-16 md:py-24";

const valueIcons: readonly LucideIcon[] = [
  Users,
  ClipboardCheck,
  ShieldCheck,
  MessageSquare,
  FileText,
  Check,
];

export default function AboutPage() {
  const officeAddress = site.contact.officeAddress.startsWith("[")
    ? undefined
    : site.contact.officeAddress;

  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        description={<p>{about.hero.description}</p>}
        image={about.hero.image}
      />

      <section aria-labelledby="about-story" className={`bg-base-100 ${spacing}`}>
        <div className={`${container} grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14`}>
          <SectionHeading
            id="about-story"
            eyebrow={about.story.eyebrow}
            title={about.story.title}
          />
          <div className="space-y-5 text-base leading-relaxed text-base-content/85 md:text-lg">
            {about.story.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-purpose" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="about-purpose"
            eyebrow={about.purpose.eyebrow}
            title={about.purpose.title}
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[about.purpose.mission, about.purpose.vision].map(({ title, body }) => (
              <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/80">{body}</p>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <SectionHeading eyebrow={about.values.eyebrow} title={about.values.title} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {about.values.items.map(({ title, body }, index) => {
                const Icon = valueIcons[index] ?? Check;

                return (
                  <article key={title} className="card card-border border-base-300 bg-base-100">
                    <div className="card-body">
                      <span className="grid size-11 place-items-center rounded-field bg-primary/10 text-primary">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <h3 className="card-title mt-2 font-display">{title}</h3>
                      <p className="leading-relaxed text-base-content/80">{body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        data-theme="branddark"
        aria-labelledby="about-stats"
        className="bg-base-100 py-12 text-base-content"
      >
        <div className={container}>
          <SectionHeading id="about-stats" title={about.stats.title} />
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            {site.stats.map((stat) => <StatCounter key={stat.label} {...stat} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-selection" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="about-selection" {...about.selection} />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {selectionStages.map(({ title, description }, index) => (
              <li key={title} className="rounded-box border border-base-300 bg-base-200 p-5">
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-primary/10 font-bold text-primary tabular-nums"
                >
                  {index + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/80">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-quality" className={`bg-base-200 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14`}>
          <SectionHeading
            id="about-quality"
            eyebrow={about.quality.eyebrow}
            title={about.quality.title}
            description={about.quality.description}
          />
          <ol className="space-y-4">
            {about.quality.steps.map(({ title, body }) => (
              <li key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/80">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-leadership" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="about-leadership" {...about.leadership} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {leadershipTeam.map((profile) => (
              <article key={profile.name} className="card card-border border-base-300 bg-base-100">
                <div className="card-body">
                  <span className="grid size-11 place-items-center rounded-field bg-primary/10 text-primary">
                    <Users size={21} aria-hidden="true" />
                  </span>
                  <h3 className="card-title mt-2 font-display">{profile.name}</h3>
                  <p className="text-sm font-semibold">{profile.title}</p>
                  <p className="leading-relaxed text-base-content/80">{profile.bio}</p>
                  {profile.isSample && (
                    <span className="badge badge-outline badge-sm mt-3">
                      {sampleProfileLabel}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-milestones" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="about-milestones"
            eyebrow={about.milestones.eyebrow}
            title={about.milestones.title}
            description={about.milestones.description}
          />
          <ol className="mt-8 space-y-5 border-l border-base-300 pl-5 sm:pl-8">
            {about.milestones.items.map(({ title, body }, index) => (
              <li key={title} className="relative rounded-box border border-base-300 bg-base-100 p-6">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-8 grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-primary-content sm:-left-11"
                >
                  {index + 1}
                </span>
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-base-content/80">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-security" className={`bg-base-100 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14`}>
          <SectionHeading id="about-security" {...about.security} />
          <ul className="grid gap-3 rounded-box border border-base-300 bg-base-200 p-5 sm:grid-cols-2">
            {site.security.practices.map((practice) => (
              <li key={practice} className="flex items-start gap-3 rounded-field bg-base-100 p-4 text-sm font-medium">
                <ShieldCheck size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <span>{practice}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-locations" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="about-locations"
            eyebrow={about.locations.eyebrow}
            title={about.locations.title}
            description={about.locations.description}
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {site.countriesServed.map((market) => (
              <li key={market.code} className="rounded-box border border-base-300 bg-base-100 p-5">
                <MapPin size={22} aria-hidden="true" className="text-primary" />
                <h3 className="mt-3 font-display text-lg font-bold">{market.name}</h3>
                <p className="mt-1 text-sm text-base-content/80">{market.timeZones}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-start gap-4 rounded-box border border-base-300 bg-base-100 p-5">
            <Building2 size={24} aria-hidden="true" className="shrink-0 text-primary" />
            <div>
              <h3 className="font-display text-lg font-bold">{about.locations.deliveryLabel}</h3>
              <p className="mt-1 text-sm text-base-content/80">{about.locations.deliveryDescription}</p>
              {officeAddress && <address className="mt-2 text-sm not-italic">{officeAddress}</address>}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion id="about-faq" items={faqs.about} />
      <CtaBand title={about.cta.title} description={about.cta.description} />
    </main>
  );
}