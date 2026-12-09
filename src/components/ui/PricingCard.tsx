import Link from "next/link";
import { Check } from "lucide-react";
import { ctaLinks, routes } from "@/content/navigation";
import {
  currencyInfo,
  planInclusions,
  pricingTerms,
  type Plan,
} from "@/content/pricing";
import type { CurrencyCode } from "@/content/site";

type PricingCardProps = {
  plan: Plan;
  currency?: CurrencyCode;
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
  const annualRate = annual && plan.unit === "month";
  const { symbol, locale } = currencyInfo[currency];
  const formatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
  });

  const monthlyBase = plan.unit === "month" ? plan.prices[currency] : 0;
  const discountedMonthly =
    Math.round(monthlyBase * (100 - pricingTerms.annualDiscountPercent)) / 100;

  const priceLabel =
    plan.unit === "custom"
      ? plan.priceLabel
      : `${symbol}${formatter.format(
          annualRate ? discountedMonthly : plan.prices[currency],
        )}`;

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

          {annualRate && (
            <p className="mt-1 text-sm tabular-nums text-base-content/75">
              {symbol}
              {formatter.format(discountedMonthly * 12)} billed annually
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
            {plan.unit === "custom" ? "Talk to sales" : ctaLinks.trial.label}
          </Link>
        </div>
      </div>
    </article>
  );
}