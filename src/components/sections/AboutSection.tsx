import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/EditorialMotion";

interface AboutSectionProps {
  showBorderBottom?: boolean;
  isPageHero?: boolean;
}

export function AboutSection({
  showBorderBottom = true,
  isPageHero = false,
}: AboutSectionProps) {
  const { profile, about } = portfolioConfig;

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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={about.eyebrow} title={about.heading} />
            <div className="mt-8 border-l-2 border-[var(--color-vintage-wine)] pl-5 text-sm text-[var(--color-vintage-wine)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-sangria)]">
                Education
              </p>
              <p className="mt-1.5 font-medium">{profile.education.degree}</p>
              <p className="text-[var(--color-coffee-muted)]">
                {profile.education.institution} · {profile.education.graduationYear}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[1.0625rem] leading-[1.75] text-[var(--color-coffee-bean)]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[var(--color-coffee-bean)]/15">
              {about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-serif text-lg font-medium text-[var(--color-deep-black)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-coffee-muted)]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
