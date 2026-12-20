"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ScreenshotItem } from "@/data/portfolio";

interface ScreenshotFrameProps {
  item: ScreenshotItem;
  onOpen: () => void;
  priority?: boolean;
  compact?: boolean;
}

export function ScreenshotFrame({
  item,
  onOpen,
  priority = false,
  compact = false,
}: ScreenshotFrameProps) {
  const frameType = item.frame ?? "plain";

  return (
    <figure className="group flex flex-col">
      <button
        type="button"
        onClick={onOpen}
        className="relative w-full text-left overflow-hidden border border-[var(--color-coffee-bean)]/18 bg-[var(--color-latte-pure)] transition-colors duration-200 hover:border-[var(--color-sangria)]/60 focus-visible:outline-2 focus-visible:outline-[var(--color-sangria)]"
        aria-label={`Inspect ${item.title} in full-screen lightbox`}
      >
        {frameType === "browser" ? (
          <div className="flex items-center justify-between border-b border-[var(--color-vintage-wine)]/20 bg-[var(--color-vintage-wine)] px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-powder-blue)]/45" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-powder-blue)]/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-powder-blue)]/70" />
            </div>
            <span className="truncate px-3 text-[11px] font-medium tracking-wide text-[var(--color-powder-blue)]">
              {item.title}
            </span>
            <Maximize2
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-powder-blue)] transition-opacity group-hover:opacity-75"
              aria-hidden="true"
            />
          </div>
        ) : frameType === "sheet" ? (
          <div className="flex items-center justify-between border-b border-[var(--color-vintage-wine)]/20 bg-[var(--color-vintage-wine)] px-3.5 py-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-powder-blue)]">
              Google Sheets · {item.title}
            </span>
            <Maximize2
              className="h-3.5 w-3.5 shrink-0 text-[var(--color-powder-blue)] transition-opacity group-hover:opacity-75"
              aria-hidden="true"
            />
          </div>
        ) : (
          <span
            className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 bg-[var(--color-deep-black)]/75 px-2 py-1 text-[11px] font-medium text-[var(--color-cosmic-latte)] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            aria-hidden="true"
          >
            <Maximize2 className="h-3 w-3" />
            Zoom
          </span>
        )}

        <div className="relative w-full bg-[var(--color-latte-pure)]">
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            sizes={
              compact
                ? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                : "(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1180px"
            }
            className="w-full h-auto block"
          />
        </div>
      </button>

      <figcaption className="mt-3 flex flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <h4 className="font-serif text-lg font-medium text-[var(--color-deep-black)]">
            {item.title}
          </h4>
          <button
            type="button"
            onClick={onOpen}
            className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-sangria)] hover:underline"
          >
            Enlarge
          </button>
        </div>
        <p className="text-sm leading-relaxed text-[var(--color-coffee-muted)]">
          {item.caption}
        </p>
      </figcaption>
    </figure>
  );
}

interface LightboxModalProps {
  items: ScreenshotItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    setZoomed(false);
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    setZoomed(false);
    onChangeIndex((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    setZoomed(false);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && items.length > 1) handlePrev();
      if (event.key === "ArrowRight" && items.length > 1) handleNext();
      if (event.key === "+" || event.key === "=") setZoomed(true);
      if (event.key === "-") setZoomed(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, items.length, handlePrev, handleNext, onClose]);

  return (
    <AnimatePresence>
      {isOpen && current ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot viewer: ${current.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--color-deep-black)]/95 text-[var(--color-cosmic-latte)]"
        >
          {/* Top toolbar */}
          <div className="flex items-center justify-between gap-4 border-b border-[var(--color-cosmic-latte)]/15 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-whispy-blue)]">
                Screenshot {activeIndex + 1} of {items.length}
              </p>
              <h3 className="truncate font-serif text-base sm:text-lg font-medium">
                {current.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 border border-[var(--color-cosmic-latte)]/25 px-3 py-1.5 text-xs font-medium hover:bg-[var(--color-cosmic-latte)]/10 transition-colors"
                aria-label={zoomed ? "Zoom out to fit screen" : "Zoom in for closer reading"}
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 bg-[var(--color-powder-blue)] px-3 py-1.5 text-xs font-semibold text-[var(--color-vintage-wine)] hover:opacity-90 transition-opacity"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Image viewport */}
          <div
            className={`relative flex-1 min-h-0 flex ${
              zoomed ? "overflow-auto items-start justify-start p-4 sm:p-8" : "overflow-hidden items-center justify-center p-4 sm:p-10"
            }`}
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            {items.length > 1 && !zoomed ? (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center border border-[var(--color-cosmic-latte)]/30 bg-[var(--color-deep-black)]/75 text-[var(--color-cosmic-latte)] hover:bg-[var(--color-sangria)] hover:border-[var(--color-sangria)] transition-colors"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-10 w-10 items-center justify-center border border-[var(--color-cosmic-latte)]/30 bg-[var(--color-deep-black)]/75 text-[var(--color-cosmic-latte)] hover:bg-[var(--color-sangria)] hover:border-[var(--color-sangria)] transition-colors"
                  aria-label="Next screenshot"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}

            <div
              className={
                zoomed
                  ? "mx-auto max-w-none cursor-zoom-out"
                  : "max-h-full max-w-full flex items-center justify-center cursor-zoom-in"
              }
              onClick={() => setZoomed((z) => !z)}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                quality={92}
                sizes={zoomed ? `${Math.max(current.width, 1400)}px` : "95vw"}
                className={
                  zoomed
                    ? "w-[1400px] max-w-none h-auto block bg-white"
                    : "max-h-[calc(100vh-12rem)] w-auto max-w-full object-contain block bg-white"
                }
              />
            </div>
          </div>

          {/* Caption + mobile prev/next bar */}
          <div className="border-t border-[var(--color-cosmic-latte)]/15 bg-[var(--color-coffee-bean)]/80 px-4 py-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--color-cosmic-latte)]/90 max-w-4xl">
              {current.caption}
            </p>
            {items.length > 1 ? (
              <div className="flex items-center gap-2 shrink-0 sm:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex flex-1 items-center justify-center gap-1 border border-[var(--color-cosmic-latte)]/30 px-3 py-2 text-xs font-medium"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex flex-1 items-center justify-center gap-1 border border-[var(--color-cosmic-latte)]/30 px-3 py-2 text-xs font-medium"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface ScreenshotGalleryProps {
  primary: ScreenshotItem[];
  supporting?: ScreenshotItem[];
  layout?: "full" | "two-col" | "three-col" | "featured-split";
  supportingLabel?: string;
}

export function ScreenshotGallery({
  primary,
  supporting = [],
  layout = "two-col",
  supportingLabel = "View supporting screenshots",
}: ScreenshotGalleryProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const allItems = [...primary, ...supporting];

  return (
    <div className="space-y-8">
      {layout === "full" ? (
        <div className="space-y-10">
          {primary.map((item, idx) => (
            <ScreenshotFrame
              key={item.id}
              item={item}
              onOpen={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      ) : layout === "featured-split" && primary.length >= 2 ? (
        <div className="space-y-8">
          <ScreenshotFrame
            item={primary[0]}
            onOpen={() => setActiveIndex(0)}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {primary.slice(1).map((item, idx) => (
              <ScreenshotFrame
                key={item.id}
                item={item}
                compact
                onOpen={() => setActiveIndex(idx + 1)}
              />
            ))}
          </div>
        </div>
      ) : layout === "three-col" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {primary.map((item, idx) => (
            <ScreenshotFrame
              key={item.id}
              item={item}
              compact
              onOpen={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {primary.map((item, idx) => (
            <ScreenshotFrame
              key={item.id}
              item={item}
              compact
              onOpen={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      )}

      {supporting.length > 0 ? (
        <div className="border-t border-[var(--color-coffee-bean)]/15 pt-6">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 border border-[var(--color-coffee-bean)]/25 bg-[var(--color-latte-pure)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-coffee-bean)] hover:border-[var(--color-sangria)] hover:text-[var(--color-sangria)] transition-colors"
            aria-expanded={expanded}
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
            {expanded
              ? `Hide supporting screenshots (${supporting.length})`
              : `${supportingLabel} (${supporting.length})`}
          </button>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  {supporting.map((item, idx) => (
                    <ScreenshotFrame
                      key={item.id}
                      item={item}
                      compact
                      onOpen={() => setActiveIndex(primary.length + idx)}
                    />
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ) : null}

      <LightboxModal
        items={allItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}
