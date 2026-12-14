import Link from "next/link";
import { Check } from "lucide-react";
import { ctaLinks, routes } from "@/content/navigation";
import {
  formatPricingMoney,
  planInclusions,
  pricingTerms,
  type Plan,
  type PricingCurrency,
} from "@/content/pricing";

type PricingCardProps = {
  plan: Plan;
  currency?: PricingCurrency;
  annual?: boolean;
  showInclusions?: boolean;
};

export function PricingCard({
  plan,
  currency = "USD",
  annual = false,
  showInclusions = true,
}: PricingCardProps) {
  const featured = plan.unit === "month" && plan.featured;
  const annualTotalCents =
    annual && plan.unit === "month"
      ? Math.round(
          plan.prices[currency] * 12 * (100 - pricingTerms.annualDiscountPercent),
        )
      : null;

  const priceLabel =
    plan.unit === "custom"
      ? plan.priceLabel
      : formatPricingMoney(
          annualTotalCents === null
            ? plan.prices[currency]
            : annualTotalCents / 1200,
          currency,
        );

  return (
    <article
      className={`card card-border h-full bg-base-100 ${
        featured ? "border-primary" : "border-base-300"
      }`}
    >
      <div className="card-body">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="card-title font-display">{plan.name}</h3>
          {featured && (
            <span className="badge badge-primary badge-sm">{pricingTerms.popularLabel}</span>
          )}
        </div>

        <p className="mt-2 text-sm leading-relaxed text-base-content/80">
          {plan.description}
        </p>

        <div className="my-4">
          <p className="font-display text-3xl font-bold tabular-nums">
            {priceLabel}
            {plan.unit !== "custom" && (
              <span className="ml-1 text-sm font-normal text-base-content/75">
                / {plan.unit}
              </span>
            )}
          </p>

          {annualTotalCents !== null && (
            <p className="mt-1 text-sm tabular-nums text-base-content/75">
              {formatPricingMoney(annualTotalCents / 100, currency, 2)} billed annually
            </p>
          )}

          {plan.unit === "month" && (
            <p className="mt-1 text-sm text-base-content/75">
              {plan.hours} hours per month · {plan.schedule}
            </p>
          )}

          {plan.unit === "hour" && (
            <p className="mt-1 text-sm text-base-content/75">
              {plan.minimumHours}-hour minimum
            </p>
          )}
        </div>

        {showInclusions && (
          <ul className="mb-4 grow space-y-2 text-sm">
            {planInclusions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="card-actions mt-auto">
          <Link
            href={plan.unit === "custom" ? routes.contact : ctaLinks.trial.href}
            className={`btn w-full rounded-full ${featured ? "btn-primary" : "btn-outline"}`}
          >
            {plan.unit === "custom" ? plan.priceLabel : ctaLinks.trial.label}
          </Link>
        </div>
      </div>
    </article>
  );
}