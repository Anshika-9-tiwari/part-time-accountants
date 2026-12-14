import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { SavingsCalculator } from "@/components/sections/SavingsCalculator";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { addOns, formatPricingMoney, planInclusions, plans } from "@/content/pricing";
import { pricingPage, pricingPageFaqs } from "@/content/pricing-page";
import { roles } from "@/content/roles";

export const metadata: Metadata = pricingPage.metadata;

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const spacing = "py-16 md:py-24";

const planColumns = plans.map((plan) => ({
  id: plan.id,
  label: plan.name,
  highlighted: plan.id === "growth",
}));

export default function PricingPage() {
  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-28">
      <PageHero
        eyebrow={pricingPage.hero.eyebrow}
        title={pricingPage.hero.title}
        description={<p>{pricingPage.hero.description}</p>}
      />

      <section aria-labelledby="pricing-plans" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="pricing-plans"
            eyebrow={pricingPage.plans.eyebrow}
            title={pricingPage.plans.title}
            description={pricingPage.plans.description}
          />
          <div className="mt-8"><PricingPlans /></div>
        </div>
      </section>

      <section aria-labelledby="pricing-included" className={`bg-base-200 ${spacing}`}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-2`}>
          <SectionHeading id="pricing-included" {...pricingPage.inclusions} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {planInclusions.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-box border border-base-300 bg-base-100 p-4">
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="pricing-compare" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="pricing-compare"
            eyebrow={pricingPage.comparison.eyebrow}
            title={pricingPage.comparison.title}
            description={pricingPage.comparison.description}
          />
          <div className="mt-8">
            <ComparisonTable
              caption={pricingPage.comparison.title}
              columns={planColumns}
              rows={pricingPage.comparison.rows}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-roles" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="pricing-roles" {...pricingPage.roles} />
          <div
            role="region"
            aria-labelledby="pricing-roles"
            tabIndex={0}
            className="mt-8 overflow-x-auto rounded-box border border-base-300 bg-base-100"
          >
            <table className="table">
              <caption className="sr-only">Sample starting hourly rates by role in USD</caption>
              <thead className="bg-base-200">
                <tr>
                  <th scope="col">Role</th>
                  <th scope="col">Typical experience</th>
                  <th scope="col">From (USD/hour)</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr key={role.id} className="hover:bg-base-200">
                    <th scope="row" className="font-semibold">{role.title}</th>
                    <td>{role.experience}</td>
                    <td className="whitespace-nowrap tabular-nums">
                      {formatPricingMoney(role.fromRateUsd, "USD")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-add-ons" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="pricing-add-ons" {...pricingPage.addOns} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((addOn) => (
              <article key={addOn.name} className="rounded-box border border-base-300 bg-base-200 p-5">
                <h3 className="font-display font-bold">{addOn.name}</h3>
                <p className="mt-3 text-sm text-base-content/80">
                  {addOn.from && "From "}
                  <strong className="text-lg text-primary tabular-nums">
                    {formatPricingMoney(addOn.usd, "USD")}
                  </strong>{" "}
                  USD {addOn.unit}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-local-hire" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="pricing-local-hire"
            eyebrow={pricingPage.localHire.eyebrow}
            title={pricingPage.localHire.title}
            description={pricingPage.localHire.description}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pricingPage.localHire.items.map(({ title, body }) => (
              <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/80">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-calculator" className={`bg-base-100 ${spacing}`}>
        <div className={container}>
          <SectionHeading id="pricing-calculator" {...pricingPage.calculator} />
          <div className="mt-8"><SavingsCalculator includeNewZealand /></div>
        </div>
      </section>

      <section aria-labelledby="pricing-billing" className={`bg-base-200 ${spacing}`}>
        <div className={container}>
          <SectionHeading
            id="pricing-billing"
            eyebrow={pricingPage.billing.eyebrow}
            title={pricingPage.billing.title}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pricingPage.billing.items.map(({ title, body }) => (
              <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6">
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-base-content/80">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion id="pricing-faq" items={pricingPageFaqs} />
      <CtaBand {...pricingPage.cta} />
    </main>
  );
}