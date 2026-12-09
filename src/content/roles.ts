import { roleHourlyRatesUsd, type PlanId } from "./pricing";

export type RoleId = keyof typeof roleHourlyRatesUsd;

export type Role = {
  id: RoleId;
  title: string;
  experience: string;
  skills: readonly string[];
  software: readonly string[];
  typicalTasks: readonly string[];
  fromRateUsd: number;
};

export const roles = [
  {
    id: "bookkeeper",
    title: "Bookkeeper",
    experience: "Recurring bookkeeping and month-end reconciliation.",
    skills: ["Transaction coding", "Bank reconciliation", "Exception tracking"],
    software: ["QuickBooks Online", "Xero", "Dext"],
    typicalTasks: [
      "Categorize transactions using your chart of accounts.",
      "Reconcile bank and credit card statements.",
      "Compile missing receipts and unresolved transactions for follow-up.",
    ],
    fromRateUsd: roleHourlyRatesUsd.bookkeeper,
  },
  {
    id: "ap-ar-specialist",
    title: "AP/AR Specialist",
    experience: "Supplier invoices, customer billing, and aging schedules.",
    skills: ["Invoice matching", "Cash application", "Aging analysis"],
    software: ["BILL", "QuickBooks Online", "Stripe"],
    typicalTasks: [
      "Match supplier invoices to purchase records.",
      "Apply customer receipts and investigate short payments.",
      "Prepare aging reports and payment batches for approval.",
    ],
    fromRateUsd: roleHourlyRatesUsd["ap-ar-specialist"],
  },
  {
    id: "staff-accountant",
    title: "Staff Accountant",
    experience: "General ledger maintenance and recurring close schedules.",
    skills: ["Journal entries", "Balance sheet schedules", "Ledger review"],
    software: ["QuickBooks Desktop", "Xero", "Excel"],
    typicalTasks: [
      "Draft accrual and prepaid expense entries.",
      "Reconcile balance sheet accounts.",
      "Prepare workpapers for reviewer sign-off.",
    ],
    fromRateUsd: roleHourlyRatesUsd["staff-accountant"],
  },
  {
    id: "payroll-specialist",
    title: "Payroll Specialist",
    experience: "Payroll input checks and payroll-to-ledger reconciliation.",
    skills: ["Time-sheet validation", "Payroll reconciliation", "Exception reporting"],
    software: ["Gusto", "ADP", "Employment Hero", "Wagepoint"],
    typicalTasks: [
      "Check time sheets and log approved employee changes.",
      "Compare draft payroll outputs with source records.",
      "Reconcile payroll registers to the general ledger.",
    ],
    fromRateUsd: roleHourlyRatesUsd["payroll-specialist"],
  },
  {
    id: "senior-accountant",
    title: "Senior Accountant",
    experience: "Close coordination and review of complex account balances.",
    skills: ["Close management", "Intercompany reconciliation", "Variance review"],
    software: ["NetSuite", "Sage", "Excel"],
    typicalTasks: [
      "Maintain the month-end close checklist.",
      "Reconcile intercompany balances and escalate differences.",
      "Draft commentary on unusual balance movements.",
    ],
    fromRateUsd: roleHourlyRatesUsd["senior-accountant"],
  },
  {
    id: "tax-preparer",
    title: "Tax Preparer",
    experience: "Tax preparation support and documentation for licensed review.",
    skills: ["Workpaper preparation", "Book-to-tax mapping", "Document indexing"],
    software: ["QuickBooks Online", "Xero", "Excel"],
    typicalTasks: [
      "Tie trial balance figures to supporting schedules.",
      "Organize source records for tax preparation.",
      "Flag missing information for the licensed preparer.",
    ],
    fromRateUsd: roleHourlyRatesUsd["tax-preparer"],
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    experience: "Management reporting, budget analysis, and dashboard preparation.",
    skills: ["Variance analysis", "KPI tracking", "Forecast support"],
    software: ["Excel", "Power BI", "Fathom"],
    typicalTasks: [
      "Refresh the budget-versus-actual report.",
      "Trace material variances to account-level detail.",
      "Update dashboards using approved metric definitions.",
    ],
    fromRateUsd: roleHourlyRatesUsd["financial-analyst"],
  },
  {
    id: "controller",
    title: "Accounting Manager / Controller",
    experience: "Close oversight, review procedures, and workflow documentation.",
    skills: ["Review design", "Process documentation", "Close oversight"],
    software: ["NetSuite", "Sage", "Excel"],
    typicalTasks: [
      "Review reconciliations and track open issues.",
      "Document approval responsibilities and close handoffs.",
      "Coordinate the management reporting package.",
    ],
    fromRateUsd: roleHourlyRatesUsd.controller,
  },
  {
    id: "virtual-cfo",
    title: "Virtual CFO",
    experience: "Cash planning, management reporting, and scenario modeling.",
    skills: ["Cash flow forecasting", "Scenario analysis", "Management reporting"],
    software: ["Excel", "Google Sheets", "Fathom"],
    typicalTasks: [
      "Maintain a rolling cash forecast.",
      "Model changes in hiring or operating costs.",
      "Summarize financial trade-offs for management review.",
    ],
    fromRateUsd: roleHourlyRatesUsd["virtual-cfo"],
  },
] as const satisfies readonly Role[];

export const engagementModels = [
  {
    title: "Hourly",
    planIds: ["payg"],
    description: "Start with a defined project and agree on its hours and deliverables.",
  },
  {
    title: "Part-time",
    planIds: ["starter", "growth"],
    description: "Reserve monthly hours for a recurring checklist and reporting cycle.",
  },
  {
    title: "Full-time",
    planIds: ["dedicated"],
    description: "Assign daily processing, close support, and reporting to a dedicated accountant.",
  },
  {
    title: "Team",
    planIds: ["team"],
    description: "Coordinate multiple workloads with agreed preparation and review responsibilities.",
  },
] as const satisfies readonly {
  title: string;
  planIds: readonly PlanId[];
  description: string;
}[];