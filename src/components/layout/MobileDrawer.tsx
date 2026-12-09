"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { ctaLinks, type NavLink } from "@/content/navigation";
import { ThemeToggle } from "./ThemeToggle";

export type NavigationGroup = NavLink & {
  items?: readonly NavLink[];
};

type MobileDrawerProps = {
  groups: readonly NavigationGroup[];
};

export function MobileDrawer({ groups }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  function closeDrawer() {
    dialogRef.current?.close();
  }

  return (
    <div className="xl:hidden">
      <button
        type="button"
        className="btn btn-ghost btn-square"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-controls="mobile-navigation"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Menu size={24} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        aria-labelledby="mobile-navigation-title"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[min(24rem,100vw)] max-w-none border-l border-base-300 bg-base-100 p-0 text-base-content shadow-xl backdrop:bg-neutral/65"
      >
        <div className="flex min-h-full flex-col px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="mobile-navigation-title"
              className="font-display text-lg font-bold"
            >
              Menu
            </h2>
            <button
              type="button"
              className="btn btn-ghost btn-square"
              aria-label="Close navigation menu"
              onClick={closeDrawer}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-4">
            <ul className="menu w-full gap-1 p-0">
              {groups.map((group) => (
                <li key={group.href}>
                  {group.items ? (
                    <details>
                      <summary>{group.label}</summary>
                      <ul>
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className={pathname === item.href ? "menu-active" : undefined}
                              aria-current={pathname === item.href ? "page" : undefined}
                              onClick={closeDrawer}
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
                      className={pathname === group.href ? "menu-active" : undefined}
                      aria-current={pathname === group.href ? "page" : undefined}
                      onClick={closeDrawer}
                    >
                      {group.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto grid gap-3 border-t border-base-300 pt-5">
            <div className="mb-1">
              <ThemeToggle />
            </div>
            <Link
              href={ctaLinks.trial.href}
              className="btn btn-outline rounded-full"
              onClick={closeDrawer}
            >
              Free Trial
            </Link>
            <Link
              href={ctaLinks.hire.href}
              className="btn btn-primary rounded-full"
              onClick={closeDrawer}
            >
              {ctaLinks.hire.label}
            </Link>
          </div>
        </div>
      </dialog>
    </div>
  );
}