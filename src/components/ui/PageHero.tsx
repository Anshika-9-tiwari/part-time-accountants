import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { ctaLinks, routes, type NavLink } from "@/content/navigation";
import { SmartImage } from "./SmartImage";

type PageHeroProps = {
  title: string;
  description: ReactNode;
  eyebrow?: string;
  breadcrumbs?: readonly NavLink[];
  showBreadcrumbs?: boolean;
  primaryAction?: NavLink | false;
  secondaryAction?: NavLink | false;
  image?: {
    src?: string;
    alt: string;
    priority?: boolean;
  };
  children?: ReactNode;
  imageOverlay?: ReactNode;
};

export function PageHero({
  title,
  description,
  eyebrow,
  breadcrumbs = [],
  showBreadcrumbs = true,
  primaryAction = ctaLinks.trial,
  secondaryAction = ctaLinks.hire,
  image,
  children,
  imageOverlay,
}: PageHeroProps) {
  return (
    <section data-theme="branddark" className="hero-grid bg-base-100 text-base-content">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {showBreadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-base-content/80">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={routes.home} className="hover:underline">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <ChevronRight size={14} aria-hidden="true" />
                  <Link href={crumb.href} className="hover:underline">
                    {crumb.label}
                  </Link>
                </li>
              ))}
              <li className="flex items-center gap-2" aria-current="page">
                <ChevronRight size={14} aria-hidden="true" />
                {title}
              </li>
            </ol>
          </nav>
        )}

        <div
          className={
            image
              ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
              : "max-w-4xl"
          }
        >
          <div>
            {eyebrow && (
              <p className="mb-4 inline-flex rounded-full bg-primary/15 px-3 py-1 text-xs font-bold tracking-wide text-primary uppercase">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
              {title}
            </h1>
            <div className="mt-5 max-w-2xl text-base leading-relaxed text-base-content/85 md:text-lg">
              {description}
            </div>

            {(primaryAction || secondaryAction) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {primaryAction && (
                  <Link href={primaryAction.href} className="btn btn-primary rounded-full">
                    {primaryAction.label}
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                )}
                {secondaryAction && (
                  <Link href={secondaryAction.href} className="btn btn-outline rounded-full">
                    {secondaryAction.label}
                  </Link>
                )}
              </div>
            )}

            {children}
          </div>

          {image && (
            <div className="relative">
              <SmartImage
                src={image.src}
                alt={image.alt}
                priority={image.priority}
                sizes="(max-width: 1023px) 100vw, (max-width: 1279px) 50vw, 580px"
              />
              {imageOverlay}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}