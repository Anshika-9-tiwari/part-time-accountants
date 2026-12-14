import { markets, site, type CurrencyCode, type MarketCode } from "./site";

export type PricingCurrency = CurrencyCode | "NZD";
export type PricingMarketCode = MarketCode | "NZ";

type Prices = Readonly<Record<PricingCurrency, number>>;

type HourlyPlan = {
  id: "payg";
  name: string;
  unit: "hour";
  minimumHours: number;
  prices: Prices;
  description: string;
};

type MonthlyPlan = {
  id: "starter" | "growth" | "dedicated";
  name: string;
  unit: "month";
  hours: number;
  schedule: string;
  prices: Prices;
  description: string;
  featured?: boolean;
};

type CustomPlan = {
  id: "team";
  name: string;
  unit: "custom";
  priceLabel: string;
  description: string;
};

export type Plan = HourlyPlan | MonthlyPlan | CustomPlan;
export type PlanId = Plan["id"];

export const currencyInfo = {
  USD: { symbol: "$", locale: "en-US" },
  GBP: { symbol: "£", locale: "en-GB" },
  AUD: { symbol: "A$", locale: "en-AU" },
  CAD: { symbol: "C$", locale: "en-CA" },
  NZD: { symbol: "NZ$", locale: "en-NZ" },
} as const satisfies Record<PricingCurrency, { symbol: string; locale: string }>;

export const pricingMarkets = [
  ...markets,
  { code: "NZ", name: "New Zealand", currency: "NZD" },
] as const satisfies readonly {
  code: PricingMarketCode;
  name: string;
  currency: PricingCurrency;
}[];

export function formatPricingMoney(
  amount: number,
  currency: PricingCurrency,
  minimumFractionDigits = 0,
) {
  const { symbol, locale } = currencyInfo[currency];

  return `${symbol}${new Intl.NumberFormat(locale, {
    minimumFractionDigits,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

export const plans = [
  {
    id: "payg",
    name: "Pay-As-You-Go",
    unit: "hour",
    minimumHours: 10,
    prices: { USD: 18, GBP: 14, AUD: 27, CAD: 25, NZD: 31 }, // TODO: replace with real values
    description:
      "Use a defined block of hours for a reconciliation backlog, a reporting project, or temporary cover.",
  },
  {
    id: "starter",
    name: "Starter",
    unit: "month",
    hours: 40,
    schedule: "About 2 hours per business day",
    prices: { USD: 549, GBP: 439, AUD: 829, CAD: 749, NZD: 949 }, // TODO: replace with real values
    description:
      "Keep a recurring bookkeeping checklist moving when your workload fits a short daily shift.",
  },
  {
    id: "growth",
    name: "Growth",
    unit: "month",
    hours: 80,
    schedule: "About 4 hours per business day",
    prices: { USD: 999, GBP: 799, AUD: 1499, CAD: 1369, NZD: 1719 }, // TODO: replace with real values
    description:
      "Cover regular bookkeeping and add time for payables, receivables, or month-end reporting.",
    featured: true,
  },
  {
    id: "dedicated",
    name: "Dedicated",
    unit: "month",
    hours: 160,
    schedule: "Full-time coverage",
    prices: { USD: 1799, GBP: 1429, AUD: 2699, CAD: 2449, NZD: 3099 }, // TODO: replace with real values
    description:
      "Give one accountant a consistent workload across daily processing, reconciliations, and close support.",
  },
  {
    id: "team",
    name: "Team / CPA Firm",
    unit: "custom",
    priceLabel: "Talk to sales",
    description:
      "Scope staffing and reviewer capacity around several entities, client files, or recurring deadlines.",
  },
] as const satisfies readonly Plan[];

export const pricingTerms = {
  annualDiscountPercent: 10, // TODO: replace with real value
  unusedHoursRolloverDays: 30, // TODO: replace with real value
  extraHours: "Extra hours are billed at the plan's hourly rate.",
  monthlyBilling: "Monthly plans are billed in advance.",
  paymentMethods: ["Card", "Bank transfer", "PayPal"],
  popularLabel: "Most Popular",
} as const;

export const planInclusions = [
  "Dedicated accountant",
  "Account manager",
  "Reviewer check",
  "NDA",
  site.quality.invoiceDetail,
  site.guarantees.replacement,
  `${site.trial.freeHours}-hour free trial`,
] as const;

type AddOn = {
  name: string;
  usd: number;
  unit: string;
  from: boolean;
};

export const addOns = [
  { name: "Catch-up bookkeeping", usd: 149, unit: "per backlog month", from: true }, // TODO: replace with real value
  { name: "Individual tax return preparation support", usd: 99, unit: "per return", from: true }, // TODO: replace with real value
  { name: "Business tax return preparation support", usd: 249, unit: "per return", from: true }, // TODO: replace with real value
  { name: "Payroll", usd: 8, unit: "per employee per month", from: true }, // TODO: replace with real value
  { name: "Sales tax, VAT, BAS, or GST filing support", usd: 49, unit: "per filing", from: false }, // TODO: replace with real value
  { name: "Software migration", usd: 399, unit: "one-time", from: true }, // TODO: replace with real value
  { name: "Extra reviewer", usd: 149, unit: "per month", from: false }, // TODO: replace with real value
  { name: "Virtual CFO", usd: 35, unit: "per hour", from: false }, // TODO: replace with real value
] as const satisfies readonly AddOn[];

export const roleHourlyRatesUsd = {
  bookkeeper: 10, // TODO: replace with real value
  "ap-ar-specialist": 10, // TODO: replace with real value
  "staff-accountant": 12, // TODO: replace with real value
  "payroll-specialist": 12, // TODO: replace with real value
  "senior-accountant": 15, // TODO: replace with real value
  "tax-preparer": 16, // TODO: replace with real value
  "financial-analyst": 18, // TODO: replace with real value
  controller: 22, // TODO: replace with real value
  "virtual-cfo": addOns[7].usd,
} as const;

export const savingsAssumptions = {
  localHourlyCost: {
    US: 38, // TODO: replace with real value
    UK: 24, // TODO: replace with real value
    AU: 48, // TODO: replace with real value
    CA: 40, // TODO: replace with real value
    NZ: 52, // TODO: replace with real value
  } satisfies Record<PricingMarketCode, number>,
  disclaimer: "Estimates for illustration only",
} as const;