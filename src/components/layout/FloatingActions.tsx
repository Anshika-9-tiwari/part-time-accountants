"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/content/site";

const whatsAppNumber = site.contact.whatsApp.includes("[")
  ? ""
  : site.contact.whatsApp.replace(/\D/g, "");

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setShowBackToTop(window.scrollY > 400);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
    };
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.getElementById("site-top")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }

  if (!showBackToTop && !whatsAppNumber) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-4 sm:right-6 sm:bottom-6">
      {showBackToTop && (
        <button
          type="button"
          className="btn btn-circle border-base-300 bg-base-100 shadow-md"
          aria-label="Back to top"
          onClick={scrollToTop}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}

      {whatsAppNumber && (
        <a
          href={`https://wa.me/${whatsAppNumber}`}
          className="btn btn-primary btn-circle shadow-md"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp size={22} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}