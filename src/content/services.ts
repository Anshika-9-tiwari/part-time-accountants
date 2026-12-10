import type { Faq } from "./faqs";
import { addOns, roleHourlyRatesUsd } from "./pricing";
import type { MarketCode } from "./site";

export const serviceCategories = {
  operations: "Accounting Operations",
  reporting: "Close & Reporting",
  compliance: "Payroll & Tax Support",
  projects: "Projects & Advisory",
} as const;

export type ServiceCategory = keyof typeof serviceCategories;

export type ServiceSlug =
  | "bookkeeping"
  | "accounts-payable"
  | "accounts-receivable"
  | "payroll-processing"
  | "month-end-year-end-close"
  | "financial-reporting-management-accounts"
  | "tax-preparation-support"
  | "catch-up-clean-up-bookkeeping"
  | "accounting-software-setup-migration";

export type ServiceIcon =
  | "BookOpen"
  | "Receipt"
  | "FileText"
  | "Users"
  | "CalendarCheck"
  | "BarChart3"
  | "FileCheck"
  | "History"
  | "Settings";

export type DeliverableFrequency =
  | "daily"
  | "weekly"
  | "monthly"
  | "quarterly"
  | "yearly";

export type ServiceDeliverable = {
  title: string;
  frequency: DeliverableFrequency;
};

export type ServicePrice = {
  amount: number;
  currency: "USD";
  unit: string;
  from: boolean;
};

export type Service = {
  slug: ServiceSlug;
  title: string;
  category: ServiceCategory;
  icon: ServiceIcon;
  shortDescription: string;
  longDescription: readonly [string, string, string?];
  tasks: readonly string[];
  deliverables: readonly ServiceDeliverable[];
  benefits: readonly [string, string, string, string];
  whoItIsFor: readonly [string, string, string];
  software: readonly string[];
  countryNotes: Readonly<Record<MarketCode, string>>;
  startingPrice: ServicePrice;
  faqs: readonly [Faq, Faq, Faq, Faq];
  relatedSlugs: readonly [ServiceSlug, ServiceSlug, ServiceSlug];
};

export const services: readonly Service[] = [
  {
    slug: "bookkeeping",
    title: "Bookkeeping",
    category: "operations",
    icon: "BookOpen",
    shortDescription:
      "Keep transactions coded, accounts reconciled, and missing records visible throughout the month.",
    longDescription: [
      "Give your finance team a set of books it can review without first sorting through a month's worth of uncategorized transactions. Your bookkeeper works in your accounting system, follows your chart of accounts, and records bank, card, sales, and expense activity from the sources you approve. We agree on how often to process transactions and who should answer coding questions before recurring work begins.",
      "Each period ends with evidence your reviewer can follow. The bookkeeper reconciles the accounts in scope, links records where the software supports it, and logs items that need clarification. Your team can see which accounts are ready, which balances need explanation, and which records are still missing. Accounting firms can supply their own templates and review steps so the work fits their existing client workflow.",
    ],
    tasks: [
      "Review imported bank and credit card transactions for completeness.",
      "Apply approved account, department, project, or location codes.",
      "Match available receipts and invoices to ledger entries.",
      "Record transfers and clear the corresponding entries on both accounts.",
      "Post approved recurring entries and document their source.",
      "Reconcile bank and credit card accounts to statements.",
      "Review uncategorized items and raise questions in one shared list.",
      "Prepare the ledger and supporting schedules for the period review.",
    ],
    deliverables: [
      {
        title: "Updated transaction register for accounts in scope",
        frequency: "daily",
      },
      { title: "Missing records and coding questions", frequency: "weekly" },
      { title: "Bank and card reconciliation reports", frequency: "monthly" },
      {
        title: "Unresolved ledger items and assigned owners",
        frequency: "monthly",
      },
      {
        title: "Trial balance and supporting records for review",
        frequency: "monthly",
      },
    ],
    benefits: [
      "See open bookkeeping questions during the month, while source information is easier to obtain.",
      "Give reviewers a traceable explanation for unusual balances and material corrections.",
      "Apply consistent coding across accounts, locations, and reporting periods.",
      "Free internal staff to focus on exceptions, approvals, and business decisions.",
    ],
    whoItIsFor: [
      "Owners whose operating accounts need a dependable weekly bookkeeping routine.",
      "Small finance teams that need regular transaction processing and reconciliations.",
      "Accounting firms assigning recurring client bookkeeping to a white-label team.",
    ],
    software: [
      "QuickBooks Online",
      "QuickBooks Desktop",
      "Xero",
      "Sage",
      "Dext",
    ],
    countryNotes: {
      US: "Maintain ledger categories and documentation under your US accounting policies.",
      UK: "Apply your approved VAT codes and retain source records for review.",
      AU: "Map transactions to approved GST codes and maintain BAS support schedules.",
      CA: "Track approved GST/HST and provincial sales tax codes where applicable.",
      NZ: "Apply your approved GST codes and maintain supporting records for review.",
    },
    startingPrice: {
      amount: roleHourlyRatesUsd.bookkeeper,
      currency: "USD",
      unit: "per hour",
      from: true,
    },
    faqs: [
      {
        question: "Can you use our existing chart of accounts?",
        answer:
          "Yes. We follow your current mapping and document suggested changes for approval before applying them.",
      },
      {
        question: "What happens if a receipt is missing?",
        answer:
          "We log the transaction, identify the supporting record needed, and follow your agreed treatment while it is pending.",
      },
      {
        question: "Can our own accountant review the books?",
        answer:
          "Yes. We prepare the reconciliations and supporting notes in the agreed format so your accountant can review them.",
      },
      {
        question: "Can you handle historical months as well?",
        answer:
          "Yes. We scope the backlog separately, agree on which periods to address first, and hand over reconciled months as they are completed.",
      }, 
    ],
    relatedSlugs: ["catch-up-clean-up-bookkeeping", "month-end-year-end-close", "accounts-receivable"],
  },
  {
    slug: "accounts-payable",
    title: "Accounts Payable",
    category: "operations",
    icon: "Receipt",
    shortDescription:
      "Move supplier bills from intake to approval with a record of what is due, disputed, or ready to pay.",
    longDescription: [
      "A payable is ready for approval when the reviewer can see who supplied the goods or services, what was ordered, how the bill was coded, and whether the amount agrees with supporting records. We organize bill intake, enter bills using your coding rules, and match them to purchase orders or receiving records when those documents are available. Discrepancies stay visible in an exception list until an authorized person resolves them.",
      "We prepare payment batches around your agreed schedule and show your approver what is due, which credits are available, and which bills are on hold. You retain control of payment release and supplier bank details. The accountant records confirmed payments and reconciles supplier statements so the same issue does not return as a surprise during close.",
    ],
    tasks: [
      "Collect supplier bills and record the date received.",
      "Check invoice references for potential duplicates.",
      "Match bills to purchase orders and receiving records where available.",
      "Code bills by account, cost center, location, or project.",
      "Route exceptions to the responsible approver.",
      "Apply approved supplier credits to open balances.",
      "Prepare payment batches and document bills placed on hold.",
      "Reconcile supplier statements and track unexplained differences.",
    ],
    deliverables: [
      { title: "Bill intake and approval queue", frequency: "daily" },
      { title: "Invoice discrepancy and hold report", frequency: "weekly" },
      {
        title: "Proposed payment batch with supporting records",
        frequency: "weekly",
      },
      { title: "Accounts payable aging by supplier", frequency: "monthly" },
      {
        title: "Supplier statement reconciliation summary",
        frequency: "monthly",
      },
    ],
    benefits: [
      "See which bills can be approved and which need action before the payment run.",
      "Reduce duplicate entries by checking supplier references and open balances.",
      "Give approvers the records they need to make timely payment decisions.",
      "Carry unresolved supplier items into close with an owner and a clear explanation.",
    ],
    whoItIsFor: [
      "Businesses processing bills across several inboxes or locations.",
      "Finance teams that need help preparing payment runs.",
      "Accounting firms managing client payables under defined approval controls.",
    ],
    software: ["BILL", "QuickBooks Online", "Xero", "NetSuite", "Ramp"],
    countryNotes: {
      US: "Maintain vendor records and organize payment data for your 1099 preparation process.",
      UK: "Track supplier invoice evidence and approved VAT treatment for review.",
      AU: "Record supplier tax invoice evidence and GST exceptions.",
      CA: "Track supplier invoice support and applicable sales tax coding.",
      NZ: "Maintain supplier invoice evidence and approved GST treatment for review.",
    },
    startingPrice: {
      amount: roleHourlyRatesUsd["ap-ar-specialist"],
      currency: "USD",
      unit: "per hour",
      from: true,
    },
    faqs: [
      {
        question: "Who releases supplier payments?",
        answer:
          "Your authorized approver releases payments. We prepare the batch and supporting records for that decision.",
      },
      {
        question: "Can you work with purchase orders?",
        answer:
          "Yes. We can match bills to purchase orders and receipts where your system and source documents support the match.",
      },
      {
        question: "What happens when a supplier requests new bank details?",
        answer:
          "We flag the request and refer it to your authorized team for independent verification under your supplier change process.",
      },
      {
        question: "Can you prioritize urgent bills?",
        answer:
          "Yes. We can flag urgent due dates and exceptions in the queue for your approver to review.",
      },
    ],
    relatedSlugs: [
      "bookkeeping",
      "accounts-receivable",
      "month-end-year-end-close",
    ],
  },
  {
    slug: "accounts-receivable",
    title: "Accounts Receivable",
    category: "operations",
    icon: "FileText",
    shortDescription:
      "Keep invoices, receipts, disputes, and overdue balances visible in one reviewable workflow.",
    longDescription: [
      "Give your team a clear view of what customers owe and which balances need attention. We prepare invoices from approved billing instructions, match receipts against open invoices, and separate unapplied cash, disputes, and partial payments into a review queue. If your team uses a billing platform, we compare activity there with the accounting ledger so duplicate invoices and timing differences can be investigated.",
      "We prepare aging reports that show who owns the next step. Your accountant can group balances by customer or team, record promises to pay, and draft reminders using approved wording. Your team decides how to handle disputed invoices, credits, write-offs, and sensitive customer communications. At close, the receivables schedule ties back to the ledger with explanations for open differences.",
    ],
    tasks: [
      "Prepare invoices using approved billing instructions and customer records.",
      "Check credit terms and invoice contact details against approved records.",
      "Match bank and processor receipts to open invoices.",
      "Investigate short payments, overpayments, and unapplied cash.",
      "Prepare approved credit memos and track their application.",
      "Maintain the customer dispute and follow-up log.",
      "Draft reminders using your approved templates and escalation rules.",
      "Reconcile the receivables aging report to the general ledger.",
    ],
    deliverables: [
      { title: "Invoice and receipts register", frequency: "daily" },
      { title: "Unapplied cash and short-payment report", frequency: "weekly" },
      { title: "Overdue invoice follow-up list", frequency: "weekly" },
      { title: "Receivables aging by customer", frequency: "monthly" },
      { title: "Receivables-to-ledger reconciliation", frequency: "monthly" },
    ],
    benefits: [
      "Identify balances that need a reminder, a dispute decision, or a payment match.",
      "Give account managers a shared record of customer follow-ups.",
      "Keep customer balances accurate when receipts include partial payments or deductions.",
      "Give your reviewer a clear reconciliation between aging and the ledger.",
    ],
    whoItIsFor: [
      "Service businesses with recurring or milestone-based customer invoices.",
      "Distributors that manage credit terms and deductions across customer accounts.",
      "Finance teams with aging balances or receipts waiting to be applied.",
    ],
    software: ["QuickBooks Online", "Xero", "FreshBooks", "NetSuite", "Stripe"],
    countryNotes: {
      US: "Use your billing terms and approved sales tax mappings.",
      UK: "Check invoice records against your approved VAT invoicing procedures.",
      AU: "Track GST coding and exceptions on customer invoice data.",
      CA: "Separate approved federal and provincial tax amounts where relevant.",
      NZ: "Apply your approved GST codes and maintain supporting records for review.",
    },
    startingPrice: {
      amount: roleHourlyRatesUsd["ap-ar-specialist"],
      currency: "USD",
      unit: "per hour",
      from: true,
    },
    faqs: [
      {
        question: "Can you help with overdue invoices?",
        answer:
          "Yes. We identify overdue balances, draft reminders, and update the follow-up log according to your instructions.",
      },
      {
        question: "Can you process credits?",
        answer:
          "We can prepare and apply credit memos after your team approves the reason and amount.",
      },
      {
        question: "How are customer disputes handled?",
        answer:
          "We document the issue, gather the available supporting records, and assign it to the person authorized to make a decision.",
      },
      {
        question: "Can you reconcile online payments?",
        answer:
          "Yes. We can match receipts from supported processors and explain fees, refunds, or timing differences.",
      },
    ],
    relatedSlugs: [
      "accounts-payable",
      'accounting-software-setup-migration',
      "financial-reporting-management-accounts",
    ],
  },
  {
    slug: "payroll-processing",
    title: "Payroll Processing",
    category: "compliance",
    icon: "Users",
    shortDescription:
      "Check payroll inputs, prepare each run for approval, and reconcile payroll amounts to the ledger.",
    longDescription: [
      "Payroll preparation starts with approved inputs. We organize time records, pay changes, employee updates, and deductions for your payroll system. Before the run goes to your approver, we compare input totals with the draft register and flag changes that need explanation, such as a missing time sheet, a duplicate allowance, or a difference from the previous period.",
      "After payroll is approved and processed, we prepare the related journal and reconcile net pay, deductions, employer costs, and clearing balances to available records. Your authorized team controls payroll release and reviews reporting or filing obligations. We keep a record of changes, exceptions, and approvals so your reviewer can trace amounts without rebuilding the run from emails.",
    ],
    tasks: [
      "Collect approved time sheets, pay changes, and employee updates.",
      "Check for missing inputs and duplicate entries.",
      "Prepare payroll inputs in the agreed system or template.",
      "Compare draft payroll totals with approved source records.",
      "Flag unusual movements in gross pay, deductions, or net pay.",
      "Prepare the payroll register and exception list for approval.",
      "Draft payroll journals and reconcile payroll clearing balances.",
      "Organize payroll records for period-end and year-end review.",
    ],
    deliverables: [
      {
        title: "Payroll inputs and outstanding approvals log",
        frequency: "weekly",
      },
      { title: "Payroll variance and exception report", frequency: "weekly" },
      { title: "Payroll journal for posting or review", frequency: "monthly" },
      {
        title: "Payroll liability and clearing account reconciliation",
        frequency: "monthly",
      },
      { title: "Year-end payroll workpapers", frequency: "yearly" },
    ],
    benefits: [
      "Spot missing inputs and unusual payroll movements before approval.",
      "Keep recurring payroll checks and handoffs in a documented routine.",
      "Give finance a clear link between payroll registers and ledger postings.",
      "Prepare supporting schedules for year-end review using the same source records.",
    ],
    whoItIsFor: [
      "Small businesses that already use a payroll platform and need processing support.",
      "Finance teams reconciling payroll across departments or entities.",
      "Accounting firms that need payroll workpapers prepared for their reviewers.",
    ],
    software: [
      "Gusto",
      "ADP",
      "Paychex",
      "BrightPay",
      "Employment Hero",
      "Wagepoint",
    ],
    countryNotes: {
      US: "Prepare payroll schedules supporting W-2 and Forms 941 and 940 review.",
      UK: "Support PAYE and RTI workflows using approved payroll data.",
      AU: "Prepare Single Touch Payroll and superannuation support schedules.",
      CA: "Organize payroll remittance records and T4 and T4A support.",
      NZ: "Prepare payroll schedules supporting PAYE and KiwiSaver review.",
    },
    startingPrice: {
      amount: addOns[3].usd,
      currency: "USD",
      unit: addOns[3].unit,
      from: addOns[3].from,
    }, 
    faqs: [
      {
        question: "Who approves and releases payroll?",
        answer:
          "Your authorized payroll approver reviews the draft and controls release. We prepare inputs and flag differences.",
      },
      {
        question: "Can you handle a weekly or monthly pay cycle?",
        answer:
          "We agree on the submission, review, and approval timetable for your current pay cycle.",
      },
      {
        question: "Can you help when payroll totals differ from the ledger?",
        answer:
          "Yes. We trace the difference through the payroll register, journal, and clearing account to identify the items that need attention.",
      },
      {
        question: "Can you support year-end reporting?",
        answer:
          "Yes. We organize schedules and supporting records for the applicable reports and your authorized reviewer.",
      },
    ],
    relatedSlugs: [
      "bookkeeping",
      "month-end-year-end-close",
      "tax-preparation-support",
    ],
  },
  {
    slug: "month-end-year-end-close",
    title: "Month-End & Year-End Close",
    category: "reporting",
    icon: "CalendarCheck",
    shortDescription:
      "Work through close tasks in sequence and hand reviewers a trial balance backed by schedules.",
    longDescription: [
      "Start each close with a list of accounts, deliverables, owners, and review dates. We update the close checklist, reconcile the accounts in scope, and prepare journal entries and schedules from approved policies and source records. The checklist shows whether a task is ready to review, waiting on additional information, or dependent on another part of the close.",
      "Once the recurring work is complete, we tie supporting schedules to the trial balance and document significant movements for your reviewer. Year-end support can include additional roll-forwards and a handover package for your internal team or external accountant. Open adjustments, judgments, and changes to closed periods remain visible for your authorized approver.",
    ],
    tasks: [
      "Update the close calendar, dependencies, and assigned review owners.",
      "Tie cash, receivables, and payables schedules to the ledger.",
      "Prepare accrual, prepaid expense, and reversal schedules.",
      "Roll forward fixed asset and depreciation schedules using approved policies.",
      "Reconcile intercompany balances and document differences.",
      "Review unusual movements against prior-period balances.",
      "Maintain the journal entry and open adjustments register.",
      "Assemble the year-end trial balance and supporting workpapers.",
    ],
    deliverables: [
      { title: "Close checklist and blocked tasks log", frequency: "weekly" },
      { title: "Balance sheet reconciliation package", frequency: "monthly" },
      {
        title: "Journal entry register and supporting schedules",
        frequency: "monthly",
      },
      { title: "Trial balance with review comments", frequency: "monthly" },
      {
        title: "Year-end handover and open items schedule",
        frequency: "yearly",
      },
    ],
    benefits: [
      "Show which close items are ready to review and which depend on missing evidence.",
      "Maintain consistent schedules across periods so reviewers can trace changes.",
      "Give management context for unusual account movements.",
      "Make year-end handover easier with an organized set of reconciliations.",
    ],
    whoItIsFor: [
      "Growing businesses moving from informal bookkeeping to a structured close.",
      "Finance teams that need additional capacity during reporting periods.",
      "Accounting firms preparing workpapers for several client deadlines.",
    ],
    software: ["QuickBooks Online", "Xero", "NetSuite", "Sage", "Excel"],
    countryNotes: {
      US: "Prepare close workpapers under the US GAAP policies your reviewer supplies.",
      UK: "Organize year-end schedules for your FRS 102 or FRS 105 review.",
      AU: "Prepare account reconciliations and support schedules for your Australian reviewer.",
      CA: "Provide year-end workpapers in the format your Canadian accounting team uses.",
      NZ: "Apply your approved GST codes and maintain supporting records for review.",
    },
    startingPrice: {
      amount: roleHourlyRatesUsd["senior-accountant"],
      currency: "USD",
      unit: "per hour",
      from: true,
    },
    faqs: [
      {
        question: "Can you use our existing close calendar?",
        answer:
          "Yes. We use your deadlines, templates, and approval steps and flag missing dependencies when they arise.",
      },
      {
        question: "Can you help with year-end schedules?",
        answer:
          "Yes. We can organize reconciliations, roll-forwards, and open questions for your year-end reviewer.",
      },
      {
        question: "Can you review several entities?",
        answer:
          "Yes. We agree on each entity's close scope and can document intercompany differences where relevant.",
      },
      {
        question: "Who approves journal entries?",
        answer:
          "Your designated reviewer approves proposed entries under your accounting policies and publishing controls.",
      },
    ],
    relatedSlugs: [
      "financial-reporting-management-accounts",
      "tax-preparation-support",
      "bookkeeping",
    ],
  },
  {
    slug: "financial-reporting-management-accounts",
    title: "Financial Reporting & Management Accounts",
    category: "reporting",
    icon: "BarChart3",
    shortDescription:
      "Turn closed books into management reports that show what changed and where to investigate.",
    longDescription: [
      "Prepare a monthly reporting package that connects results to operating decisions. We build management reports from the agreed trial balance and approved reporting definitions. Statements, budget comparisons, and KPI schedules can be grouped by entity, location, or cost center where the underlying data supports those views.",
      "Each package explains significant variances and identifies which figures depend on estimates, incomplete inputs, or decisions still under review. We document calculation rules and data sources so the reports can be refreshed consistently. Your finance team approves the final figures, interpretation, and distribution, and can ask us to maintain a list of questions for the next review call.",
    ],
    tasks: [
      "Map the trial balance to your management reporting structure.",
      "Prepare profit and loss and balance sheet reports.",
      "Refresh cash movement and working capital schedules.",
      "Compare actual results with approved budgets and prior periods.",
      "Trace significant variances to ledger or operating data.",
      "Update department, location, or entity reporting where supported.",
      "Maintain KPI definitions, source mappings, and calculation notes.",
      "Prepare draft commentary and follow-up questions for management.",
    ],
    deliverables: [
      { title: "Operational KPI snapshot", frequency: "weekly" },
      {
        title: "Management profit and loss and balance sheet",
        frequency: "monthly",
      },
      {
        title: "Budget-versus-actual report with variance notes",
        frequency: "monthly",
      },
      { title: "Cash and working capital summary", frequency: "monthly" },
      { title: "Trend review and follow-up register", frequency: "quarterly" },
    ],
    benefits: [
      "See how results compare with the approved budget and earlier periods.",
      "Trace reported figures to their source accounts and assumptions.",
      "Use the same definitions and report layout from month to month.",
      "Give managers a short list of variances that need their attention.",
    ],
    whoItIsFor: [
      "Owners who need a regular view of cash, margins, and operating costs.",
      "Finance teams preparing reports across locations or departments.",
      "Accounting firms providing management accounts for their clients.",
    ],
    software: [
      "Excel",
      "Google Sheets",
      "Power BI",
      "Fathom",
      "QuickBooks Online",
      "Xero",
    ],
    countryNotes: {
      US: "Use your approved entity structure, currency, and management reporting definitions.",
      UK: "Prepare management accounts in the format your UK finance team uses.",
      AU: "Report by business unit or location when your ledger captures those dimensions.",
      CA: "Build CAD-based reporting and document currency assumptions where needed.",
      NZ: "Prepare management accounts in the format your New Zealand finance team uses.",
    },
    startingPrice: {
      amount: roleHourlyRatesUsd["financial-analyst"],
      currency: "USD",
      unit: "per hour",
      from: true,
    },
    faqs: [
      {
        question: "Can you use our existing report template?",
        answer:
          "Yes. We map the source accounts and confirm the calculation rules before refreshing the template.",
      },
      {
        question: "Can we see reports by department?",
        answer:
          "Yes, when transactions are coded at department level. We flag gaps that would make a breakdown incomplete.",
      },
      {
        question: "Can you create a dashboard?",
        answer:
          "Yes. We can scope a dashboard around the approved data sources, measures, and update frequency.",
      },
      {
        question: "Will you explain how a variance was calculated?",
        answer:
          "Yes. We document the comparison period, calculation, and underlying accounts for material variances.",
      },
    ],
    relatedSlugs: [
      "month-end-year-end-close",
      "tax-preparation-support",
      "accounts-receivable",
    ],
  },
  {
    slug: "tax-preparation-support",
    title: "Tax Preparation Support",
    category: "compliance",
    icon: "FileCheck",
    shortDescription:
      "Prepare organized workpapers and source records for review by your team or licensed preparer.",
    longDescription: [
      "Reduce the time your preparer spends looking for records or matching figures back to the books. We organize source documents, reconcile the trial balance to supporting schedules, and prepare workpapers using the templates and instructions your reviewer provides. The workpaper index shows the origin of each input and records which questions remain open.",
      "We organize the package by entity, return type, or period based on your workflow. When source amounts conflict or a treatment needs a judgment, we document the difference and send it to the designated reviewer. The final handover identifies what is complete, what is pending, and which decisions your reviewer needs to make before approving or filing the return where required.",
    ],
    tasks: [
      "Index source documents by entity, period, and workpaper reference.",
      "Tie financial statements and supporting schedules to the trial balance.",
      "Prepare income and expense detail using reviewer-approved mappings.",
      "Roll forward fixed asset data and flag missing purchase records.",
      "Organize supporting documents for approved book-to-tax schedules.",
      "Track missing information and unresolved source differences.",
      "Update workpapers in response to reviewer comments.",
      "Assemble the handover package and open questions list.",
    ],
    deliverables: [
      {
        title: "Source record index and missing information list",
        frequency: "weekly",
      },
      {
        title: "Trial balance mapping and supporting schedules",
        frequency: "weekly",
      },
      { title: "Reviewer comment and response log", frequency: "weekly" },
      {
        title: "Workpaper tie-out and unresolved issue summary",
        frequency: "quarterly",
      },
      {
        title: "Completed workpaper package for the preparer",
        frequency: "yearly",
      },
    ],
    benefits: [
      "Give the reviewer source references for the figures in each schedule.",
      "Find missing records early enough to assign follow-up.",
      "Use consistent workpaper formats across recurring assignments.",
      "Keep technical decisions and filing approvals with the designated reviewer.",
    ],
    whoItIsFor: [
      "CPA and accounting firms that need workpaper preparation capacity.",
      "Businesses collecting records for an external tax preparer.",
      "Finance teams organizing support across several entities.",
    ],
    software: ["QuickBooks Online", "Xero", "Excel", "Google Sheets", "Dext"],
    countryNotes: {
      US: "Prepare supporting workpapers for Forms 1040, 1120, 1120-S, and 1065.",
      UK: "Organize workpapers for CT600 and Self Assessment review.",
      AU: "Prepare company, trust, and SMSF workpapers for your reviewer.",
      CA: "Prepare supporting schedules for T1 and T2 review.",
      NZ: "Prepare workpapers for GST and income tax review.",
    },
    startingPrice: {
      amount: addOns[1].usd,
      currency: "USD",
      unit: "per individual return",
      from: addOns[1].from,
    },
    faqs: [
      {
        question: "Who reviews and files the return?",
        answer:
          "Your team or licensed preparer reviews the workpapers and handles filing where the law requires it.",
      },
      {
        question: "Can you use our firm's workpaper templates?",
        answer:
          "Yes. We follow your naming conventions, templates, instructions, and reviewer feedback process.",
      },
      {
        question: "Can you prepare business return workpapers?",
        answer: `Yes. Business return preparation support starts from $${addOns[2].usd} per return, depending on scope.`,
      },
      {
        question: "What happens when records are missing?",
        answer:
          "We log the missing information, identify the affected schedule, and keep the item open for reviewer follow-up.",
      },
    ],
    relatedSlugs: [
      "month-end-year-end-close",
      "financial-reporting-management-accounts",
      "catch-up-clean-up-bookkeeping",
    ],
  },
  {
    slug: "catch-up-clean-up-bookkeeping",
    title: "Catch-Up & Clean-Up Bookkeeping",
    category: "projects",
    icon: "History",
    shortDescription:
      "Bring overdue books current and document corrections so your reviewer can follow the changes.",
    longDescription: [
      "Start with the earliest unreliable period and a clear inventory of the records available. We compare source statements with ledger balances, identify gaps and duplicates, and agree on the order in which to address each month. The scope lists which accounts can be reconciled from existing evidence and which depend on information from your team.",
      "As each period is completed, we hand over reconciliations, a correction log, and any issues awaiting approval. We preserve the approved opening point and document proposed changes to prior periods for review. The final handover gives your team a clean starting point for recurring bookkeeping and a record of historical items that still need a decision.",
    ],
    tasks: [
      "Identify the last reliable closing balance and affected periods.",
      "Inventory statements, processor exports, invoices, and receipts.",
      "Check for gaps and potential duplicates in imported activity.",
      "Review suspense, clearing, and uncategorized accounts.",
      "Rebuild reconciliations in chronological order.",
      "Prepare proposed correcting entries with supporting evidence.",
      "Track questions and approvals for historical changes.",
      "Document the agreed opening balances for ongoing bookkeeping.",
    ],
    deliverables: [
      {
        title: "Backlog progress and records request list",
        frequency: "weekly",
      },
      {
        title: "Proposed historical corrections register",
        frequency: "weekly",
      },
      {
        title: "Reconciliations for each backlog month completed",
        frequency: "monthly",
      },
      {
        title: "Trial balance and unresolved items by period",
        frequency: "monthly",
      },
      {
        title: "Year-end handover for historical periods in scope",
        frequency: "yearly",
      },
    ],
    benefits: [
      "See where the backlog begins and which records are needed to complete it.",
      "Give your reviewer a documented history of proposed and approved corrections.",
      "Resume recurring bookkeeping from agreed reconciled balances.",
      "Address older periods while keeping current transaction work visible.",
    ],
    whoItIsFor: [
      "Businesses with unreconciled accounts or backlogged reporting periods.",
      "Owners preparing records for a handover to a new accountant.",
      "Practices starting work on client files with incomplete transaction histories.",
    ],
    software: [
      "QuickBooks Online",
      "QuickBooks Desktop",
      "Xero",
      "Wave",
      "Excel",
      "Dext",
    ],
    countryNotes: {
      US: "Organize historical statements and period adjustments for your US reviewer.",
      UK: "Flag corrections that may affect previously reviewed VAT periods.",
      AU: "Identify historical GST coding issues for your BAS reviewer.",
      CA: "Document corrections that may affect GST/HST or provincial tax schedules.",
      NZ: "Prepare reconciliations and corrections for your GST and income tax reviewer.",
    },
    startingPrice: {
      amount: addOns[0].usd,
      currency: "USD",
      unit: addOns[0].unit,
      from: addOns[0].from,
    },
    faqs: [
      {
        question: "How do you estimate the backlog?",
        answer:
          "We review the affected months, account count, transaction volume, source records, and reconciliation status before confirming scope.",
      },
      {
        question: "Can you begin if some statements are missing?",
        answer:
          "We can review available records and list dependencies. Affected balances remain open until the required evidence is available.",
      },
      {
        question: "Can you change a closed period?",
        answer:
          "We document proposed changes and obtain your approval before making any changes to a closed period.",
      },
      {
        question: "Can you keep the books current during cleanup?",
        answer:
          "Yes. We can agree on separate milestones for backlog reconciliation and current-period processing.",
      },
    ],
    relatedSlugs: [
      "bookkeeping",
      "financial-reporting-management-accounts",
      "accounting-software-setup-migration",
    ],
  },
  {
    slug: "accounting-software-setup-migration",
    title: "Accounting Software Setup & Migration",
    category: "projects",
    icon: "Settings",
    shortDescription:
      "Move approved records into a new accounting system and verify the opening balances before handover.",
    longDescription: [
      "A successful migration gives your team a clear record of what moved and how the new balances compare with the old system. We inventory your chart of accounts, customer and supplier lists, open items, and reporting dimensions. Together we agree on a cutover date, the history to carry forward, and which older records your team will retain in its archive.",
      "We map accounts and other fields, test the import, and compare the resulting reports with the source system. Differences are documented and reviewed before cutover sign-off. Handover includes the migration scope, mapping decisions, reconciliation results, and the procedures your team needs to maintain opening balances and enter new transactions.",
    ],
    tasks: [
      "Inventory source data, available exports, and required fields.",
      "Map existing accounts, tax codes, and reporting dimensions.",
      "Clean approved customer and supplier import lists.",
      "Configure the new ledger using agreed settings and permissions.",
      "Test open invoice, bill, and opening balance imports.",
      "Compare opening trial balances and outstanding items across systems.",
      "Log skipped records, unsupported fields, and approved adjustments.",
      "Document cutover steps and train users on agreed workflows.",
    ],
    deliverables: [
      {
        title: "Field mapping and scope decisions register",
        frequency: "weekly",
      },
      { title: "Import test results and exceptions log", frequency: "weekly" },
      {
        title: "Cutover readiness checklist during the migration",
        frequency: "weekly",
      },
      {
        title: "Opening balance and open items reconciliation at first close",
        frequency: "monthly",
      },
      {
        title: "Post-cutover review at the first month-end",
        frequency: "monthly",
      },
    ],
    benefits: [
      "Agree on the history and records to migrate before work begins.",
      "Verify opening balances and open items against the source system.",
      "Retain a documented record of mapping decisions and differences.",
      "Start using the new ledger with clear permissions and a handover checklist.",
    ],
    whoItIsFor: [
      "Businesses moving from spreadsheets into an accounting platform.",
      "Finance teams changing software or consolidating disconnected workflows.",
      "Accounting practices onboarding files from different systems.",
    ],
    software: [
      "QuickBooks Online",
      "QuickBooks Desktop",
      "Xero",
      "Sage",
      "Zoho Books",
      "MYOB",
    ],
    countryNotes: {
      US: "Map accounts and transaction rules to the approved US ledger setup.",
      UK: "Check VAT code mappings with your reviewer before import.",
      AU: "Confirm GST code mappings and opening tax balance treatment before cutover.",
      CA: "Validate GST/HST and provincial tax mappings under your approved setup.",
      NZ: "Confirm GST code mappings and opening tax balance treatment before cutover.",
    },
    startingPrice: {
      amount: addOns[5].usd,
      currency: "USD",
      unit: addOns[5].unit,
      from: addOns[5].from,
    },
    faqs: [
      {
        question: "Can you migrate all our historical transactions?",
        answer:
          "That depends on the available exports, destination system, and agreed scope. We confirm what can be moved during scoping.",
      },
      {
        question: "How do you verify the opening balances?",
        answer:
          "We compare the new trial balance and open items with the approved source reports and document differences for sign-off.",
      },
      {
        question: "Can our team approve the cutover date?",
        answer:
          "Yes. We agree on the date and handover steps with your team before completing the live cutover.",
      },
      {
        question: "Will you help with the first month-end?",
        answer:
          "Yes. The scoped post-cutover review can cover opening balances, newly entered transactions, and reconciliation issues.",
      },
    ],
    relatedSlugs: [
      "catch-up-clean-up-bookkeeping",
      "bookkeeping",
        "financial-reporting-management-accounts"
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
