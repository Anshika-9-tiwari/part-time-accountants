import { plans, pricingTerms } from "./pricing";
import { markets, site } from "./site";

export type Faq = {
  question: string;
  answer: string;
};

const common = {
  audiences: {
    question: "Who is this service for?",
    answer:
      "We support business owners and finance teams that need recurring accounting help. We also provide white-label support to accounting, CPA, and bookkeeping firms that need extra production capacity.",
  },
  trial: {
    question: "How does the free trial work?",
    answer: `Choose a defined accounting task and use ${site.trial.freeHours} free hours within ${site.trial.durationDays} days. No credit card is required, and you can decide whether to continue after reviewing the work.`,
  },
  start: {
    question: "How quickly can an accountant start?",
    answer: `We share matched profiles in ${site.onboarding.profileMatchWindow}. You can start within ${site.onboarding.startWithinBusinessDays} business days, subject to confirming the scope and arranging access.`,
  },
  overlap: {
    question: "Will the accountant work during my business hours?",
    answer: `Yes. We work ${site.workingHours.days.toLowerCase()} and arrange a daily shift overlap of at least ${site.workingHours.minimumOverlapHours} hours with your business day.`,
  },
  security: {
    question: "How do you protect our accounting data?",
    answer:
      "The accountant signs an NDA and works in your software using role-based access. We use two-factor authentication, a password manager, encrypted devices, and a VPN. We remove access and delete data at exit.",
  },
  software: {
    question: "Can you work in our existing software?",
    answer:
      "Yes. Tell us which tools you use and what the accountant needs to do in them. We match for that workflow and use the access you approve.",
  },
  review: {
    question: "Who checks the work?",
    answer:
      "A preparer completes the task and a reviewer checks it against the agreed SOP or checklist. Your team receives the output and any exceptions that require a decision.",
  },
  replacement: {
    question: "What happens if my accountant is unavailable or the match is unsuitable?",
    answer:
      "A backup accountant covers leave. If the match is unsuitable, we arrange a replacement at no extra charge and use your documented procedures to support the handover.",
  },
  contract: {
    question: "What are the contract terms?",
    answer: `Standard monthly service is ${site.contract.billingTerm.toLowerCase()} with ${site.contract.cancellationNoticeDays} days' cancellation notice and no setup fee. The annual option is a separate billing choice.`,
  },
  whiteLabel: {
    question: "Can you work as a white-label accounting team?",
    answer:
      "Yes. We work within your firm's software, templates, and review process. Your firm manages the client relationship and retains final approval.",
  },
  tax: {
    question: "Can you help prepare tax returns?",
    answer:
      "We organize records, prepare workpapers, and provide tax return preparation support. Your team or licensed preparer reviews and files the return where required.",
  },
  countries: {
    question: "Which countries do you serve?",
    answer: `We serve clients in ${new Intl.ListFormat("en-US").format(markets.map((market) => market.name))}, with the delivery team based in ${site.deliveryCountry}.`,
  },
  reporting: {
    question: "How will I know what my accountant completed?",
    answer: `You receive a ${site.reporting.daily.toLowerCase()}, a ${site.reporting.weekly.toLowerCase()}, and a ${site.reporting.monthly.toLowerCase()}. ${site.quality.invoiceDetail} documents how the hours were used.`,
  },
} satisfies Record<string, Faq>;

export const faqs = {
  home: [
    common.audiences,
    common.trial,
    common.start,
    common.overlap,
    common.software,
    common.review,
    common.security,
    common.whiteLabel,
    common.replacement,
    common.contract,
  ],
  about: [
    common.countries,
    common.review,
    common.security,
    {
      question: "How do you select accountants?",
      answer:
        "We review applications, assess technical and software skills, interview candidates, complete background checks, and provide training before assignment.",
    },
    common.whiteLabel,
  ],
  howItWorks: [
    common.start,
    {
      question: "What information do you need before matching profiles?",
      answer:
        "Send your software list, recurring tasks, approximate workload, business time zone, and any target start date. Include any access or approval restrictions.",
    },
    {
      question: "Can I interview my accountant before starting?",
      answer:
        "Yes. Use the interview to discuss a real workflow, how exceptions are raised, and which deliverables you want to review.",
    },
    common.trial,
    common.overlap,
    common.reporting,
    common.replacement,
    common.contract,
  ],
  services: [
    common.software,
    common.review,
    common.tax,
    common.countries,
    common.whiteLabel,
    common.reporting,
    {
      question: "Can you clean up an existing bookkeeping backlog?",
      answer:
        "Yes. We review the periods in scope, identify missing records, and agree on a sequence for reconciliation and review.",
    },
    {
      question: "Can you support our month-end close?",
      answer:
        "Yes. We can maintain your close checklist, prepare reconciliations and schedules, and flag unresolved items for your reviewer.",
    },
  ],
  industries: [
    common.whiteLabel,
    common.software,
    {
      question: "Can you handle sales across several online marketplaces?",
      answer:
        "We can reconcile marketplace and payment processor payouts to sales, fees, refunds, and bank deposits using the records your team provides.",
    },
    {
      question: "Can you report construction costs by project?",
      answer:
        "We can code costs using your job and cost codes, reconcile inputs, and prepare a project cost report for management review.",
    },
    {
      question: "Can you track restricted funding for a nonprofit?",
      answer:
        "We can record transactions against your approved fund and grant codes and reconcile schedules for your finance team's review.",
    },
    {
      question: "Can you use our existing industry reports?",
      answer:
        "Yes. Share the underlying data, metric definitions, and review process so we can prepare reports in the format your team uses.",
    },
  ],
  pricing: [
    {
      question: "What is the minimum Pay-As-You-Go commitment?",
      answer: `The Pay-As-You-Go plan starts at ${plans[0].minimumHours} hours.`,
    },
    {
      question: "Which currencies can I view?",
      answer: "The pricing page shows USD, GBP, AUD, and CAD.",
    },
    {
      question: "How does annual billing work?",
      answer: `Annual billing is available for monthly plans at a ${pricingTerms.annualDiscountPercent}% discount.`,
    },
    {
      question: "When are monthly invoices paid?",
      answer:
        "Monthly plans are billed in advance. You receive a time sheet with each invoice.",
    },
    {
      question: "Do unused hours roll over?",
      answer: `Unused hours roll over for ${pricingTerms.unusedHoursRolloverDays} days.`,
    },
    {
      question: "What happens if I need more hours?",
      answer: `${pricingTerms.extraHours} We agree on any extra work with you before starting it.`,
    },
    {
      question: "Which payment methods can I use?",
      answer: `Payment methods include ${new Intl.ListFormat("en-US").format(pricingTerms.paymentMethods.map((method) => method.toLowerCase()))}.`,
    },
    {
      question: "Can I request a quote for several accountants?",
      answer:
        "Yes. The Team / CPA Firm plan is scoped around your workload, review needs, and schedule.",
    },
    common.contract,
    common.trial,
  ],
  hire: [
    common.start,
    {
      question: "What if I am unsure which role to hire?",
      answer:
        "Describe the tasks and the decisions your accountant will need to make. We use that information to suggest a role and an engagement model.",
    },
    {
      question: "Can I meet the accountant before I choose?",
      answer:
        "Yes. We arrange an interview so you can discuss your software, review expectations, and working style.",
    },
    common.overlap,
    common.software,
    common.whiteLabel,
    common.replacement,
    common.trial,
  ],
  trial: [
    common.trial,
    {
      question: "What can I try during the trial?",
      answer:
        "Choose a small batch of transactions, a reconciliation, an aging report, or another task with a clear starting point and deliverable.",
    },
    {
      question: "Do I need to share live account access?",
      answer:
        "You can start with sample records when they are enough for the task. If live access is needed, we sign an NDA first and use the permissions you approve.",
    },
    {
      question: "How many trials can my company request?",
      answer: `The offer is limited to ${site.trial.maxPerCompany} trial per company.`,
    },
    {
      question: "Can I extend the trial?",
      answer: `The offer covers ${site.trial.freeHours} hours to use within ${site.trial.durationDays} days. If more work is needed, ask for a paid scope before proceeding.`,
    },
    {
      question: "What do I receive when the trial ends?",
      answer:
        "You receive the agreed deliverable, an update on time used, and a list of any items that need your review or additional records.",
    },
    {
      question: "Can I try the service before choosing a plan?",
      answer:
        "Yes. Once you review the result, you can ask for a different match, select a paid plan, or end the engagement.",
    },
    common.security,
  ],
  contact: [
    {
      question: "When will I hear back?",
      answer: `We aim to respond ${site.contact.responseTime.toLowerCase()}.`,
    },
    {
      question: "Who should I contact about an existing engagement?",
      answer: `Email ${site.contact.supportEmail} or choose Support on the contact form.`,
    },
    {
      question: "What should I include in a sales inquiry?",
      answer:
        "Include your country, accounting software, and a brief description of the help you need. You can share supporting records after agreeing on secure access.",
    },
    common.countries,
    common.trial,
  ],
} satisfies Record<string, readonly Faq[]>;