import { faqs } from "./faqs";
import { plans, pricingMarkets, pricingTerms } from "./pricing";
import { site } from "./site";

const currencies = new Intl.ListFormat("en-US").format(
  pricingMarkets.map(({ currency }) => currency),
);

export const pricingPage = {
  metadata: {
    title: "Part-Time Accountant Pricing and Plans",
    description:
      "Compare hourly and monthly accounting plans in USD, GBP, AUD, CAD, and NZD. Estimate costs, review what's included, and choose a free trial task.",
  },
  hero: {
    eyebrow: "Pricing",
    title: "Choose accounting hours that fit your workload",
    description:
      "Compare hourly, monthly, and team arrangements for bookkeeping, reconciliations, payables, reporting, and close support. Use the sample prices to plan your budget, then confirm the workload and rate before work begins.",
  },
  plans: {
    eyebrow: "Plans",
    title: "Compare five ways to get accounting support",
    description: `View plan prices in ${currencies}. Use Pay-As-You-Go when you can define the scope up front. Choose a monthly plan when work repeats each week or close cycle, and ask for a team quote when several files or entities need coverage.`,
    currencyLabel: "Plan currency",
    billingLabel: "Billing period",
    monthlyLabel: "Monthly",
    annualLabel: `Annual · Save ${pricingTerms.annualDiscountPercent}%`,
    annualNote:
      "Annual pricing applies to Starter, Growth, and Dedicated. Those cards show the monthly equivalent and the amount billed annually.",
    sampleNote:
      "Illustrative plan rates. Confirm your scope, currency, and final quote before committing.",
  },
  inclusions: {
    eyebrow: "Included",
    title: "What every plan includes",
    description:
      "Your accountant works from an agreed task list and your reviewer can see how the output was prepared. An account manager coordinates the handover, helps resolve questions about hours or scope, and reviews whether to adjust coverage as the work changes.",
  },
  comparison: {
    eyebrow: "Plan Comparison",
    title: "Compare hours, coverage, and support",
    description:
      "Recurring hours work best when you can name the tasks that need doing and how often they come up. If the workload varies by period, use the comparison to decide whether to reserve monthly capacity or start with a defined block of work.",
    rows: [
      {
        label: "Best fit",
        values: {
          payg: "A defined task or short-term project",
          starter: "A focused recurring checklist",
          growth: "Bookkeeping plus additional accounting tasks",
          dedicated: "Daily coverage across a broader workload",
          team: "Several client files, entities, or roles",
        },
      },
      {
        label: "Hours",
        values: {
          payg: `${plans[0].minimumHours}-hour minimum`,
          starter: `${plans[1].hours} hours per month`,
          growth: `${plans[2].hours} hours per month`,
          dedicated: `${plans[3].hours} hours per month`,
          team: "Agreed during scoping",
        },
      },
      {
        label: "Billing",
        values: {
          payg: "Hourly rate",
          starter: "Monthly or annual",
          growth: "Monthly or annual",
          dedicated: "Monthly or annual",
          team: "Custom quote",
        },
      },
      {
        label: "Dedicated accountant",
        values: { payg: "Included", starter: "Included", growth: "Included", dedicated: "Included", team: "Included" },
      },
      {
        label: "Account manager",
        values: { payg: "Included", starter: "Included", growth: "Included", dedicated: "Included", team: "Included" },
      },
      {
        label: "Reviewer check",
        values: { payg: "Included", starter: "Included", growth: "Included", dedicated: "Included", team: "Included" },
      },
      {
        label: "NDA and time sheets",
        values: { payg: "Included", starter: "Included", growth: "Included", dedicated: "Included", team: "Included" },
      },
      {
        label: "Replacement guarantee",
        values: { payg: "Included", starter: "Included", growth: "Included", dedicated: "Included", team: "Included" },
      },
      {
        label: "Free trial",
        values: {
          payg: `${site.trial.freeHours} hours`,
          starter: `${site.trial.freeHours} hours`,
          growth: `${site.trial.freeHours} hours`,
          dedicated: `${site.trial.freeHours} hours`,
          team: `${site.trial.freeHours} hours`,
        },
      },
    ],
  },
  roles: {
    eyebrow: "Hourly Rates by Role",
    title: "Choose the skills the assignment requires",
    description:
      "Routine transaction coding, payroll reconciliations, and forecast modeling need different skills. Describe the task and the decisions it involves before choosing a role. The rates below are illustrative USD starting rates by role. The plan selector above shows packaged engagement prices.",
  },
  addOns: {
    eyebrow: "Add-ons",
    title: "Price occasional projects separately",
    description:
      "A backlog, migration, or extra review can change the hours needed for a month. Agree on the affected periods, the records available, and the finished output before adding the work. The prices below are illustrative USD figures.",
  },
  localHire: {
    eyebrow: "Hiring Costs",
    title: "What to include when comparing with a local full-time hire",
    description:
      "Start with the hours of work you actually need to cover. Then list the costs your business would incur under each arrangement. Include only the amounts that apply to your situation, and check which costs you pay separately from the quoted rate.",
    items: [
      {
        title: "Salary",
        body:
          "Use the expected base pay for the level of experience required. Compare it with the quoted rate for the accounting tasks and hours you choose.",
      },
      {
        title: "Employer payroll costs",
        body:
          "Include employer contributions or payroll taxes that apply to your local employment arrangement. Confirm the amount with your payroll team.",
      },
      {
        title: "Benefits and paid leave",
        body:
          "Account for the benefits you provide and any coverage you need while an employee is away. Ask how leave coverage is handled in the service quote.",
      },
      {
        title: "Recruiting and onboarding",
        body:
          "Consider job advertising, screening, interviews, and training. Both arrangements need documented instructions and time from your internal reviewer.",
      },
      {
        title: "Software and access",
        body:
          "Check whether an additional user seat or reporting license is needed. Your accounting tools may charge separately for the access you approve.",
      },
      {
        title: "Equipment and office costs",
        body:
          "Include equipment, support, and office space if they are incremental costs for the hire. Use the figures that apply to your actual setup.",
      },
    ],
  },
  calculator: {
    eyebrow: "Savings Calculator",
    title: "Compare the same hours at two rates",
    description:
      "Select your country, enter the weekly hours you need, and adjust the local hourly cost to match your situation. The estimate compares those hours with the sample Pay-As-You-Go rate. Use it as a budget comparison before choosing a plan.",
  },
  billing: {
    eyebrow: "Billing Terms",
    title: "Review billing before work begins",
    items: [
      {
        title: "Monthly billing",
        body: `${pricingTerms.monthlyBilling} Review the agreed hours and tasks when each period starts. ${site.quality.invoiceDetail} shows how time was used.`,
      },
      {
        title: "Annual billing",
        body: `The annual option applies a ${pricingTerms.annualDiscountPercent}% discount to monthly plan rates. Review the annual commitment and total before choosing this option.`,
      },
      {
        title: "Unused hours",
        body: `Unused hours roll over for ${pricingTerms.unusedHoursRolloverDays} days. Use the time sheets to keep track of hours and agree on which work should use any remaining time.`,
      },
      {
        title: "Extra hours",
        body: `${pricingTerms.extraHours} We confirm the additional work and hours with you before starting it.`,
      },
      {
        title: "Cancellation notice",
        body: `Standard monthly service is ${site.contract.billingTerm.toLowerCase()} with ${site.contract.cancellationNoticeDays} days' notice and no setup fee.`,
      },
      {
        title: "Payment methods",
        body: `Payment options include ${new Intl.ListFormat("en-US").format(pricingTerms.paymentMethods)}. Confirm the final currency and payment instructions before paying.`,
      },
    ],
  },
  cta: {
    title: "Try the work before choosing a plan",
    description: `Use ${site.trial.freeHours} free hours within ${site.trial.durationDays} days to try a reconciliation, reporting schedule, or other defined task. Review the result and the time used before deciding how much ongoing coverage you need.`,
  },
} as const;

export const pricingPageFaqs = [
  ...faqs.pricing.slice(0, 1),
  {
    question: "Which currencies can I view?",
    answer: `Plan prices are available in ${currencies}. Role and add-on examples are displayed in USD.`,
  },
  ...faqs.pricing.slice(2),
];