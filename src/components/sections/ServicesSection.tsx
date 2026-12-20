import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealRule } from "@/components/EditorialMotion";

interface ServicesSectionProps {
  showBorderBottom?: boolean;
  isPageHero?: boolean;
}

export function ServicesSection({
  showBorderBottom = true,
  isPageHero = false,
}: ServicesSectionProps) {
  const { services } = portfolioConfig;

  return (
    <section
      className={`bg-[var(--color-cosmic-latte)] ${
        showBorderBottom ? "border-b border-[var(--color-coffee-bean)]/12" : ""
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isPageHero ? "pt-14 pb-20 sm:pt-20 sm:pb-24" : "py-20 sm:py-24"
        }`}
      >
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="Services"
            title="Practical support across executive, client and operational workflows."
            description="Flexible remote support tailored to founders, small teams and growing businesses—without rigid one-size-fits-all packages."
          />
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center gap-2 border-b border-[var(--color-sangria)] pb-1 text-sm font-semibold text-[var(--color-sangria)] hover:text-[var(--color-deep-black)] hover:border-[var(--color-deep-black)] transition-colors w-fit"
          >
            Discuss your requirements
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <RevealRule className="mt-12 mb-10" />

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <Reveal key={service.index} delay={idx * 0.04}>
              <article className="h-full flex flex-col border-t border-[var(--color-coffee-bean)]/16 pt-5">
                <span className="font-serif italic text-xl text-[var(--color-sangria)]">
                  {service.index}
                </span>
                <h3 className="mt-2 font-serif text-[1.45rem] font-medium leading-snug text-[var(--color-deep-black)]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-coffee-muted)]">
                  {service.summary}
                </p>
                <ul className="mt-5 space-y-1.5 text-sm text-[var(--color-coffee-bean)]">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-sangria)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
