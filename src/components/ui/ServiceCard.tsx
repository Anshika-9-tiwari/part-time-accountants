import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  FileCheck,
  FileText,
  History,
  Landmark,
  Receipt,
  Settings,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { serviceHref } from "@/content/navigation";
import type { Service, ServiceIcon } from "@/content/services";

const icons = {
  BarChart3,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  FileCheck,
  FileText,
  History,
  Landmark,
  Receipt,
  Settings,
  TrendingUp,
  Users,
} satisfies Record<ServiceIcon, LucideIcon>;

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];

  return (
    <article className="card card-border h-full border-base-300 bg-base-100 motion-safe:transition-transform motion-safe:hover:-translate-y-1">
      <div className="card-body">
        <span className="grid size-11 place-items-center rounded-field bg-primary/10 text-primary">
          <Icon size={22} aria-hidden="true" />
        </span>
        <h3 className="card-title mt-2 font-display">{service.title}</h3>
        <p className="leading-relaxed text-base-content/80">
          {service.shortDescription}
        </p>
        <div className="card-actions mt-4">
          <Link
            href={serviceHref(service.slug)}
            aria-label={`Explore ${service.title}`}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            Explore service
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}