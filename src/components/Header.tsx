"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { isPlaceholder, portfolioConfig } from "@/data/portfolio";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Tools", href: "/tools" },
  { label: "Experience", href: "/experience" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasResume = !isPlaceholder(portfolioConfig.profile.resumePath);
  const resumeHref = hasResume ? portfolioConfig.profile.resumePath : "/contact";

  const isActive = (href: string) =>
    pathname === href || (href === "/projects" && pathname.startsWith("/projects/"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-[var(--color-powder-blue)]/95 backdrop-blur-sm border-b border-[var(--color-vintage-wine)]/25"
          : "bg-[var(--color-powder-blue)] border-b border-[var(--color-vintage-wine)]/18"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Editorial wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-[var(--color-deep-black)]"
          aria-label="Bhuvana Sri Chikoti — Home"
        >
          <span className="font-serif text-xl sm:text-[1.35rem] font-semibold tracking-[-0.02em]">
            Bhuvana <span className="italic font-medium text-[var(--color-sangria)]">Sri</span>
          </span>
          <span className="hidden xl:inline-block text-[11px] uppercase tracking-[0.16em] text-[var(--color-lagoon-deep)]/75">
            Virtual Assistant
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[13px] font-medium tracking-[0.02em] transition-colors ${
                  active
                    ? "text-[var(--color-sangria)] underline decoration-[var(--color-sangria)]/60 underline-offset-8"
                    : "text-[var(--color-coffee-bean)] hover:text-[var(--color-sangria)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          {hasResume ? (
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--color-vintage-wine)]/35 bg-transparent px-3.5 py-2 text-[13px] font-medium text-[var(--color-vintage-wine)] hover:bg-[var(--color-vintage-wine)]/10 transition-colors"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 border border-[var(--color-vintage-wine)]/35 bg-transparent px-3.5 py-2 text-[13px] font-medium text-[var(--color-vintage-wine)] hover:bg-[var(--color-vintage-wine)]/10 transition-colors"
              title="Resume available on request"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </Link>
          )}

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 bg-[var(--color-sangria)] px-4 py-2 text-[13px] font-medium text-[var(--color-blush-ink)] hover:bg-[var(--color-sangria-deep)] transition-colors"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center p-2 text-[var(--color-deep-black)] hover:text-[var(--color-sangria)] transition-colors"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[var(--color-vintage-wine)]/20 bg-[var(--color-powder-blue)]"
          >
            <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[var(--color-coffee-bean)]/10 py-3 font-serif text-xl text-[var(--color-deep-black)] hover:text-[var(--color-sangria)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                {hasResume ? (
                  <a
                    href={resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[var(--color-coffee-bean)]/30 px-4 py-3 text-sm font-medium text-[var(--color-coffee-bean)]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    View Resume
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 border border-[var(--color-coffee-bean)]/30 px-4 py-3 text-sm font-medium text-[var(--color-coffee-bean)]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Request Resume
                  </Link>
                )}
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 bg-[var(--color-sangria)] px-4 py-3 text-sm font-medium text-[var(--color-blush-ink)]"
                >
                  Let&apos;s Work Together
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
