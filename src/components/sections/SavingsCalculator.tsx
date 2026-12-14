"use client";

import { useState } from "react";
import { InputField, SelectField } from "@/components/forms/fields";
import {
  currencyInfo,
  formatPricingMoney,
  plans,
  pricingMarkets,
  savingsAssumptions,
  type PricingMarketCode,
} from "@/content/pricing";
import { markets } from "@/content/site";

const hourlyPlan = plans[0];
const weeksPerYear = 52;
const monthsPerYear = 12;

export function SavingsCalculator({
  includeNewZealand = false,
}: {
  includeNewZealand?: boolean;
}) {
  const availableMarkets = includeNewZealand ? pricingMarkets : markets;
  const [marketCode, setMarketCode] = useState<PricingMarketCode>("US");
  const [weeklyHours, setWeeklyHours] = useState("10");
  const [localRates, setLocalRates] = useState<
    Partial<Record<PricingMarketCode, string>>
  >({});

  const market =
    availableMarkets.find((item) => item.code === marketCode) ?? availableMarkets[0];
  const { currency } = market;
  const { locale } = currencyInfo[currency];

  const localRate =
    localRates[market.code] ??
    String(savingsAssumptions.localHourlyCost[market.code]);
  const serviceRate = hourlyPlan.prices[currency];
  const hours = Number(weeklyHours);
  const localHourlyCost = Number(localRate);

  const localAnnual = localHourlyCost * hours * weeksPerYear;
  const serviceAnnual = serviceRate * hours * weeksPerYear;
  const annualDifference = localAnnual - serviceAnnual;
  const monthlyDifference = annualDifference / monthsPerYear;

  const validHours = Number.isFinite(hours) && hours >= 0.25 && hours <= 168;
  const validRate = Number.isFinite(localHourlyCost) && localHourlyCost >= 0.01;
  const valid = validHours && validRate && Number.isFinite(localAnnual);
  const serviceCostsMore = annualDifference < 0;
  const percentDifference = valid ? (Math.abs(annualDifference) / localAnnual) * 100 : 0;

  const percentFormatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
  });

  function money(amount: number) {
    return formatPricingMoney(amount, currency, 2);
  }

  return (
    <div className="grid gap-6 rounded-box border border-base-300 bg-base-100 p-5 sm:p-8 lg:grid-cols-2">
      <fieldset className="grid min-w-0 content-start gap-4">
        <legend className="mb-4 font-display text-xl font-bold">Your workload</legend>

        <SelectField
          label="Country"
          value={market.code}
          options={availableMarkets.map((item) => ({
            value: item.code,
            label: `${item.name} (${item.currency})`,
          }))}
          onChange={(event) => {
            const nextMarket = availableMarkets.find(
              (item) => item.code === event.target.value,
            );

            if (nextMarket) {
              setMarketCode(nextMarket.code);
            }
          }}
        />

        <InputField
          label="Hours per week"
          type="number"
          min="0.25"
          max="168"
          step="any"
          inputMode="decimal"
          value={weeklyHours}
          error={validHours ? undefined : "Enter between 0.25 and 168 hours."}
          onChange={(event) => setWeeklyHours(event.target.value)}
        />

        <InputField
          label={`Local hourly cost (${currency})`}
          type="number"
          min="0.01"
          step="any"
          inputMode="decimal"
          value={localRate}
          error={
            !validRate
              ? "Enter a local hourly cost of at least 0.01."
              : validHours && !Number.isFinite(localAnnual)
                ? "Enter a smaller hourly cost."
                : undefined
          }
          onChange={(event) => {
            const value = event.target.value;
            setLocalRates((rates) => ({ ...rates, [market.code]: value }));
          }}
        />
      </fieldset>

      <div className="min-w-0 rounded-box bg-base-200 p-5 sm:p-6">
        <h3 className="font-display text-xl font-bold">Estimated difference</h3>
        <p className="mt-2 text-sm text-base-content/75">
          Sample service rate of {money(serviceRate)} per hour ({currency}).
        </p>

        <div className="mt-5" aria-live="polite" aria-atomic="true">
          {valid ? (
            <dl className="grid gap-4 wrap-anywhere tabular-nums sm:grid-cols-2">
              <div>
                <dt className="text-sm text-base-content/80">
                  {serviceCostsMore ? "Extra monthly cost" : "Monthly savings"}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold">
                  {money(Math.abs(monthlyDifference))}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-base-content/80">
                  {serviceCostsMore ? "Extra yearly cost" : "Yearly savings"}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold">
                  {money(Math.abs(annualDifference))}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-sm text-base-content/80">Compared with the local cost</dt>
                <dd className="mt-1 text-lg font-bold">
                  {percentFormatter.format(percentDifference)}%{" "}
                  {annualDifference === 0 ? "difference" : serviceCostsMore ? "higher" : "lower"}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-sm">Enter valid hours and a local rate to see the estimate.</p>
          )}
        </div>

        <p className="mt-5 border-t border-base-300 pt-4 text-sm leading-relaxed text-base-content/75">
          {savingsAssumptions.disclaimer}. We use {weeksPerYear} weeks per year
          and average the yearly difference over {monthsPerYear} months.
          Pay-As-You-Go engagements have a {hourlyPlan.minimumHours}-hour minimum.
          This comparison uses your entered hours and excludes taxes and add-ons.
        </p>
      </div>
    </div>
  );
}