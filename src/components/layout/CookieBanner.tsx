"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { routes } from "@/content/navigation";

type CookiePreference = "accepted" | "declined";

const storageKey = "site-cookie-preference";
const changeEvent = "site-cookie-preference-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(changeEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(changeEvent, onChange);
  };
}

function readPreference(): CookiePreference | "unset" {
  try {
    const value = window.localStorage.getItem(storageKey);
    return value === "accepted" || value === "declined" ? value : "unset";
  } catch {
    return "unset";
  }
}

function serverPreference() {
  return "loading" as const;
}

export function CookieBanner() {
  const storedPreference = useSyncExternalStore<
    CookiePreference | "unset" | "loading"
  >(subscribe, readPreference, serverPreference);

  const [currentChoice, setCurrentChoice] = useState<CookiePreference>();

  function savePreference(value: CookiePreference) {
    setCurrentChoice(value);

    try {
      window.localStorage.setItem(storageKey, value);
      window.dispatchEvent(new Event(changeEvent));
    } catch {
      // The choice still applies to the current page when storage is unavailable.
    }
  }

  if (currentChoice || storedPreference !== "unset") {
    return null;
  }

  return (
    <section
      aria-labelledby="cookie-preference-title"
      className="fixed inset-x-4 bottom-4 z-40 max-w-lg rounded-box border border-base-300 bg-base-100 p-5 text-base-content shadow-xl sm:right-auto sm:bottom-6 sm:left-6"
    >
      <h2 id="cookie-preference-title" className="font-display text-lg font-bold">
        Cookie preferences
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-base-content/80">
        Your browser stores preferences such as your theme and cookie choice.
        You can accept or decline optional cookies.{" "}
        <Link href={routes.cookies} className="font-medium text-primary underline">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-primary btn-sm rounded-full"
          onClick={() => savePreference("accepted")}
        >
          Accept
        </button>
        <button
          type="button"
          className="btn btn-outline btn-sm rounded-full"
          onClick={() => savePreference("declined")}
        >
          Decline
        </button>
      </div>
    </section>
  );
}