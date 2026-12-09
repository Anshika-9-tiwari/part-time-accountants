import {
  SiQuickbooks,
  SiSage,
  SiShopify,
  SiStripe,
  SiXero,
  SiZoho,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { site } from "@/content/site";

const logos: Readonly<Partial<Record<string, IconType>>> = {
  "QuickBooks Online": SiQuickbooks,
  "QuickBooks Desktop": SiQuickbooks,
  Xero: SiXero,
  Sage: SiSage,
  "Zoho Books": SiZoho,
  Shopify: SiShopify,
  Stripe: SiStripe,
};

const defaultTools = [
  site.software.accounting[0],
  site.software.accounting[2],
  site.software.accounting[3],
  site.software.accounting[4],
  site.software.payroll[0],
  site.software.billsAndExpenses[0],
  site.software.ecommerceAndPayments[0],
  site.software.ecommerceAndPayments[3],
];

export function SoftwareStrip({
  tools = defaultTools,
  label = "Accounting and finance software we work with",
}: {
  tools?: readonly string[];
  label?: string;
}) {
  return (
    <ul aria-label={label} className="flex flex-wrap items-center gap-3">
      {[...new Set(tools)].map((name) => {
        const Icon = logos[name];

        return (
          <li
            key={name}
            className="inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-4 py-2 text-sm font-semibold"
          >
            {Icon && <Icon size={17} aria-hidden="true" className="text-primary" />}
            {name}
          </li>
        );
      })}
    </ul>
  );
}