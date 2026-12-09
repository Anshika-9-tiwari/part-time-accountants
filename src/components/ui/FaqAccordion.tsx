import type { Faq } from "@/content/faqs";
import { SectionHeading } from "./SectionHeading";

type FaqAccordionProps = {
  items: readonly Faq[];
  id?: string;
  title?: string;
};

export function FaqAccordion({
  items,
  id = "faq",
  title = "Frequently asked questions",
}: FaqAccordionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={`${id}-title`} className="bg-base-200 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id={`${id}-title`} eyebrow="FAQs" title={title} />

        <div className="mt-8 space-y-3">
          {items.map(({ question, answer }) => (
            <details
              key={question}
              name={`${id}-items`}
              className="collapse collapse-arrow rounded-box border border-base-300 bg-base-100"
            >
              <summary className="collapse-title font-semibold focus-visible:outline-offset-[-4px]">
                {question}
              </summary>
              <div className="collapse-content">
                <p className="leading-relaxed text-base-content/80">{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}