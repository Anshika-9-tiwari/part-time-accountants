import { site } from "./site";

export type ProcessStep = {
  id: string;
  title: string;
  summary: string;
  client: string;
  team: string;
  timing: string;
};

export const onboardingSteps = [
  {
    id: "share-requirements",
    title: "Share your requirements",
    summary: "Tell us which accounting tasks you want covered and where the work gets stuck.",
    client: "Share your software, workload, time zone, and preferred start date.",
    team: "Use your brief to identify the role, schedule, and skills to match.",
    timing: "When you submit your request",
  },
  {
    id: "discovery",
    title: "Join a discovery call",
    summary: "Define the work, approval boundaries, and reporting format before reviewing profiles.",
    client: "Walk us through a typical week and identify the tasks that need approval.",
    team: "Document the scope, reporting rhythm, and access needed for a trial.",
    timing: "At a mutually agreed time",
  },
  {
    id: "match",
    title: "Review matched profiles",
    summary: "See candidates matched to the software, tasks, and working hours you described.",
    client: "Review each profile against your requirements and choose whom to meet.",
    team: "Share profiles with relevant experience and the agreed availability.",
    timing: site.onboarding.profileMatchWindow,
  },
  {
    id: "interview",
    title: "Interview and choose",
    summary: "Discuss a real workflow with the candidate and agree on how to handle exceptions.",
    client: "Ask how the candidate would handle your backlog, close, or reporting routine.",
    team: "Coordinate the interview and record the responsibilities you agree on.",
    timing: "At a mutually agreed interview time",
  },
  {
    id: "trial",
    title: `Start your free ${site.trial.freeHours}-hour trial`,
    summary: "Choose a bounded task with a clear deliverable that your team can review.",
    client: "Approve the scope, provide the agreed access, and review the output.",
    team: "Put the NDA in place before data access and track time against the scope.",
    timing: `${site.trial.freeHours} hours to use within ${site.trial.durationDays} days`,
  },
  {
    id: "handover",
    title: "Onboard and hand over the work",
    summary: "Turn the trial scope into recurring work with a written checklist and clear owners.",
    client: "Confirm the plan, authorize access, and name your point of contact.",
    team: "Document the SOP, close calendar, escalation path, and reporting format.",
    timing: `Start within ${site.onboarding.startWithinBusinessDays} business days`,
  },
  {
    id: "ongoing",
    title: "Review and adjust coverage",
    summary: "Use the reporting routine to decide where hours should go as the workload changes.",
    client: "Review outputs, approve exceptions, and raise changes in workload.",
    team: `Provide a ${site.reporting.daily.toLowerCase()}, a ${site.reporting.weekly.toLowerCase()}, and a ${site.reporting.monthly.toLowerCase()}.`,
    timing: "Daily, weekly, and monthly",
  },
] as const satisfies readonly ProcessStep[];

export const homeProcessSteps = [
  onboardingSteps[0],
  onboardingSteps[2],
  onboardingSteps[4],
  onboardingSteps[6],
] as const;

export const first30Days = [
  {
    period: "Week 1",
    title: "Set up access and agree on deliverables",
    description:
      "Confirm user permissions, establish a document handoff, and agree on review owners and deadlines.",
  },
  {
    period: "Week 2",
    title: "Process recurring work",
    description:
      "Work through the first batch of transactions and keep a shared list of questions and missing documents.",
  },
  {
    period: "Week 3",
    title: "Review the workflow",
    description:
      "Compare time spent with the agreed task list. Update the SOP where approvals or handoffs are unclear.",
  },
  {
    period: "Week 4",
    title: "Review the reporting package",
    description:
      "Review reconciliations, outstanding issues, and reporting. Confirm where to focus the following month's hours.",
  },
] as const;

export const clientSetupChecklist = [
  "Your legal entity names and the accounting periods in scope.",
  "The accounting tools and records needed for the agreed tasks.",
  "Invitations with permissions limited to the accountant's responsibilities.",
  "A point of contact for questions, approvals, and missing documents.",
  "Your current close calendar, chart of accounts, and example deliverables.",
  "Any instructions for file naming, reporting, or exception handling.",
] as const;

export const selectionStages = [
  { title: "Application", description: "Check relevant work history, communication, and availability." },
  { title: "Technical test", description: "Assess transaction coding, reconciliations, and accounting judgment." },
  { title: "Software test", description: "Evaluate how the candidate completes and documents tasks in accounting software." },
  { title: "Interview", description: "Discuss past assignments, judgment calls, and how the candidate raises issues." },
  { title: "Background check", description: "Complete the background checks required by the hiring process." },
  { title: "Training", description: "Cover client access, review procedures, SOPs, and escalation before assignment." },
] as const;