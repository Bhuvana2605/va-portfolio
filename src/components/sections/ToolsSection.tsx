import { portfolioConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/EditorialMotion";

interface ToolsSectionProps {
  showBorderBottom?: boolean;
  isPageHero?: boolean;
}

export function ToolsSection({
  showBorderBottom = true,
  isPageHero = false,
}: ToolsSectionProps) {
  const { tools } = portfolioConfig;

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
        <Reveal>
          <SectionHeading
            eyebrow="Tools & Capabilities"
            title="Organised by workflow, not logo walls."
            description="The everyday productivity suites, operational trackers, AI tools and communication platforms I use to keep businesses running smoothly."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.05}>
              <div className="h-full border-t-2 border-[var(--color-sangria)] pt-5">
                <h3 className="font-serif text-xl font-medium text-[var(--color-deep-black)]">
                  {group.category}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-coffee-muted)]">
                  {group.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[var(--color-coffee-bean)]/12 pt-4">
                  {group.tools.map((tool) => (
                    <li
                      key={tool}
                      className="text-sm font-medium text-[var(--color-coffee-bean)]"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
