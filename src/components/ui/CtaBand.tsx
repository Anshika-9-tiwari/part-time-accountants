import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ctaLinks } from "@/content/navigation";
import { site } from "@/content/site";

type CtaBandProps = {
  title?: string;
  description?: string;
};

export function CtaBand({
  title = "Try a part-time accountant on a task you need done",
  description = `Start with ${site.trial.freeHours} free hours within ${site.trial.durationDays} days. Choose a task, review the work, and decide whether you want to continue.`,
}: CtaBandProps) {
  return (
    <section data-theme="branddark" className="hero-grid bg-base-100 text-base-content border-b border-base-300">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1fr_auto] lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-base-content/85 md:text-lg">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href={ctaLinks.trial.href} className="btn btn-primary rounded-full">
            {ctaLinks.trial.label}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link href={ctaLinks.hire.href} className="btn btn-outline rounded-full">
            {ctaLinks.hire.label}
          </Link>
        </div>
      </div>
    </section>
  );
}