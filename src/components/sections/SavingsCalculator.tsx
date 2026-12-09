"use client";

import { useId, useState } from "react";
import { currencyInfo, plans, savingsAssumptions } from "@/content/pricing";
import { markets, type MarketCode } from "@/content/site";

const hourlyPlan = plans[0];
const weeksPerYear = 52;
const monthsPerYear = 12;

export function SavingsCalculator() {
  const id = useId();
  const [marketCode, setMarketCode] = useState<MarketCode>("US");
  const [weeklyHours, setWeeklyHours] = useState("10");
  const [localRates, setLocalRates] = useState<Partial<Record<MarketCode, string>>>({});

  const market = markets.find((item) => item.code === marketCode) ?? markets[0];
  const { currency } = market;
  const { symbol, locale } = currencyInfo[currency];
  const localRate = localRates[market.code] ?? String(
    savingsAssumptions.localHourlyCost[market.code],
  );
  const serviceRate = hourlyPlan.prices[currency];
  const hours = Number(weeklyHours);
  const localHourlyCost = Number(localRate);

  const valid =
    weeklyHours.trim() !== "" &&
    localRate.trim() !== "" &&
    Number.isFinite(hours) &&
    Number.isFinite(localHourlyCost) &&
    hours > 0 &&
    hours <= 168 &&
    localHourlyCost > 0;

  const localAnnual = localHourlyCost * hours * weeksPerYear;
  const serviceAnnual = serviceRate * hours * weeksPerYear;
  const annualDifference = localAnnual - serviceAnnual;
  const monthlyDifference = annualDifference / monthsPerYear;
  const percentDifference = valid ? Math.abs(annualDifference / localAnnual) * 100 : 0;
  const serviceCostsMore = annualDifference < 0;

  const currencyFormatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
  const percentFormatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
  });

  function money(amount: number) {
    return `${symbol}${currencyFormatter.format(amount)}`;
  }

  return (
    <div className="grid gap-6 rounded-box border border-base-300 bg-base-100 p-5 sm:p-8 lg:grid-cols-2">
      <fieldset className="grid content-start gap-4">
        <legend className="mb-4 font-display text-xl font-bold">Your workload</legend>

        <div className="grid gap-2">
          <label className="text-sm font-semibold" htmlFor={`${id}-market`}>
            Country
          </label>
          <select
            id={`${id}-market`}
            className="select w-full"
            value={marketCode}
            onChange={(event) => {
              const nextMarket = markets.find((item) => item.code === event.target.value);

              if (nextMarket) {
                setMarketCode(nextMarket.code);
              }
            }}
          >
            {markets.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name} ({item.currency})
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-semibold" htmlFor={`${id}-hours`}>
            Hours per week
          </label>
          <input
            id={`${id}-hours`}
            type="number"
            min="0.25"
            max="168"
            step="0.25"
            inputMode="decimal"
            className="input w-full"
            value={weeklyHours}
            onChange={(event) => setWeeklyHours(event.target.value)}
          />
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-semibold" htmlFor={`${id}-rate`}>
            Local hourly cost ({currency})
          </label>
          <input
            id={`${id}-rate`}
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            className="input w-full"
            value={localRate}
            onChange={(event) => {
              const value = event.target.value;
              setLocalRates((rates) => ({ ...rates, [market.code]: value }));
            }}
          />
        </div>
      </fieldset>

      <div className="rounded-box bg-base-200 p-5 sm:p-6">
        <p className="font-display text-xl font-bold">Estimated difference</p>
        <p className="mt-2 text-sm text-base-content/75">
          Sample service rate of {money(serviceRate)} per hour ({currency}).
        </p>

        <div className="mt-5" aria-live="polite">
          {valid ? (
            <dl className="grid gap-4 tabular-nums sm:grid-cols-2">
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
            <p className="text-sm">
              Enter more than 0 and up to 168 hours per week and a local hourly cost above 0.
            </p>
          )}
        </div>

        <p className="mt-5 border-t border-base-300 pt-4 text-sm leading-relaxed text-base-content/75">
          {savingsAssumptions.disclaimer}. The estimate uses {weeksPerYear} weeks
          per year and averages the result across {monthsPerYear} months.
          Pay-As-You-Go engagements have a {hourlyPlan.minimumHours}-hour minimum.
          The calculation uses the entered hours directly and excludes taxes and add-ons.
        </p>
      </div>
    </div>
  );
}