"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  label?: string;
  fallbackHref?: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Navigates back to the exact previous page in browser history when available,
 * and falls back safely to `fallbackHref` if the user opened the page directly.
 */
export function BackButton({
  label = "Back",
  fallbackHref = "/",
  tone = "light",
  className = "",
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      const hasSameOriginReferrer =
        !document.referrer || document.referrer.startsWith(window.location.origin);
      if (hasSameOriginReferrer) {
        router.back();
        return;
      }
    }
    router.push(fallbackHref);
  };

  const colorClasses =
    tone === "dark"
      ? "text-[var(--color-powder-blue)] hover:opacity-75"
      : "text-[var(--color-vintage-wine)] hover:opacity-70";

  return (
    <button
      type="button"
      onClick={handleBack}
      className={`group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] transition-opacity cursor-pointer ${colorClasses} ${className}`}
    >
      <ArrowLeft
        className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  );
}
