export type Testimonial = {
  id: string;
  name: string;
  role: string;
  market: "US" | "UK" | "AU" | "CA";
  quote: string;
  isSample: true;
};

export const sampleTestimonialLabel = "Illustrative testimonial";

export const testimonials = [
  {
    id: "morgan-l",
    name: "Morgan L.",
    role: "Small business owner",
    market: "US",
    quote:
      "We started with bank and card reconciliations. At the end of the trial, I could see what had been cleared and which receipts my team still needed to find.",
    isSample: true, // TODO: replace with an approved testimonial before publication
  },
  {
    id: "jamie-r",
    name: "Jamie R.",
    role: "Accounting firm owner",
    market: "CA",
    quote:
      "Our reviewer received a workpaper pack with links to the source records and a short list of outstanding questions. That made it easier to assign the remaining work.",
    isSample: true, // TODO: replace with an approved testimonial before publication
  },
  {
    id: "priya-k",
    name: "Priya K.",
    role: "Finance manager",
    market: "UK",
    quote:
      "We gave the accountant our existing month-end checklist. Each update showed which schedules were ready for review and which were waiting for an approval.",
    isSample: true, // TODO: replace with an approved testimonial before publication
  },
  {
    id: "sam-t",
    name: "Sam T.",
    role: "Online retail operator",
    market: "AU",
    quote:
      "The trial focused on one week's payouts. We could trace the deposits back to orders, fees, and refunds and decide which checks to repeat each week.",
    isSample: true, // TODO: replace with an approved testimonial before publication
  },
  {
    id: "alex-d",
    name: "Alex D.",
    role: "Operations manager",
    market: "US",
    quote:
      "I used the weekly aging report to assign customer follow-ups. The disputed invoices were flagged separately, so our team knew which balances to review first.",
    isSample: true, // TODO: replace with an approved testimonial before publication
  },
  {
    id: "taylor-m",
    name: "Taylor M.",
    role: "Bookkeeping firm director",
    market: "UK",
    quote:
      "The accountant used our file naming and review checklist from the first assignment. When documents were missing, the notes made it clear what we needed to request from the client.",
    isSample: true, // TODO: replace with an approved testimonial before publication
  },
] as const satisfies readonly Testimonial[];

export const trialTestimonials = [
  testimonials[0],
  testimonials[1],
  testimonials[3],
] as const;