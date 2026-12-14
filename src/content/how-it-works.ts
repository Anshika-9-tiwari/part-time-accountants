import { site } from "./site";

export const howItWorks = {
  metadata: {
    title: "How It Works | Hire a Part-Time Accountant",
    description:
      "See how we match you with a remote accountant, run a free trial, set up secure access, and manage ongoing accounting work and reviews.",
  },
  hero: {
    eyebrow: "How It Works",
    title: "From your first brief to a working accounting routine",
    description:
      "Tell us what you need covered and how your team reviews it. We match you with an accountant, agree on a trial task, and use the result to build a schedule your team can follow.",
    image: {
      src: "/images/hero-home.png",
      alt: "Two accounting professionals reviewing a workflow checklist",
      priority: true,
    },
  },
  timeline: {
    eyebrow: "Onboarding",
    title: "Seven steps from inquiry to ongoing support",
    description: `We aim to share matched profiles in ${site.onboarding.profileMatchWindow}. Tell us what you need the accountant to own, where the records live, and who signs off on the result. Those details help us match for the work and choose a trial task your reviewer can assess.`,
  },
  firstMonth: {
    eyebrow: "First 30 Days",
    title: "Build a routine your team can review",
    description:
      "This is a typical first month of paid support. Your schedule depends on the records available and the work you choose. If you start near a reporting deadline, agree with your accountant on what must be ready first and which items can wait for the next cycle.",
  },
  checklist: {
    eyebrow: "Before You Start",
    title: "What we need from your team",
    description:
      "A recent example of the work is usually more helpful than a long job description. For a reconciliation, tell us which account and period you want covered and share an example of the output your reviewer expects. For a reporting assignment, identify the source ledger, reporting template, and the person who approves the figures.",
    accessNote:
      "Use the inquiry form to describe the task and the types of records involved. Share live records only after the NDA and access arrangements are in place.",
  },
  communication: {
    eyebrow: "Communication",
    title: "Know what's complete and what needs your attention",
    description: `We agree on one place for updates and named contacts for approvals. We arrange at least ${site.workingHours.minimumOverlapHours} hours of daily overlap with your business day so your team has a regular window to answer questions and review urgent items.`,
    items: [
      {
        title: site.reporting.daily,
        body:
          "See what the accountant completed, what is waiting on a source record or approval, and what comes next. An open item should identify who can resolve it and what they need to provide.",
      },
      {
        title: site.reporting.weekly,
        body:
          "Review progress across the week's tasks, upcoming deadlines, and questions that need a decision. Use the summary to check that the accountant  is spending time on the priorities you agreed.",
      },
      {
        title: site.reporting.monthly,
        body:
          "Review deliverables, recurring exceptions, and time used with your account manager. Decide whether to update the checklist, shift work between weeks, or adjust the hours available.",
      },
    ],
    invoiceNote: `${site.quality.invoiceDetail} supports the review of hours used.`,
  },
  tools: {
    eyebrow: "Tools",
    title: "Work in your ledger and use your existing templates",
    description:
      "At discovery, show us where transactions enter the workflow and where the finished output should go. We confirm which system is the source of record and whether a report can be prepared in that system or needs an approved export. Your team can keep its file naming, workpaper layout, and approval process.",
  },
  security: {
    eyebrow: "Secure Setup",
    title: "Agree on permissions before sharing live records",
    description:
      "We sign an NDA before accessing your data. Your team grants the permissions needed for the agreed work and names the person who can authorize changes to that access.",
    steps: [
      {
        title: "Identify the accounts and records in scope",
        body:
          "List the systems and records needed for the assignment. A trial reconciliation may only need a statement, the corresponding ledger activity, and an approved place to prepare the workpaper.",
      },
      {
        title: "Set up access and approval roles",
        body:
          "Use role-based access and two-factor authentication. Confirm who can approve journals, payment batches, and changes to sensitive records. The accountant sends those decisions to your authorized team.",
      },
      {
        title: "Close out access at handover or exit",
        body:
          "Review the work status, collect agreed handover records, and remove access that is no longer needed. We follow the agreed process for deleting client data at exit.",
      },
    ],
  },
  continuity: {
    eyebrow: "Service Terms",
    title: "What happens when coverage changes",
    items: [
      {
        title: "Cover during leave",
        body: `${site.guarantees.leaveCoverage}. The backup uses the current checklist and open items list to understand what is due, what is waiting on records, and who approves each task.`,
      },
      {
        title: "A replacement when the fit needs to change",
        body: `${site.guarantees.replacement}. We review the role and recurring tasks with you, then use the documented procedures to guide the handover.`,
      },
      {
        title: "Ending a monthly engagement",
        body: `Standard monthly service is ${site.contract.billingTerm.toLowerCase()} with ${site.contract.cancellationNoticeDays} days' notice and no setup fee. We agree on the final deliverables, outstanding items, and access removal. Annual billing is a separate choice.`,
      },
    ],
  },
  engagements: {
    eyebrow: "Engagement Models",
    title: "Choose coverage based on what needs to get done",
    description:
      "Choose hourly coverage for a defined batch of work or monthly hours for a recurring schedule. Full-time and team options suit larger workloads or several entities. We use your deadlines, transaction volume, and review requirements to help scope the engagement.",
    linkLabel: "Compare pricing and plans",
  },
  cta: {
    title: "Try the process on a task you already need done",
    description: `Start with ${site.trial.freeHours} free hours to use within ${site.trial.durationDays} days. Choose a task with a clear output and review the result before deciding whether to continue.`,
  },
} as const;