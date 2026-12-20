import { isPlaceholder, portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/EditorialMotion";

interface ExperienceSectionProps {
  isPageHero?: boolean;
}

export function ExperienceSection({ isPageHero = false }: ExperienceSectionProps) {
  const { experience } = portfolioConfig;

  return (
    <section className="bg-[var(--color-cosmic-latte)]">
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isPageHero ? "pt-14 pb-20 sm:pt-20 sm:pb-24" : "py-20 sm:py-24"
        }`}
      >
        <Reveal>
          <SectionHeading
            eyebrow="Relevant Experience"
            title="Hands-on operations, team coordination and stakeholder communication."
            description="Responsibilities transferable directly to remote Executive Assistance, Virtual Assistance and Business Operations roles."
          />
        </Reveal>

        <div className="mt-12 divide-y divide-[var(--color-coffee-bean)]/15 border-t border-b border-[var(--color-coffee-bean)]/15">
          {experience.map((item, idx) => {
            const showPeriod = !isPlaceholder(item.period);
            return (
              <Reveal key={item.organization} delay={idx * 0.05}>
                <article className="py-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)]">
                      {item.context}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[var(--color-deep-black)]">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--color-coffee-bean)]">
                      {item.role}
                    </p>
                    {showPeriod ? (
                      <p className="mt-1 text-xs text-[var(--color-coffee-muted)]">
                        {item.period}
                      </p>
                    ) : null}
                  </div>

                  <div className="lg:col-span-8">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm leading-relaxed text-[var(--color-coffee-bean)]">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-sangria)]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
