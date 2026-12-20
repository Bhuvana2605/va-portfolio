import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 mb-4 ${align === "center" ? "justify-center" : ""}`}
      >
        <span
          className={`inline-block w-8 h-px ${isDark ? "bg-[var(--color-whispy-blue)]" : "bg-[var(--color-sangria)]"}`}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? "text-[var(--color-whispy-blue)]" : "text-[var(--color-sangria)]"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-[-0.015em] ${
          isDark ? "text-[var(--color-cosmic-latte)]" : "text-[var(--color-deep-black)]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${
            isDark ? "text-[var(--color-whispy-blue)]" : "text-[var(--color-coffee-muted)]"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
