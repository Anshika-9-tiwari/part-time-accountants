import type { IndustrySlug } from "./industries";
import { site } from "./site";

type FeaturedIndustryCopy = {
  heading: string;
  paragraphs: readonly string[];
};

export const industriesPage = {
  metadata: {
    title: "Accounting Services by Industry",
    description:
      "Explore part-time accounting and bookkeeping support for CPA firms, e-commerce, SaaS, construction, healthcare, real estate, and other industries.",
  },
  hero: {
    eyebrow: "Industries",
    title: "Accounting support shaped around how your business works",
    description:
      "The records your accountant needs depend on how you sell, pay suppliers, and review results. Start with your industry's workflow to see which tasks you can hand over, which measures you can track, and what a useful month-end package should contain.",
    image: {
      src: "/images/hero-home.png",
      alt: "Finance professionals reviewing operating reports together",
      priority: true,
    },
  },
  directory: {
    eyebrow: "Industry Directory",
    title: "Find accounting support for your industry",
    description:
      "Each guide shows the recurring tasks we can cover, the records needed for review, and a starting plan to discuss. If your business spans several industries, use the guides to identify the workflows that take the most time or create the most delays.",
  },
  fit: {
    eyebrow: "Industry Experience",
    title: "The same balance can require a different review in each business",
    description:
      "A deposit might represent one customer invoice, a batch of tenant receipts, or a marketplace payout that includes refunds and fees. The right reconciliation depends on knowing which source records explain the difference and who can resolve an exception.",
    items: [
      {
        title: "Start with the operating records",
        body:
          "Tell us where the work begins. A contractor may start with job codes and purchase records, while a logistics team may start with load references and signed delivery documents. We confirm how those records connect to the ledger before agreeing on the scope.",
      },
      {
        title: "Define what management needs to see",
        body:
          "Choose measures your team can use to make decisions. A distributor may watch overdue wholesale balances and inventory turnover. A subscription company may need recurring revenue, deferred revenue, and a rolling view of cash. We document how each measure is calculated and flag any gaps in the available data.",
      },
      {
        title: "Make exceptions easy to assign",
        body:
          "Agree on who answers coding questions, approves adjustments, and follows up on missing documents. The reviewer should be able to see the source record, the unresolved difference, and the person responsible for the next action.",
      },
    ],
  },
  featured: {
    eyebrow: "Featured Industries",
    title: "Two examples of how we scope recurring work",
    description:
      "An accounting practice needs orderly handoffs across client files. An online retailer needs to explain the cash behind each payout. Both engagements start by agreeing on the source records, review steps, and finished output.",
    linkLabel: "Read the industry guide",
    items: {
      "accounting-cpa-firms": {
        heading: "White-label support for files ready for review",
        paragraphs: [
          "Start with an agreed set of client files and a completed workpaper example. We use your file naming rules, reconciliation templates, and review checklist so your reviewer knows where to find evidence and how to follow changes between periods.",
          "When several clients reach close together, a shared status list helps your firm allocate review time. It shows the files that are ready, the records each client still needs to provide, and the review notes awaiting a response. Your firm retains final approval and manages the client relationship.",
        ],
      },
    },
  },
  cta: {
    title: "Start with a task your team can review",
    description: `Use ${site.trial.freeHours} free hours to try a task from your industry's workflow. Share the outcome you need, the records available, and who will review the result.`,
  },
} as const satisfies {
  metadata: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: { src: string; alt: string; priority: boolean };
  };
  directory: { eyebrow: string; title: string; description: string };
  fit: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly { title: string; body: string }[];
  };
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    linkLabel: string;
    items: Partial<Record<IndustrySlug, FeaturedIndustryCopy>>;
  };
  cta: { title: string; description: string };
};

export const featuredIndustryCopy: Partial<
  Record<IndustrySlug, FeaturedIndustryCopy>
> = industriesPage.featured.items;

export const industryDetail = {
  challenges: {
    eyebrow: "Common Challenges",
    title: "Where accounting work gets delayed",
    description:
      "These are the kinds of issues we look for during discovery. Bring a recent example if you have one. Seeing where the record first appears and where review gets stuck helps define a practical starting assignment.",
  },
  support: {
    eyebrow: "How We Help",
    title: "Build a process your reviewer can follow",
    description:
      "We agree on the records and approvals behind each step. Your accountant prepares the work, tracks exceptions, and documents what the reviewer needs to check. Your team supplies the policies and retains authority over approvals.",
  },
  tasks: {
    eyebrow: "Scope",
    title: "Typical tasks you can assign",
    description:
      "Choose the tasks that fit your workload. We will confirm which activities need recurring coverage, which can be grouped into a project, and what should be ready at each review.",
  },
  kpis: {
    eyebrow: "Reporting",
    title: "Measures we can report",
    description:
      "We agree on definitions, source records, and the reporting period before building a recurring report. If a measure depends on data you do not capture, we flag the gap so your team can decide whether to collect it or use a different measure.",
  },
  software: {
    eyebrow: "Software",
    title: "Tools we can work with",
    description:
      "We confirm which system is the source of record, how exports are produced, and who can grant access. The accountant uses the systems and permissions agreed for the assignment.",
  },
  plan: {
    eyebrow: "Recommended Starting Plan",
    title: "Match the plan to the work you want covered",
    description:
      "The plan shown is a starting point for this industry. Before choosing, review the number of accounts, locations, or entities involved, how often work is due, and who needs to review it. We confirm scope and pricing after discussing those details.",
    linkLabel: "Compare all pricing plans",
  },
  related: {
    eyebrow: "Related Services",
    title: "Explore the accounting services behind this workflow",
  },
  cta: {
    title: "Try an assignment from your own workflow",
    description: `Use ${site.trial.freeHours} free hours within ${site.trial.durationDays} days. Pick a task with a clear output, share the agreed records, and review how the accountant documents the work and any outstanding questions.`,
  },
} as const;