import { site, trialHeadline } from "./site";

export const home = {
  metadata: {
    title: "Hire a Part-Time Accountant or Bookkeeper",
    description:
      "Hire a dedicated remote accountant or bookkeeper for reconciliations, monthly close, reporting, or white-label accounting support. Start with a free trial.",
  },
  hero: {
    eyebrow: "Dedicated Remote Accounting",
    title: "Hire a part-time accountant without the full-time cost",
    description: `${site.offer} Give someone clear ownership of reconciliations, bills, invoicing, or close support while keeping your accounting software and approval process in place.`,
    image: {
      src: "/images/hero-home.png",
      alt: "Accounting professionals reviewing financial records together at a desk",
      priority: true,
    },
    trustPoints: [
      trialHeadline,
      "Month-to-month service",
      "Preparer and reviewer checks",
    ],
    imageFacts: [
      {
        value: `${site.trial.freeHours} hours`,
        label: "Free trial allowance",
      },
      {
        value: site.onboarding.profileMatchWindow,
        label: "Typical profile matching window",
      },
    ],
  },
  software: {
    eyebrow: "Software",
    title: "Keep working in the tools you already use",
    description:
      "Your accountant can work in your ledger, payroll platform, or reporting workspace using the access you approve. Start by telling us which systems hold the records and where the handoff currently breaks down. We use that information to match the role and agree on which outputs should be ready for review.",
  },
  stats: {
    title: "Service footprint and capacity",
  },
  audiences: {
    eyebrow: "Who We Help",
    title: "Accounting support for businesses and accounting firms",
    description:
      "Start with the work that is taking time away from your team. We agree on the tasks, the people who approve them, and the records needed to support each deliverable.",
    business: {
      title: site.audiences.business.title,
      description: site.audiences.business.description,
      details:
        "Get help when supplier bills sit unapproved, customer receipts remain unapplied, or the bank reconciliation slips into next month. A dedicated accountant can own the recurring checklist, document exceptions, and prepare reports for your finance lead. Your team continues to release payments and make decisions about unusual entries.",
    },
    firm: {
      title: site.audiences.accountingFirm.title,
      description: site.audiences.accountingFirm.description,
      details:
        "Add preparation capacity when several client files reach close together. Share your workpaper templates, naming rules, and reviewer checklist. The assigned accountant can prepare schedules, track missing documents, and clear review notes, while your firm retains the client relationship and final sign-off.",
    },
  },
  hiring: {
    eyebrow: "Right-Sized Hiring",
    title: "Match accounting hours to the work on your desk",
    description:
      "Some teams need a short daily shift. Others need more coverage near close or during a filing season. Start by identifying what must happen each week and what can be grouped into a monthly review.",
    challenge: {
      title: "When the workload fluctuates",
      body:
        "A full-time hire can make sense when the work is steady. A shorter or uneven workload is harder to staff. Internal teams can end up splitting reconciliations, supplier queries, and reporting across several people. Approvals get delayed when nobody owns the checklist or knows who should resolve an exception.",
    },
    approach: {
      title: "When you agree on hours and deliverables",
      body:
        "Choose a defined block of work or a recurring schedule. We document the tasks, access, review steps, and expected outputs. If the work changes, your account manager can review time sheets and open items with you to decide whether to change the scope, adjust hours, or bring in a different specialist.",
    },
  },
  services: {
    eyebrow: "Services",
    title: "Choose the work you want covered",
    description:
      "Start with one task, such as reconciling a bank account, or scope several tasks across a reporting cycle. The service pages describe what records are needed, what your accountant prepares, and which decisions stay with your reviewer.",
    link: "Explore accounting services",
  },
  process: {
    eyebrow: "How It Works",
    title: "From your first brief to a recurring checklist",
    description:
      "Tell us which system you use, what the work looks like, and who approves it. Use the trial to see how the accountant handles a real task, records time, and explains anything that needs your team's attention.",
    link: "See the full onboarding process",
  },
  countries: {
    eyebrow: "Countries",
    title: "Support suited to your market and working hours",
    description: `Our delivery team is based in ${site.deliveryCountry}. We arrange at least ${site.workingHours.minimumOverlapHours} hours of daily overlap with your business day so your team can raise questions and review time-sensitive items. Choose a market below to see examples of the records and workpapers we can support.`,
  },
  comparison: {
    eyebrow: "Compare Options",
    title: "Review the trade-offs before you hire",
    description:
      "Use these typical arrangements to compare how work gets assigned, reviewed, and covered. Ask any provider to confirm its actual fees, security practices, notice period, and backup arrangements before you engage.",
    columns: [
      { id: "in-house", label: "In-house hire" },
      { id: "freelancer", label: "Freelancer" },
      { id: "local-firm", label: "Local firm" },
      { id: "part-time", label: "Part-time service", highlighted: true },
    ],
    rows: [
      {
        label: "Cost structure",
        values: {
          "in-house": "Salary, benefits, tools, and recruiting",
          freelancer: "Hourly or project fee",
          "local-firm": "Retainer or agreed engagement fee",
          "part-time": "Hourly or monthly plan",
        },
      },
      {
        label: "Start time",
        values: {
          "in-house": "Recruitment and onboarding schedule",
          freelancer: "Depends on availability",
          "local-firm": "Depends on scope and capacity",
          "part-time": `Matched profiles in ${site.onboarding.profileMatchWindow}`,
        },
      },
      {
        label: "Flexibility",
        values: {
          "in-house": "Hours set by the employment agreement",
          freelancer: "Hours agreed per assignment",
          "local-firm": "Work agreed through the engagement scope",
          "part-time": "Choose hourly, part-time, full-time, or team coverage",
        },
      },
      {
        label: "Leave cover",
        values: {
          "in-house": "Organized internally",
          freelancer: "Depends on the arrangement",
          "local-firm": "Depends on team availability",
          "part-time": site.guarantees.leaveCoverage,
        },
      },
      {
        label: "Work review",
        values: {
          "in-house": "Managed internally",
          freelancer: "Depends on the agreement",
          "local-firm": "Depends on the engagement",
          "part-time": site.quality.review,
        },
      },
      {
        label: "Security setup",
        values: {
          "in-house": "Your internal access and device policies",
          freelancer: "Access and device controls agreed with the person",
          "local-firm": "Confirm access and data handling during scoping",
          "part-time": "NDA, role-based access, and work in your software",
        },
      },
      {
        label: "Contract",
        values: {
          "in-house": "Employment terms",
          freelancer: "Project or service agreement",
          "local-firm": "Engagement letter",
          "part-time": `${site.contract.billingTerm}, with ${site.contract.cancellationNoticeDays} days' notice`,
        },
      },
      {
        label: "Scaling",
        values: {
          "in-house": "Redistribute work or recruit additional staff",
          freelancer: "Depends on individual capacity",
          "local-firm": "Agree on an expanded scope",
          "part-time": "Review hours, specialist needs, and team coverage",
        },
      },
    ],
  },
  calculator: {
    eyebrow: "Cost Comparison",
    title: "Estimate the cost for the hours you need",
    description:
      "Compare the same number of hours at your estimated local cost and the sample Pay-As-You-Go rate for your market. Include benefits and employer costs in your local estimate if they are part of the comparison. A monthly plan or a specialist assignment may have a different rate.",
  },
  features: {
    eyebrow: "Working Together",
    title: "What you can expect during an engagement",
    description:
      "Agree on responsibilities before work starts, then use the same checklist to review progress and hand over recurring tasks.",
    items: [
      {
        title: "A dedicated accountant",
        description:
          "Build continuity with an accountant who learns your software, chart of accounts, approval rules, and recurring work.",
      },
      {
        title: "Preparation and review",
        description: `${site.quality.review}. Review notes stay linked to the relevant schedules so questions can be resolved and checked again.`,
      },
      {
        title: "Written procedures",
        description:
          "Capture recurring steps in an SOP. If your instructions change, the next person working on the account can follow the updated checklist.",
      },
      {
        title: "Hours you can review",
        description:
          "See which activities used the available hours and use that detail to decide what should carry into the next work period.",
      },
      {
        title: "Backup during leave",
        description:
          "A backup accountant uses the documented workflow to cover agreed tasks, with handovers and priorities coordinated by the team.",
      },
      {
        title: "A clear reporting schedule",
        description: `${site.reporting.daily}, ${site.reporting.weekly.toLowerCase()}, and a ${site.reporting.monthly.toLowerCase()}.`,
      },
      {
        title: "A replacement option",
        description:
          "If the match needs to change, we arrange a replacement and use the existing procedures and open issues list to guide the handover.",
      },
      {
        title: "Direct access to your team",
        description:
          "Use the agreed overlap to answer coding questions, review exceptions, or confirm whether a payment batch is ready for your approval.",
      },
    ],
  },
  industries: {
    eyebrow: "Industries",
    title: "Find support that fits your operating workflow",
    description:
      "The records you need depend on how you earn revenue and pay for delivery. A retailer may need payout reconciliations, while a contractor may need job cost and retention schedules. Explore the examples to see how we would scope the work in your industry.",
    link: "Explore all industries",
  },
  pricing: {
    eyebrow: "Plans",
    title: "Choose a starting point for your workload",
    description:
      "Use Pay-As-You-Go for a defined assignment, Starter for a short recurring checklist, or Growth when bookkeeping is expanding into payables, receivables, or close support. The prices below are illustrative USD rates.",
    link: "See all plans and currencies",
  },
  security: {
    eyebrow: "Security",
    title: "Agree on access before any work begins",
    description:
      "We sign an NDA before accessing client data. Your team decides which accounts and records are in scope, who approves access, and which actions the accountant can take. We remove access and delete data at exit in line with the agreed process.",
    reviewTitle: "Keep approvals with the right people",
    reviewBody:
      "Choose who can approve payments, journal entries, and exceptions during onboarding. The accountant prepares the supporting records and routes decisions to the right person. This gives your team a repeatable way to verify what was prepared and who approved it.",
  },
  testimonials: {
    eyebrow: "Work Examples",
    title: "What a useful handover can look like",
    description:
      "These illustrative testimonials show what different teams might look for when reviewing a trial or a recurring assignment.",
  },
} as const;