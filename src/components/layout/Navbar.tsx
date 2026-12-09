"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartNoAxesColumnIncreasing, ChevronDown } from "lucide-react";
import {
  useEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { industries } from "@/content/industries";
import {
  ctaLinks,
  industryHref,
  primaryNav,
  routes,
  serviceHref,
} from "@/content/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { MobileDrawer, type NavigationGroup } from "./MobileDrawer";
import { ThemeToggle } from "./ThemeToggle";

const groups: readonly NavigationGroup[] = primaryNav.map((link) => {
  const group = { label: link.label, href: link.href };

  if ("menu" in link && link.menu === "services") {
    return {
      ...group,
      items: [
        { label: "All services", href: routes.services },
        ...services.map((service) => ({
          label: service.title,
          href: serviceHref(service.slug),
        })),
      ],
    };
  }

  if ("menu" in link && link.menu === "industries") {
    return {
      ...group,
      items: [
        { label: "All industries", href: routes.industries },
        ...industries.map((industry) => ({
          label: industry.title,
          href: industryHref(industry.slug),
        })),
      ],
    };
  }

  return group;
});

export function Navbar() {
  const pathname = usePathname();
  const desktopNavRef = useRef<HTMLElement>(null);
  const displayBrand = site.brand.startsWith("[")
    ? "Part Time Accountants"
    : site.brand;

  useEffect(() => {
    function closeOutsideDropdowns(event: PointerEvent) {
      if (!(event.target instanceof Node)) {
        return;
      }

      desktopNavRef.current
        ?.querySelectorAll<HTMLDetailsElement>("details[open]")
        .forEach((dropdown) => {
          if (!dropdown.contains(event.target as Node)) {
            dropdown.open = false;
          }
        });
    }

    document.addEventListener("pointerdown", closeOutsideDropdowns);

    return () => {
      document.removeEventListener("pointerdown", closeOutsideDropdowns);
    };
  }, []);

  function closeOnEscape(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== "Escape" || !event.currentTarget.open) {
      return;
    }

    event.preventDefault();
    event.currentTarget.open = false;
    event.currentTarget.querySelector("summary")?.focus();
  }

  function closeAfterNavigation(event: MouseEvent<HTMLAnchorElement>) {
    const dropdown = event.currentTarget.closest("details");

    if (dropdown) {
      dropdown.open = false;
    }
  }

  return (
    <div className="border-b border-base-300 bg-base-100/95 backdrop-blur">
      <div className="navbar mx-auto max-w-7xl gap-4 px-2 sm:px-4 lg:px-6 ">
        <Link
          href={routes.home}
          className="mr-auto inline-flex min-w-0 items-center gap-2 font-display text-sm  font-extrabold leading-tight sm:text-base md:text-lg"
          aria-current={pathname === routes.home ? "page" : undefined}
        >
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-field bg-primary text-primary-content">
            <ChartNoAxesColumnIncreasing size={18} aria-hidden="true" />
          </span>
          <span>{displayBrand}</span>
        </Link>

        <nav ref={desktopNavRef} aria-label="Main navigation" className="hidden xl:block ">
          <ul className="flex items-center gap-0.5">
            {groups.map((group) => {
              const selected =
                pathname === group.href || pathname.startsWith(`${group.href}/`);

              const triggerClass = selected
                ? "btn btn-ghost btn-sm gap-1 text-primary"
                : "btn btn-ghost btn-sm gap-1";

              return (
                <li key={group.href}>
                  {group.items ? (
                    <details
                      name="desktop-navigation"
                      className="relative"
                      onKeyDown={closeOnEscape}
                    >
                      <summary className={`${triggerClass} list-none [&::-webkit-details-marker]:hidden`}>
                        {group.label}
                        <ChevronDown size={14} aria-hidden="true" />
                      </summary>

                      <ul className="menu absolute top-full left-0 z-30 mt-2 grid w-[35rem] grid-cols-2 gap-1 rounded-box border border-base-300 bg-base-100 p-3 text-base-content shadow-xl ">
                        {group.items.map((item, index) => (
                          <li key={item.href} className={index === 0 ? "col-span-2" : undefined}>
                            <Link
                              href={item.href}
                              className={pathname === item.href ? "menu-active" : undefined}
                              aria-current={pathname === item.href ? "page" : undefined}
                              onClick={closeAfterNavigation}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      href={group.href}
                      className={triggerClass}
                      aria-current={selected ? "page" : undefined}
                    >
                      {group.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-4 xl:flex">
          <Link href={ctaLinks.trial.href} className="btn btn-outline btn-sm rounded-full">
            Free Trial
          </Link>
          <Link href={ctaLinks.hire.href} className="btn btn-primary btn-sm rounded-full">
            {ctaLinks.hire.label}
          </Link>
          <ThemeToggle />
        </div>

        <MobileDrawer groups={groups} />
      </div>
    </div>
  );
}