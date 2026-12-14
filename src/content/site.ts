export type MarketCode = "US" | "UK" | "AU" | "CA" ;
export type CurrencyCode = "USD" | "GBP" | "AUD" | "CAD" ;
export type SocialPlatform =
  | "linkedin"
  | "facebook"
  | "instagram"
  | "x"
  | "youtube";

export type Market = {
  code: MarketCode;
  name: string;
  currency: CurrencyCode;
  timeZones: string;
  phone: string;
  knowledge: readonly string[];
};

export const markets: readonly Market[] = [
  {
    code: "US",
    name: "USA",
    currency: "USD",
    timeZones: "ET, CT, and PT",
    phone: "+1 276 555 0199", // TODO: replace
    knowledge: [
      "Bookkeeping using US GAAP policies supplied by your finance team.",
      "Multi-state sales tax schedules and 1099 preparation support.",
      "Payroll support for W-2s and Forms 941 and 940.",
      "Workpapers for Forms 1040, 1120, 1120-S, and 1065.",
    ],
  },
  {
    code: "CA",
    name: "Canada",
    currency: "CAD",
    timeZones: "Client's Canadian time zone",
    phone: "+1 276 555 0199", // TODO: replace
    knowledge: [
      "GST/HST and PST/QST return preparation support.",
      "Payroll remittance schedules and T4 and T4A preparation support.",
      "T2 and T1 workpapers for your review.",
    ],
  },
  // {
  //   code: "NZ",
  //   name: "New Zealand",
  //   currency: "NZD",
  //   timeZones: "Client's New Zealand time zone",
  //   phone: "+1 276 555 0199", // TODO: replace
  //   knowledge: [
  //     "GST/HST and PST/QST return preparation support.",
  //     "Payroll remittance schedules and T4 and T4A preparation support.",
  //     "T2 and T1 workpapers for your review.",
  //   ],
  // },
  {
    code: "UK",
    name: "UK",
    currency: "GBP",
    timeZones: "GMT and BST",
    phone: "+44 244 555 0199", 
    knowledge: [
      "VAT return preparation support for Making Tax Digital.",
      "PAYE, RTI, and CIS reconciliation support.",
      "Year-end accounts workpapers under FRS 102 or FRS 105.",
      "CT600 and Self Assessment workpapers, plus management accounts.",
    ],
  },
  {
    code: "AU",
    name: "Australia",
    currency: "AUD",
    timeZones: "AEST and AEDT",
    phone: "+61 2 5555 0199", // TODO: replace
    knowledge: [
      "BAS and IAS workpapers and GST reconciliation.",
      "Single Touch Payroll and superannuation support.",
      "Company, trust, and SMSF workpapers for your review.",
    ],
  },
];

export const site = {
  brand: "Part-Time Accountant", // TODO: replace
  tagline: "Part-time accountants. Full-time peace of mind.",
  domain: "parttimeaccountant.com", // TODO: replace
  legalEntity: {
    name: "Advance Finserv", // TODO: replace
    city: "New Delhi", // TODO: replace
    country: "India",
  },
  offer:
    "Dedicated remote accountants and bookkeepers, hired by the hour or on monthly part-time plans.",
  audiences: {
    business: {
      title: "Business owners and finance teams",
      description:
        "Get recurring bookkeeping and accounting work done inside the tools your team already uses.",
    },
    accountingFirm: {
      title: "Accounting, CPA, and bookkeeping firms",
      description:
        "Add white-label production capacity while your firm manages client relationships, reviews, and approvals.",
    },
  },
  deliveryCountry: "India",
  countriesServed: markets,
  contact: {
    generalEmail: "hello@parttimeaccountant.com", // TODO: replace
    salesEmail: "sales@parttimeaccountant.com", // TODO: replace
    supportEmail: "support@parttimeaccountant.com", // TODO: replace
    whatsApp: "+912346248223", // TODO: replace
    officeAddress: "New Delhi, INDIA", // TODO: replace
    responseTime: "Within one business day",
  },
  workingHours: {
    days: "Monday to Friday",
    minimumOverlapHours: 4,
    timeZoneSummary: "US ET, CT, and PT, UK GMT and BST, AU AEST and AEDT, and Canadian time zones",
  },
  trial: {
    freeHours: 10,
    durationDays: 7,
    maxPerCompany: 1,
    creditCardRequired: false,
    obligation: false,
    ndaBeforeDataAccess: true,
  },
  onboarding: {
    profileMatchWindow: "24–48 hours",
    startWithinBusinessDays: 3,
  },
  contract: {
    billingTerm: "Month-to-month",
    cancellationNoticeDays: 15,
    setupFee: 0,
  },
  guarantees: {
    replacement: "Free replacement of the accountant",
    leaveCoverage: "Backup accountant during leave",
  },
  quality: {
    review: "Two-step review by a preparer and a reviewer",
    documentation: "Written SOPs and checklists",
    invoiceDetail: "A time sheet with every invoice",
  },
  reporting: {
    daily: "Daily end-of-day update",
    weekly: "Weekly summary",
    monthly: "Monthly review call with an account manager",
  },
  security: {
    practices: [
      "An NDA for every accountant",
      "Work inside the client's own software",
      "Role-based access",
      "Two-factor authentication",
      "Password manager",
      "Encrypted devices",
      "VPN",
      "No local data storage",
      "Access removed and data deleted at exit",
    ],
    certificationFlags: {
      iso27001: false,
      soc2: false,
      gdprAligned: true,
    },
  },
  stats: [
    { value: 150, suffix: "+", label: "Clients", isSample: true }, // TODO: replace with real value
    { value: 60, suffix: "+", label: "Accountants", isSample: true }, // TODO: replace with real value
    { value: 5, label: "Countries", isSample: true }, // TODO: replace with real value
    { value: 96, suffix: "%", label: "Client retention", isSample: true }, // TODO: replace with real value
    { value: 60, prefix: "Up to ", suffix: "%", label: "Cost savings", isSample: true }, // TODO: replace with real value
  ],
  social: [
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/" }, // TODO: replace 
    { platform: "facebook", label: "Facebook", href: "https://www.facebook.com/" }, // TODO: replace
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/" }, // TODO: replace
    { platform: "x", label: "X", href: "https://x.com/" }, // TODO: replace
    { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/" }, // TODO: replace
  ] satisfies readonly {
    platform: SocialPlatform;
    label: string;
    href: string;
  }[],
  software: {
    accounting: [
      "QuickBooks Online",
      "QuickBooks Desktop",
      "Xero",
      "Sage",
      "NetSuite",
      "FreshBooks",
      "Zoho Books",
      "Wave",
      "MYOB",
    ],
    payroll: [
      "Gusto",
      "ADP",
      "Paychex",
      "BrightPay",
      "Employment Hero",
      "Wagepoint",
    ],
    billsAndExpenses: ["BILL", "Dext", "Hubdoc", "Expensify", "Ramp"],
    ecommerceAndPayments: [
      "Shopify",
      "Amazon Seller Central",
      "A2X",
      "Stripe",
      "PayPal",
      "Square",
    ],
    reporting: ["Excel", "Google Sheets", "Power BI", "Fathom"],
  },
  legal: {
    taxDisclaimer:
      "[BRAND NAME] is not a CPA firm and does not provide audit or attest services. Tax returns are prepared for review and filing by you or your licensed preparer where the law requires it.", // TODO: replace
    trademarkNote:
      "All product names and logos are trademarks of their owners. No affiliation is implied.",
    
  },
} as const;

export const trialHeadline = `${site.trial.freeHours} free hours — no credit card`;