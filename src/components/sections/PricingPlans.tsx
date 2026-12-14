"use client";

import { useId, useState } from "react";
import { SelectField } from "@/components/forms/fields";
import { PricingCard } from "@/components/ui/PricingCard";
import { pricingMarkets, plans, type PricingCurrency } from "@/content/pricing";
import { pricingPage } from "@/content/pricing-page";

const currencyOptions = pricingMarkets.map(({ currency, name }) => ({
  value: currency,
  label: `${currency} — ${name}`,
}));

export function PricingPlans() {
  const billingName = useId();
  const [currency, setCurrency] = useState<PricingCurrency>("USD");
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4 rounded-box border border-base-300 bg-base-200 p-4 sm:p-5">
        <div className="w-full max-w-64">
          <SelectField
            label={pricingPage.plans.currencyLabel}
            options={currencyOptions}
            value={currency}
            onChange={(event) => {
              const nextMarket = pricingMarkets.find(
                (market) => market.currency === event.target.value,
              );

              if (nextMarket) {
                setCurrency(nextMarket.currency);
              }
            }}
          />
        </div>

        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-semibold">
            {pricingPage.plans.billingLabel}
          </legend>
          <div className="flex flex-wrap gap-2">
            <label className="flex cursor-pointer items-center gap-2 rounded-field border border-base-300 bg-base-100 px-3 py-2 has-checked:border-primary">
              <input
                type="radio"
                className="radio radio-primary radio-sm"
                name={billingName}
                checked={!annual}
                onChange={() => setAnnual(false)}
              />
              {pricingPage.plans.monthlyLabel}
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-field border border-base-300 bg-base-100 px-3 py-2 has-checked:border-primary">
              <input
                type="radio"
                className="radio radio-primary radio-sm"
                name={billingName}
                checked={annual}
                onChange={() => setAnnual(true)}
              />
              {pricingPage.plans.annualLabel}
            </label>
          </div>
        </fieldset>
      </div>

      <p className="mt-4 text-sm text-base-content/80" role="status">
        Showing {annual ? "annual billing" : "monthly billing"} in {currency}.
        {" "}{pricingPage.plans.sampleNote}
      </p>

      {annual && (
        <p className="mt-2 text-sm text-base-content/80">{pricingPage.plans.annualNote}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {plans.map((plan) => (
          <PricingCard
            key={plan.id}
            plan={plan}
            currency={currency}
            annual={annual}
            showInclusions={false}
          />
        ))}
      </div>
    </div>
  );
}