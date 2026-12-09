import type { Faq } from "./faqs";
import type { PlanId } from "./pricing";
import type { ServiceSlug } from "./services";

export type IndustrySlug =
  | "accounting-cpa-firms"
  | "construction-contractors"
  | "professional-services"
  | "manufacturing"

export type IndustryIcon =
  | "Calculator"
  | "HardHat"
  | "Briefcase"
  | "Factory"

export type Industry = {
  slug: IndustrySlug;
  title: string;
  icon: IndustryIcon;
  intro: string;
  challenges: readonly [string, string, string, string, string];
  howWeHelp: readonly [string, string, string, string, string, string];
  typicalTasks: readonly [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  software: readonly string[];
  kpis: readonly [string, string, string, string, string];
  exampleScenario: {
    title: string;
    description: string;
    isSample: true;
  };
  recommendedPlan: PlanId;
  faqs: readonly [Faq, Faq, Faq];
  relatedServices: readonly [
    ServiceSlug,
    ServiceSlug,
    ServiceSlug,
  ];
};

export const industryScenarioLabel = "Illustrative scenario";

export const industries: readonly Industry[] = [
  {
    slug: "accounting-cpa-firms",
    title: "Accounting & CPA Firms",
    icon: "Calculator",
    intro:
      "Add white-label capacity for recurring bookkeeping, close work, and tax preparation support. Your firm controls client communication, technical decisions, and final approval. We work in the software and templates you approve, so your reviewer can follow the same process across client files.",
    challenges: [
      "Several clients reach month-end or year-end at the same time.",
      "Documentation and file naming vary across preparers.",
      "Missing records delay reviewer sign-off.",
      "Managers spend review time rebuilding schedules or tracing source figures.",
      "Leave and seasonal peaks make client workloads harder to cover.",
    ],
    howWeHelp: [
      "Assign preparation and review responsibilities across the agreed client files.",
      "Use your checklist, file naming rules, and handover format.",
      "Track missing records with a named owner and next action.",
      "Index workpapers so reviewers can trace balances back to the ledger.",
      "Use reviewer comments to update recurring instructions and checklists.",
      "Keep work status visible so your firm can allocate review time before deadlines.",
    ],
    typicalTasks: [
      "Reconcile client bank and credit card accounts.",
      "Tie receivables and payables schedules to the general ledger.",
      "Prepare accrual and prepaid expense schedules using firm instructions.",
      "Roll forward balance sheet workpapers and document significant changes.",
      "Organize year-end source records by account and workpaper reference.",
      "Draft tax preparation workpapers for the firm's designated reviewer.",
      "Track preparer responses to review notes.",
      "Prepare a handover summary showing completed work and open issues.",
    ],
    software: [
      "QuickBooks Online",
      "QuickBooks Desktop",
      "Xero",
      "Sage",
      "Dext",
      "Excel",
    ],
    kpis: [
      "Client files ready for review",
      "Open reviewer comments by file",
      "Missing records by client and age",
      "Hours used by client and assignment",
      "Assignments delivered by the agreed review date",
    ],
    exampleScenario: {
      title: "Illustrative scenario — A firm with overlapping close assignments",
      description:
        "A small practice has several client closes due in the same week. The assigned accountant reconciles cash accounts, updates balance sheet schedules, and maintains a shared list of missing documents. The reviewer opens each client file with the evidence already indexed. The firm's manager can see which files are ready and direct client follow-ups to the files still waiting on records.",
      isSample: true, // TODO: Replace with an approved client scenario if available.
    },
    recommendedPlan: "team",
    faqs: [
      {
        question: "Can we keep all communication under our firm's name?",
        answer:
          "Yes. We follow your white-label communication rules, and your firm retains ownership of the client relationship.",
      },
      {
        question: "Can you use our existing review notes and workpaper templates?",
        answer:
          "Yes. Share a completed example and your review checklist so the accountant can follow your preferred format from the first assignment.",
      },
      {
        question: "Who signs off on technical positions and tax filings?",
        answer:
          "Your firm's designated reviewer approves technical positions. Your licensed preparer handles filing where required.",
      },
    ],
    relatedServices: [
      "bookkeeping",
      "month-end-year-end-close",
      "tax-preparation-support",
    ],
  },
  {
    slug: "construction-contractors",
    title: "Construction & Contractors",
    icon: "HardHat",
    intro:
      "See how each job is performing before its last bill comes in. We organize labor, supplier, and subcontractor costs using your job and cost codes. Reports show budgets, committed costs, progress billing, and retention balances so your project managers can investigate issues while work is still underway.",
    challenges: [
      "Supplier invoices often arrive without a job or cost code.",
      "Change orders can affect budgets before billing records reflect them.",
      "Retention balances stay open across periods and require follow-up.",
      "Committed purchase orders and posted costs appear in different reports.",
      "Project margins can be distorted by late labor or subcontractor costs.",
    ],
    howWeHelp: [
      "Apply your approved job codes and flag unsupported allocations.",
      "Compare posted costs and open commitments with the current job budget.",
      "Track approved change orders and identify missing billing instructions.",
      "Maintain retention schedules by contract and counterparty.",
      "Prepare job cost and work-in-progress schedules for reviewer sign-off.",
      "Give project managers a clear list of cost exceptions and open questions.",
    ],
    typicalTasks: [
      "Code supplier and subcontractor invoices by job and cost category.",
      "Match vendor bills to approved purchase orders where available.",
      "Allocate labor costs using approved time or payroll records.",
      "Update the change order register from authorized project documents.",
      "Prepare progress billing schedules from approved job records.",
      "Track customer and subcontractor retention balances separately.",
      "Reconcile work-in-progress schedules to ledger control accounts.",
      "Prepare job margin reports with notes on missing or late costs.",
    ],
    software: [
      "QuickBooks Online",
      "QuickBooks Desktop",
      "Xero",
      "Sage",
      "Excel",
      "Google Sheets",
    ],
    kpis: [
      "Actual job cost versus approved budget",
      "Committed costs remaining by job",
      "Gross margin by project",
      "Retention outstanding by project",
      "Unbilled approved change orders",
    ],
    exampleScenario: {
      title: "Illustrative scenario — Change order costs arrive before billing",
      description:
        "A contractor approves additional site work and starts receiving related bills. The progress invoice still reflects the original contract. The accountant codes the bills to the job, records the approved change order in the register, and flags the item for the project manager. The next job report shows the incurred cost and the pending billing decision together.",
      isSample: true, // TODO: Replace with an approved client scenario if available.
    },
    recommendedPlan: "growth",
    faqs: [
      {
        question: "Can you use our existing job and cost codes?",
        answer:
          "Yes. We use your approved codes and identify invoices or payroll records that need clarification before posting.",
      },
      {
        question: "Can you help with work-in-progress reporting?",
        answer:
          "Yes. We assemble cost and billing schedules using the methodology approved by your accounting reviewer and document the underlying inputs.",
      },
      {
        question: "Can you track retention on both sides of a project?",
        answer:
          "Yes. We maintain separate customer and subcontractor schedules and reconcile them against the corresponding ledger balances.",
      },
    ],
    relatedServices: [
      "accounts-payable",
      "accounts-receivable",
      "month-end-year-end-close",
    ],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    icon: "Briefcase",
    intro:
      "Connect client engagements to invoices, collections, and delivery costs. We support law firms, agencies, and consultancies with billing schedules and reporting built around their operating records. Your team can see which assignments are ready to bill, which invoices are overdue, and where project costs need review.",
    challenges: [
      "Time entries and reimbursable expenses are incomplete at billing cutoff.",
      "Retainers, milestone invoices, and recurring fees follow different billing rules.",
      "Client teams lack a clear view of disputed or overdue balances.",
      "Project reports miss contractor or staff costs recorded late.",
      "Firm leadership needs consistent reporting across partners or practice groups.",
    ],
    howWeHelp: [
      "Use approved engagement terms and time records to prepare billing schedules.",
      "Track retainer and advance balances using the accounting treatment you approve.",
      "Keep billable expenses and supporting receipts available for review.",
      "Report collection status by client or engagement owner.",
      "Connect project and contractor costs to approved engagement codes.",
      "Prepare practice or engagement reports when the underlying data supports them.",
    ],
    typicalTasks: [
      "Review approved time entries for duplicate or missing project codes.",
      "Prepare draft invoices for hourly, fixed-fee, and milestone work.",
      "Match reimbursable expenses to client billing records.",
      "Apply receipts and investigate short payments.",
      "Maintain retainer roll-forwards under approved accounting policies.",
      "Track overdue balances and billing disputes by engagement owner.",
      "Reconcile posted project costs and contractor invoices.",
      "Prepare management reports with engagement-level variance notes.",
    ],
    software: [
      "QuickBooks Online",
      "Xero",
      "FreshBooks",
      "Zoho Books",
      "Expensify",
      "Excel",
    ],
    kpis: [
      "Unbilled approved time and expenses",
      "Days sales outstanding",
      "Past-due receivables by engagement owner",
      "Gross margin by engagement where cost data is available",
      "Outstanding retainer balances",
    ],
    exampleScenario: {
      title: "Illustrative scenario — Billing delays across client projects",
      description:
        "A consultancy bills most clients monthly, but several projects also include milestone payments and reimbursable travel. The accountant builds a billing queue from signed-off time, approved expenses, and confirmed milestones. Project leads can see which invoices are ready and which need approval. The receivables schedule then connects each draft that was issued to its collection status.",
      isSample: true, // TODO: Replace with an approved client scenario if available.
    },
    recommendedPlan: "starter",
    faqs: [
      {
        question: "Can you support a mix of hourly and fixed-fee work?",
        answer:
          "Yes. We prepare billing records from your approved terms, time entries, and milestone approvals.",
      },
      {
        question: "Can you track client retainers?",
        answer:
          "We maintain schedules under your approved accounting policies. Any regulated client-money workflow requires a separately agreed scope and authorized oversight.",
      },
      {
        question: "Can we report profitability by project?",
        answer:
          "Yes, when revenue and delivery costs are recorded by project or can be allocated under rules your team has approved.",
      },
    ],
    relatedServices: [
      "accounts-receivable",
      "accounts-payable",
      "bookkeeping",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    icon: "Factory",
    intro:
      "Connect materials, work in progress, and finished goods to the numbers your finance team reviews at close. We prepare inventory reconciliations, document cost movements, and track unresolved differences. Production leaders can review material, labor, and overhead variances using the costing rules the business has approved.",
    challenges: [
      "Inventory moves between raw materials, work in progress, and finished goods.",
      "Unrecorded receipts and production movements affect close balances.",
      "Scrap and rework costs can disappear into broader accounts.",
      "Material price and labor variances need clear source references.",
      "Production reporting and the ledger can use different cutoff dates.",
    ],
    howWeHelp: [
      "Tie inventory balances to approved warehouse and production reports.",
      "Document cutoff differences and assign unresolved items for review.",
      "Prepare labor, material, and overhead schedules using your costing policy.",
      "Track scrap and adjustments where production records identify them.",
      "Reconcile receipts awaiting invoices and mismatched supplier bills.",
      "Give reviewers a period-to-period view of manufacturing cost movements.",
    ],
    typicalTasks: [
      "Reconcile raw material, work-in-progress, and finished goods balances.",
      "Match material receipts to purchase orders and supplier invoices.",
      "Review stock transfers and flag unrecorded counterpart entries.",
      "Roll forward work-in-progress balances from approved production records.",
      "Compare approved standard and actual costs where both are available.",
      "Compile scrap, rework, and stock adjustment schedules.",
      "Track outstanding goods receipts and close accruals.",
      "Prepare inventory and cost workpapers with reviewer notes.",
    ],
    software: ["NetSuite", "Sage", "QuickBooks Desktop", "Excel", "Power BI"],
    kpis: [
      "Inventory value by production stage",
      "Material price variance",
      "Direct labor cost variance",
      "Scrap cost by production period",
      "Unreconciled inventory-to-ledger difference",
    ],
    exampleScenario: {
      title: "Illustrative scenario — A production cutoff difference",
      description:
        "A manufacturer completes a batch near month-end, but the finished goods receipt appears in the system after the production report closes. The accountant traces the batch through the production and inventory records and documents the timing difference. The controller can review the proposed period treatment and see where the amount appears in the following month's reconciliation.",
      isSample: true, // TODO: Replace with an approved client scenario if available.
    },
    recommendedPlan: "dedicated",
    faqs: [
      {
        question: "Can you work with our existing costing method?",
        answer:
          "Yes. Your finance team supplies the approved costing and allocation rules. We use them to prepare schedules and explain inconsistencies.",
      },
      {
        question: "Can you reconcile work in progress?",
        answer:
          "Yes. We tie approved production records and cost schedules to the ledger and identify timing gaps or missing information for review.",
      },
      {
        question: "Can you report material and labor variances separately?",
        answer:
          "Yes, when the inputs support that breakdown. We document the approved baseline and trace the actual amounts to their source records.",
      },
    ],
    relatedServices: [
      "accounts-payable",
      "bookkeeping",
      "financial-reporting-management-accounts",
    ],
  },
];

export const featuredIndustrySlugs = [
  "accounting-cpa-firms",
  "construction-contractors",
] as const satisfies readonly IndustrySlug[];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}