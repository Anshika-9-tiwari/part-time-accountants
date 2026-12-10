"use client";

import { useId, useState } from "react";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { servicesPage } from "@/content/services-page";
import {
  serviceCategories,
  type Service,
  type ServiceCategory,
} from "@/content/services";

type CategoryFilter = ServiceCategory | "all";

const categories = Object.keys(serviceCategories) as ServiceCategory[];

const filters: readonly { value: CategoryFilter; label: string }[] = [
  { value: "all", label: servicesPage.directory.allLabel },
  ...categories.map((category) => ({
    value: category,
    label: serviceCategories[category],
  })),
];

export function ServiceDirectory({ services }: { services: readonly Service[] }) {
  const resultsId = useId();
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const visibleServices =
    filter === "all"
      ? services
      : services.filter((service) => service.category === filter);

  return (
    <div>
      <div
        role="group"
        aria-label={servicesPage.directory.filterLabel}
        className="flex flex-wrap gap-2"
      >
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            aria-controls={resultsId}
            className={`btn btn-sm rounded-full ${
              filter === value ? "btn-primary" : "btn-outline"
            }`}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <p role="status" className="mt-4 text-sm text-base-content/75">
        {visibleServices.length} {visibleServices.length === 1 ? "service" : "services"} shown
      </p>

      <div id={resultsId} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}