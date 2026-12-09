"use client";

import { Clock } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { markets, site, type MarketCode } from "@/content/site";

type CountryTabsProps = {
  defaultMarket?: MarketCode;
  countryNotes?: Readonly<Record<MarketCode, string>>;
};

export function CountryTabs({
  defaultMarket = "US",
  countryNotes,
}: CountryTabsProps) {
  const id = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeMarket, setActiveMarket] = useState<MarketCode>(defaultMarket);

  function moveBetweenTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % markets.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + markets.length) % markets.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = markets.length - 1;
        break;
      default:
        return;
    }

    const nextMarket = markets[nextIndex];

    if (nextMarket) {
      event.preventDefault();
      setActiveMarket(nextMarket.code);
      tabs.current[nextIndex]?.focus();
    }
  }

  return (
    <div className="rounded-box border border-base-300 bg-base-100 p-4 sm:p-6">
      <div
        role="tablist"
        aria-label="Accounting support by country"
        className="tabs tabs-box flex flex-wrap"
      >
        {markets.map((market, index) => (
          <button
            key={market.code}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            id={`${id}-${market.code}-tab`}
            role="tab"
            aria-selected={activeMarket === market.code}
            aria-controls={`${id}-${market.code}-panel`}
            tabIndex={activeMarket === market.code ? 0 : -1}
            className={activeMarket === market.code ? "tab tab-active" : "tab"}
            onClick={() => setActiveMarket(market.code)}
            onKeyDown={(event) => moveBetweenTabs(event, index)}
          >
            {market.name}
          </button>
        ))}
      </div>

      {markets.map((market) => (
        <div
          key={market.code}
          id={`${id}-${market.code}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-${market.code}-tab`}
          hidden={activeMarket !== market.code}
          tabIndex={0}
          className="mt-5 space-y-4"
        >
          {countryNotes?.[market.code] ? (
            <p className="leading-relaxed">{countryNotes[market.code]}</p>
          ) : (
            <ul className="list-disc space-y-2 pl-5 leading-relaxed">
              {market.knowledge.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}

          <p className="flex items-start gap-2 text-sm text-base-content/80">
            <Clock size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
            <span>
              At least {site.workingHours.minimumOverlapHours} hours of daily
              overlap · {market.timeZones}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}