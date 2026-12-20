import { ArrowUpRight, FileText, Linkedin, Mail, MapPin, Globe } from "lucide-react";
import { isPlaceholder, portfolioConfig } from "@/data/portfolio";
import { Reveal } from "./EditorialMotion";

export function ContactSection() {
  const { contact, profile } = portfolioConfig;
  const hasEmail = !isPlaceholder(profile.email);
  const hasResume = !isPlaceholder(profile.resumePath);

  return (
    <section
      id="contact"
      className="bg-[var(--color-coffee-bean)] text-[var(--color-cosmic-latte)] scroll-mt-18"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="inline-block w-8 h-px bg-[var(--color-whispy-blue)]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-whispy-blue)]">
                {contact.eyebrow}
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[-0.02em] text-[var(--color-cosmic-latte)]">
              {contact.heading}
            </h2>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--color-whispy-blue)]">
              {contact.copy}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              {hasEmail ? (
                <a
                  href={`mailto:${profile.email}?subject=Virtual%20Assistant%20Enquiry`}
                  className="inline-flex items-center gap-2 bg-[var(--color-powder-blue)] px-6 py-3.5 text-sm font-semibold text-[var(--color-vintage-wine)] hover:opacity-90 transition-opacity"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Bhuvana
                </a>
              ) : (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--color-powder-blue)] px-6 py-3.5 text-sm font-semibold text-[var(--color-vintage-wine)] hover:opacity-90 transition-opacity"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  Message on LinkedIn
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {hasEmail ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--color-cosmic-latte)]/30 px-5 py-3.5 text-sm font-medium text-[var(--color-cosmic-latte)] hover:border-[var(--color-whispy-blue)] hover:text-[var(--color-whispy-blue)] transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn Profile
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              {hasResume ? (
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[var(--color-cosmic-latte)]/30 px-5 py-3.5 text-sm font-medium text-[var(--color-cosmic-latte)] hover:border-[var(--color-whispy-blue)] hover:text-[var(--color-whispy-blue)] transition-colors"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View Resume
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border-t lg:border-t-0 lg:border-l border-[var(--color-cosmic-latte)]/20 pt-8 lg:pt-0 lg:pl-10 space-y-6">
              <div className="flex items-start gap-3.5">
                <Globe className="h-5 w-5 shrink-0 text-[var(--color-whispy-blue)] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-whispy-blue)]">
                    Availability
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-[var(--color-cosmic-latte)]">
                    {profile.availability}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 shrink-0 text-[var(--color-whispy-blue)] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-whispy-blue)]">
                    Location
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-[var(--color-cosmic-latte)]">
                    {profile.location} (IST · Flexible for international overlap)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 shrink-0 text-[var(--color-whispy-blue)] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-whispy-blue)]">
                    Direct Contact
                  </p>
                  {hasEmail ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 inline-block text-sm sm:text-base text-[var(--color-cosmic-latte)] underline decoration-[var(--color-whispy-blue)]/50 underline-offset-4 hover:text-[var(--color-whispy-blue)] transition-colors"
                    >
                      {profile.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-[var(--color-cosmic-latte)]/85">
                      Connect via{" "}
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[var(--color-whispy-blue)] underline-offset-4 hover:text-[var(--color-whispy-blue)] transition-colors"
                      >
                        LinkedIn
                      </a>{" "}
                      to request direct email &amp; resume details.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
