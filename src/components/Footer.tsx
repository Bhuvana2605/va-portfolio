import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { isPlaceholder, portfolioConfig } from "@/data/portfolio";

export function Footer() {
  const { profile, featuredProjects } = portfolioConfig;
  const hasEmail = !isPlaceholder(profile.email);
  const hasResume = !isPlaceholder(profile.resumePath);
  const currentYear = 2026;

  return (
    <footer className="bg-[var(--color-coffee-footer)] text-[var(--color-cosmic-latte)] border-t border-[var(--color-whispy-blue)]/18">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-serif text-2xl font-medium tracking-[-0.015em] text-[var(--color-cosmic-latte)]"
            >
              Bhuvana Sri{" "}
              <span className="italic text-[var(--color-whispy-blue)]">Chikoti</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-whispy-blue)]/85">
              {profile.title}. Based in {profile.location} — supporting remote teams,
              founders and international clients with organised administrative systems.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-whispy-blue)]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Featured Projects", href: "/projects" },
                { label: "Tools & Skills", href: "/tools" },
                { label: "Experience", href: "/experience" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-cosmic-latte)]/80 hover:text-[var(--color-cosmic-latte)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-whispy-blue)]">
              Case Studies & Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredProjects.map((project) => (
                <li key={project.id}>
                  <Link
                    href={project.href}
                    className="text-[var(--color-cosmic-latte)]/80 hover:text-[var(--color-cosmic-latte)] transition-colors"
                  >
                    {project.number}. {project.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--color-whispy-blue)] hover:text-[var(--color-cosmic-latte)] transition-colors"
                >
                  LinkedIn Profile
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              {hasEmail ? (
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[var(--color-whispy-blue)] hover:text-[var(--color-cosmic-latte)] transition-colors"
                  >
                    {profile.email}
                  </a>
                </li>
              ) : null}
              {hasResume ? (
                <li>
                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-whispy-blue)] hover:text-[var(--color-cosmic-latte)] transition-colors"
                  >
                    Resume (PDF)
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--color-cosmic-latte)]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--color-whispy-blue)]/75">
          <p>© {currentYear} {profile.name}. All rights reserved.</p>
          <p>Portfolio case studies include simulated agency datasets for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
