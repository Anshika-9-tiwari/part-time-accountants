import type { RoleId } from "./roles";

export type LeadershipProfile = {
  name: string;
  title: string;
  bio: string;
  isSample: true;
};

export type AccountantProfile = {
  name: string;
  roleId: RoleId;
  focus: string;
  software: readonly string[];
  exampleAssignment: string;
  isSample: true;
};

export const sampleProfileLabel = "Illustrative profile";

export const leadershipTeam = [
  {
    name: "Aarav M.",
    title: "Head of Client Delivery",
    bio:
      "Oversees account handovers, staffing coverage, and the monthly review process. Helps clients and delivery teams agree on who owns each task and approval.",
    isSample: true, // TODO: replace with an approved team profile
  },
  {
    name: "Meera S.",
    title: "Head of Accounting Quality",
    bio:
      "Maintains reviewer checklists and works with accountants to document recurring errors, unresolved questions, and improvements to the close process.",
    isSample: true, // TODO: replace with an approved team profile
  },
  {
    name: "Rohan P.",
    title: "Head of Talent and Training",
    bio:
      "Coordinates technical assessments, software exercises, and role-specific training. Uses client requirements to guide the matching process.",
    isSample: true, // TODO: replace with an approved team profile
  },
  {
    name: "Nisha V.",
    title: "Head of Client Operations",
    bio:
      "Coordinates access requests, reporting schedules, and account communications. Tracks open handover items and keeps the client's point of contact informed.",
    isSample: true, // TODO: replace with an approved team profile
  },
] as const satisfies readonly LeadershipProfile[];

export const accountantProfiles = [
  {
    name: "Anika R.",
    roleId: "bookkeeper",
    focus: "Weekly bookkeeping and reconciliations",
    software: ["QuickBooks Online", "Dext"],
    exampleAssignment:
      "Clear a bank reconciliation backlog and leave a list of transactions awaiting receipts.",
    isSample: true, // TODO: replace with an approved accountant profile
  },
  {
    name: "Dev K.",
    roleId: "ap-ar-specialist",
    focus: "Supplier invoices and customer aging",
    software: ["BILL", "Xero", "Stripe"],
    exampleAssignment:
      "Prepare supplier payment batches for approval and reconcile customer receipts against invoices.",
    isSample: true, // TODO: replace with an approved accountant profile
  },
  {
    name: "Kavya N.",
    roleId: "staff-accountant",
    focus: "General ledger and balance sheet schedules",
    software: ["QuickBooks Desktop", "Excel"],
    exampleAssignment:
      "Reconcile prepaid expenses and prepare a roll-forward schedule for the month-end reviewer.",
    isSample: true, // TODO: replace with an approved accountant profile
  },
  {
    name: "Ishan B.",
    roleId: "payroll-specialist",
    focus: "Payroll inputs and ledger reconciliation",
    software: ["Gusto", "ADP", "Excel"],
    exampleAssignment:
      "Check payroll inputs, reconcile the register to the ledger, and flag exceptions before approval.",
    isSample: true, // TODO: replace with an approved accountant profile
  },
  {
    name: "Leena T.",
    roleId: "senior-accountant",
    focus: "Month-end close and intercompany balances",
    software: ["NetSuite", "Sage", "Excel"],
    exampleAssignment:
      "Maintain a close checklist and deliver an exception log alongside account reconciliations.",
    isSample: true, // TODO: replace with an approved accountant profile
  },
  {
    name: "Ravi G.",
    roleId: "financial-analyst",
    focus: "Budget tracking and management reports",
    software: ["Power BI", "Excel", "Fathom"],
    exampleAssignment:
      "Refresh the monthly budget-versus-actual package and document the sources of major variances.",
    isSample: true, // TODO: replace with an approved accountant profile
  },
] as const satisfies readonly AccountantProfile[];