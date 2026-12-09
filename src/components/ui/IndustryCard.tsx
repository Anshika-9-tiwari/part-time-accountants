import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calculator,
  Factory,
  HardHat,
  HeartHandshake,
  Laptop,
  ShoppingCart,
  Stethoscope,
  Store,
  Truck,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import type { Industry, IndustryIcon } from "@/content/industries";
import { industryHref } from "@/content/navigation";

const icons = {
  Briefcase,
  Building2,
  Calculator,
  Factory,
  HardHat,
  HeartHandshake,
  Laptop,
  ShoppingCart,
  Stethoscope,
  Store,
  Truck,
  Utensils,
} satisfies Record<IndustryIcon, LucideIcon>;

export function IndustryCard({
  industry,
  compact = false,
}: {
  industry: Industry;
  compact?: boolean;
}) {
  const Icon = icons[industry.icon];

  return (
    <article className="card card-border h-full border-base-300 bg-base-100 motion-safe:transition-transform motion-safe:hover:-translate-y-1">
      <div className="card-body">
        <span className="grid size-11 place-items-center rounded-field bg-primary/10 text-primary">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 className="card-title mt-2 font-display">{industry.title}</h3>
        {!compact && (
          <p className="leading-relaxed text-base-content/80">{industry.intro}</p>
        )}
        <div className="card-actions mt-4">
          <Link
            href={industryHref(industry.slug)}
            aria-label={`Explore ${industry.title}`}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            Explore industry
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}