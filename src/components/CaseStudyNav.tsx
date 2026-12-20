import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CaseStudyLink {
  label: string;
  title: string;
  href: string;
}

interface CaseStudyNavProps {
  prev?: CaseStudyLink;
  next?: CaseStudyLink;
}

export function CaseStudyNav({ prev, next }: CaseStudyNavProps) {
  return (
    <section className="bg-[var(--color-cosmic-latte)] border-t border-[var(--color-coffee-bean)]/15">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            {prev ? (
              <Link
                href={prev.href}
                className="group block border border-[var(--color-coffee-bean)]/15 bg-[var(--color-latte-pure)] p-6 hover:border-[var(--color-sangria)] transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)]">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  {prev.label}
                </span>
                <p className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[var(--color-deep-black)]">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <Link
                href="/projects"
                className="group block border border-[var(--color-coffee-bean)]/15 bg-[var(--color-latte-pure)] p-6 hover:border-[var(--color-sangria)] transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)]">
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  Back to Portfolio
                </span>
                <p className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[var(--color-deep-black)]">
                  All Featured Projects
                </p>
              </Link>
            )}
          </div>

          <div>
            {next ? (
              <Link
                href={next.href}
                className="group block text-left sm:text-right border border-[var(--color-coffee-bean)]/15 bg-[var(--color-latte-pure)] p-6 hover:border-[var(--color-sangria)] transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)] sm:justify-end">
                  {next.label}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <p className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[var(--color-deep-black)]">
                  {next.title}
                </p>
              </Link>
            ) : (
              <Link
                href="/contact"
                className="group block text-left sm:text-right border border-[var(--color-vintage-wine)] bg-[var(--color-vintage-wine)] p-6 hover:opacity-92 transition-opacity"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-whispy-blue)] sm:justify-end">
                  Ready to Collaborate?
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
                <p className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[var(--color-cosmic-latte)]">
                  Let&apos;s Work Together
                </p>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
