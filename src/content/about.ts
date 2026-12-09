import { site } from "./site";

export const about = {
  metadata: {
    title: "About Our Remote Accounting Team",
    description:
      "Learn how we select remote accountants, review accounting work, and support businesses and accounting firms from our delivery team in India.",
  },
  hero: {
    eyebrow: "About Us",
    title: "A dedicated accounting team built around your workflow",
    description:
      "We provide remote accounting and bookkeeping support to businesses and accounting firms. We match people to the work, document how it should be done, and give your team clear records to review and approve.",
    image: {
      src: "/images/hero-home.png",
      alt: "Accounting team reviewing a checklist and discussing their work",
      priority: true,
    },
  },
  story: {
    eyebrow: "Our Story",
    title: "Give recurring accounting work a clear owner",
    paragraphs: [
      "The service is built around a familiar problem. A business may have enough recurring accounting work to keep someone busy every week, while an accounting firm may need extra preparation capacity when several client deadlines overlap. In both cases, the work is easier to hand over when someone owns the checklist, records decisions, and knows when to ask for help.",
      "We begin by understanding what your team already does. We look at the software you use, the records that feed it, the approvals that matter, and the output you expect to see. Those details inform the profile we match and the trial task you can use to assess the work.",
      `Our delivery team is based in ${site.deliveryCountry}. For a business, the accountant can take ownership of agreed recurring tasks such as reconciliations, payables preparation, or close schedules. For an accounting firm, the same approach supports white-label delivery using the firm's templates, naming rules, and review steps.`,
    ],
  },
  purpose: {
    eyebrow: "Mission & Vision",
    title: "Make remote accounting work easy to hand over and review",
    mission: {
      title: "Our mission",
      body:
        "Give businesses and accounting firms dependable part-time capacity for clearly scoped work. Every recurring assignment should have a named owner, a review step, and a way to raise questions while the work is still in progress.",
    },
    vision: {
      title: "Our vision",
      body:
        "Make it routine for an internal team and a remote accountant to work from the same checklist, see the same open items, and understand what is ready for review. That starts with clear expectations and improves as real work reveals where the process needs attention.",
    },
  },
  values: {
    eyebrow: "Our Values",
    title: "Six standards we use in daily work",
    items: [
      {
        title: "Ownership",
        body:
          "Assign each recurring task to a person and give unresolved items a next action. A handover should tell the next reviewer where to begin.",
      },
      {
        title: "Accuracy",
        body:
          "Reconcile figures to the agreed source and document corrections. When records disagree, show your reviewer the difference and the evidence behind it.",
      },
      {
        title: "Confidentiality",
        body:
          "Use the access approved for the assignment and keep work in the designated systems. Raise requests for broader access with the person authorized to approve them.",
      },
      {
        title: "Clear communication",
        body:
          "Explain what was completed, what is waiting on a decision, and when the next update is due. Ask questions early enough for your team to act.",
      },
      {
        title: "Consistency",
        body:
          "Follow the agreed checklist and update it when instructions change. Reviewers should be able to recognize the same structure from one period to the next.",
      },
      {
        title: "Accountability",
        body:
          "Document who prepared the work, who reviewed it, and what changed after review. Give your team enough context to approve or return an item.",
      },
    ],
  },
  stats: {
    title: "Service footprint and capacity",
  },
  selection: {
    eyebrow: "Accountant Selection",
    title: "How we select accountants before assignment",
    description:
      "We look for people who can perform the accounting task and explain their decisions. A candidate's exercises and interviews help us assess how they handle incomplete records, flag exceptions, and prepare a handover another person can follow.",
  },
  quality: {
    eyebrow: "Quality & Review",
    title: "Know what was prepared and what still needs a decision",
    description: `${site.quality.review}. We agree with you on what the reviewer should check, which entries require approval, and how open issues should be recorded.`,
    steps: [
      {
        title: "The preparer follows the agreed checklist",
        body:
          "The accountant processes the tasks in scope, ties amounts to the source records, and flags gaps or questions. The workpaper or report identifies where the reviewer can find supporting evidence.",
      },
      {
        title: "The reviewer checks the work",
        body:
          "The reviewer checks the output against the agreed instructions and records any corrections or queries. The preparer responds to those notes so the reviewer can confirm what changed.",
      },
      {
        title: "Your team receives the handover",
        body: `See completed work, open questions, and decisions that need your approval. You receive a ${site.reporting.daily.toLowerCase()}, a ${site.reporting.weekly.toLowerCase()}, and a ${site.reporting.monthly.toLowerCase()}.`,
      },
    ],
  },
  leadership: {
    eyebrow: "Leadership",
    title: "The teams behind delivery and review",
    description:
      "These illustrative profiles show how responsibilities are divided across client delivery, accounting quality, hiring and training, and day-to-day account operations.",
  },
  milestones: {
    eyebrow: "Delivery Milestones",
    title: "What we put in place as an engagement develops",
    description:
      "These milestones show how a new assignment becomes a repeatable process. Each one gives your team a chance to review progress and confirm the next step.",
    items: [
      {
        title: "Define the assignment",
        body:
          "Agree on the required skills, expected hours, access permissions, and who can approve work. Identify a trial task that produces an output you can assess.",
      },
      {
        title: "Complete the trial and review the evidence",
        body: `Use the ${site.trial.freeHours}-hour trial to see how the accountant follows instructions, records questions, and prepares the agreed deliverable. Review the output before deciding whether to continue.`,
      },
      {
        title: "Document the recurring workflow",
        body:
          "Turn the trial instructions into a checklist. Define recurring deadlines, the reviewer, and the process for missing records and unusual entries.",
      },
      {
        title: "Review coverage as the work changes",
        body:
          "Use time sheets, updates, and review calls to decide whether the task list or hours need to change. Keep the checklist current so responsibilities stay clear during leave or handovers.",
      },
    ],
  },
  security: {
    eyebrow: "Confidentiality",
    title: "Set the access rules before sharing records",
    description:
      "Before the accountant accesses live data, we put the NDA in place and confirm which systems and records are needed. Your team retains control of user permissions and approvals. We document the access arrangements at onboarding and follow the agreed offboarding process at exit.",
  },
  locations: {
    eyebrow: "Where We Work",
    title: "Based in India, working with clients in four markets",
    description: `We work ${site.workingHours.days.toLowerCase()} and arrange at least ${site.workingHours.minimumOverlapHours} hours of overlap with your business day. During onboarding, we confirm the working window and agree when your team should expect updates and review requests.`,
    deliveryLabel: `${site.deliveryCountry} delivery office`,
    deliveryDescription: "Remote accounting delivery, account coordination, and review.",
  },
  cta: {
    title: "See how we would handle a real accounting task",
    description: `Choose a reconciliation, a reporting schedule, or a small batch of transactions. Use your ${site.trial.freeHours} free hours to review how the accountant works before deciding on an ongoing plan.`,
  },
} as const;