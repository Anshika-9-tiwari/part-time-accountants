import { site } from "./site";

export const servicesPage = {
  metadata: {
    title: "Remote Accounting and Bookkeeping Services",
    description:
      "Explore 12 accounting services, from bookkeeping and reconciliations to month-end close, payroll, reporting, and tax preparation support.",
  },
  hero: {
    eyebrow: "Accounting Services",
    title: "Choose the accounting work you need covered",
    description:
      "Give recurring bookkeeping, payables, receivables, or month-end work a clear owner. You can also start with a defined project, such as cleaning up a backlog or moving to new software. We agree on the deliverables, work in your approved systems, and prepare the results for your reviewer.",
    image: {
      src: "/images/hero-home.png",
      alt: "An accountant reviewing a financial schedule beside a laptop",
      priority: true,
    },
  },
  directory: {
    eyebrow: "Service Directory",
    title: "Find a service by task or outcome",
    description:
      "Choose a category to narrow the list. If you know the issue but are unsure which service fits, start with the result you need. An unexplained bank balance calls for reconciliation. A report that arrives late may point to missing close schedules. Payments waiting on approval may need a clearer payables process.",
    allLabel: "All services",
    filterLabel: "Filter accounting services by category",
  },
  markets: {
    eyebrow: "Market Support",
    title: "Prepare workpapers that fit your review process",
    description:
      "Choose your market for examples of the accounting records and schedules we support. At discovery, tell us which entities, periods, and reporting requirements are in scope. Your team supplies the accounting policies and tax instructions. We use those instructions to prepare schedules, document differences, and flag decisions for your authorized reviewer.",
  },
  software: {
    eyebrow: "Software",
    title: "Work inside the systems you already use",
    description:
      "A single assignment can span more than one tool. For example, supplier bills may originate in an intake platform, payments may appear in a bank feed, and approvals may sit in a separate system. During onboarding, we identify the source for each step and agree on who can create entries, who can approve them, and which records support the final review.",
    groups: [
      { title: "Accounting", tools: site.software.accounting },
      { title: "Payroll", tools: site.software.payroll },
      { title: "Bills and expenses", tools: site.software.billsAndExpenses },
      { title: "E-commerce and payments", tools: site.software.ecommerceAndPayments },
      { title: "Reporting", tools: site.software.reporting },
    ],
  },
  monthly: {
    eyebrow: "A Typical Month",
    title: "See how recurring accounting work progresses",
    description:
      "Use this example to plan the handoffs for a monthly engagement. A project assignment or a business with a different close calendar may follow a different sequence. We agree on the dates and dependencies before recurring work begins.",
    weeks: [
      {
        label: "Week 1",
        title: "Confirm opening priorities",
        body:
          "Review the previous period's open items and confirm the accounts, entities, and deadlines in scope. Check that source files are available and send one list of missing records to the people who can provide them.",
      },
      {
        label: "Week 2",
        title: "Process transactions and clear routine exceptions",
        body:
          "Update the agreed ledgers or schedules, match documents, and reconcile available activity. Group coding questions and discrepancies by owner so your team can resolve related items together.",
      },
      {
        label: "Week 3",
        title: "Prepare review schedules",
        body:
          "Tie the supporting schedules to the ledger, investigate material differences, and prepare draft adjustments if the engagement includes them. Identify the entries awaiting approval before the review window.",
      },
      {
        label: "Week 4",
        title: "Complete the handover",
        body:
          "Give the reviewer the completed schedules and the status of remaining items. Use their feedback to update the checklist for the next cycle, especially where records, approvals, or instructions arrived late.",
      },
    ],
  },
  quality: {
    eyebrow: "Quality Checks",
    title: "Know how the work was prepared and reviewed",
    description: `${site.quality.review}. We agree on the evidence and checks expected for the assignment before starting recurring work.`,
    steps: [
      {
        title: "Agree on the checklist",
        body:
          "Define the output, the source records, and the approval boundaries. For a bank reconciliation, that includes the statement date, the ledger account, and how to handle unexplained items.",
      },
      {
        title: "Record the evidence and exceptions",
        body:
          "The preparer documents the source figures and flags anything that needs action. The reviewer checks the work against the instructions and records corrections or follow-up questions.",
      },
      {
        title: "Hand over the result",
        body: `See which items are complete and which need a decision. ${site.quality.invoiceDetail} shows how the hours were used, which helps your team review scope and capacity for the next period.`,
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Choose hours once you know the scope",
    description:
      "A short assignment can suit hourly support. A recurring checklist may suit a monthly plan. Start with the number of accounts or entities, the expected transaction volume, and the work your team wants ready at each review. Ask us to confirm the scope and rate before work begins, especially when an assignment needs a specialist or includes historical periods.",
    linkLabel: "View pricing and engagement options",
  },
  cta: {
    title: "Try the service on a task you already need to complete",
    description: `Use ${site.trial.freeHours} free hours within ${site.trial.durationDays} days. Choose a task with a clear starting point and an output your team can review. We agree on the scope and sign an NDA before accessing your data.`,
  },
} as const;

export const serviceDetail = {
  tasks: {
    eyebrow: "Scope",
    title: "Tasks we can cover",
    description:
      "Choose the tasks you want to assign. During scoping, tell us where the source records live, which steps your team already handles, and which decisions require approval.",
  },
  deliverables: {
    eyebrow: "Outputs",
    title: "What you can expect to receive",
    description:
      "These are typical outputs and frequencies. We confirm the schedule around your deadlines and the availability of source records.",
    outputLabel: "Deliverable",
    frequencyLabel: "Typical frequency",
  },
  benefits: {
    title: "How this helps your team",
  },
  audience: {
    title: "Who this service is for",
  },
  market: {
    eyebrow: "Market Notes",
    title: "What the scope can include in your market",
    description:
      "Select your market for an example of how this service fits local workflows. We follow the accounting policies, templates, and reporting instructions your team supplies.",
  },
  software: {
    eyebrow: "Software",
    title: "Tools we can work with",
    description:
      "We confirm which system is the source of record and which reports should support the review. If the work relies on exports, we agree on who provides them and when they are due.",
  },
  pricing: {
    title: "Sample starting price",
    description:
      "Your quote depends on the volume of records, the service frequency, the condition of the books, and any specialist or reviewer time the assignment needs.",
    linkLabel: "See pricing options",
  },
  process: {
    eyebrow: "Getting Started",
    title: "Start with a clearly defined assignment",
    steps: [
      {
        title: "Agree on the task and the review standard",
        body:
          "Share a recent example of the work, a checklist if you have one, and the result you expect. We confirm the records needed and name the people who can answer questions or approve changes.",
      },
      {
        title: "Use the trial to review the work",
        body: `Choose a task that fits the ${site.trial.freeHours} free hours. The accountant completes the agreed work, records time used, and identifies issues that still need a decision. Your team reviews the result before choosing what to do next.`,
      },
      {
        title: "Set the schedule and confirm the handover",
        body:
          "If you continue, we agree on recurring dates, owners, and the format for updates. Your team knows where to find completed records and who to contact when an approval or source document is missing.",
      },
    ],
  },
  related: {
    eyebrow: "Related Services",
    title: "Explore work that often goes with this service",
  },
} as const;