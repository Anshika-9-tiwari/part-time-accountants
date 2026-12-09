"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useState } from "react";
import { routes } from "@/content/navigation";
import { site, trialHeadline } from "@/content/site";

const salesEmail = site.contact.salesEmail;
const salesPhone =
  site.countriesServed.find((market) => market.code === "US")?.phone ?? "";

export function TopBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  return (
    <div className="bg-neutral text-neutral-content">
      <div className="mx-auto flex min-h-10 max-w-7xl items-center justify-between gap-3 px-4 py-1 text-sm sm:px-6 lg:px-8">
        <Link
          href={routes.trial}
          className="font-semibold underline-offset-4 hover:underline"
        >
          {trialHeadline}
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-5 md:flex">
            {!salesEmail.includes("[") && (
              <a href={`mailto:${salesEmail}`} className="hover:underline">
                {salesEmail}
              </a>
            )}
            {salesPhone && !salesPhone.includes("[") && (
              <a
                href={`tel:${salesPhone.replace(/[^\d+]/g, "")}`}
                className="hover:underline"
              >
                {salesPhone}
              </a>
            )}
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-sm btn-square"
            aria-label="Dismiss free trial announcement"
            onClick={() => setVisible(false)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}