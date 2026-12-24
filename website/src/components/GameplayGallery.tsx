import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  type GameplayScreenshot,
  SITE_CONFIG,
} from '../data/siteConfig';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function GameplayGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const visibleShots = SITE_CONFIG.screenshots;

  const activeShot: GameplayScreenshot | null =
    lightboxIndex !== null && visibleShots[lightboxIndex]
      ? visibleShots[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleShots.length) % visibleShots.length;
    });
  }, [visibleShots.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleShots.length;
    });
  }, [visibleShots.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      className="relative border-t border-[var(--cFFC0D8)]/8 bg-[var(--c1A1021)] py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.08em] text-[var(--cFFA8C8)]">
                Gameplay Showcase
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--cF9F0F4)]">
                Your world. Your way.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--cB9A3B5)] sm:text-lg">
                The familiar block-building experience, brought to a new platform.
              </p>
            </div>

          </div>
        </Reveal>

        {/* Gallery Grid preserving exact natural aspect ratios */}
        <div className="mt-10 space-y-5 sm:mt-12 sm:space-y-6">
          {/* Featured Moonlit Garden */}
          <Reveal delayMs={40}>
            <GalleryCard
              shot={visibleShots[0]}
              onOpen={() => setLightboxIndex(0)}
              featured
            />
          </Reveal>

          {/* Two Complementary Shots */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
            {visibleShots[1] && (
              <Reveal delayMs={80}>
                <GalleryCard
                  shot={visibleShots[1]}
                  onOpen={() => setLightboxIndex(1)}
                />
              </Reveal>
            )}
            {visibleShots[2] && (
              <Reveal delayMs={120}>
                <GalleryCard
                  shot={visibleShots[2]}
                  onOpen={() => setLightboxIndex(2)}
                />
              </Reveal>
            )}
          </div>

          {/* Full-Width Mobile Gameplay */}
          {visibleShots[3] && (
            <Reveal delayMs={160}>
              <GalleryCard
                shot={visibleShots[3]}
                onOpen={() => setLightboxIndex(3)}
                featured
              />
            </Reveal>
          )}

          {/* Pair of Multiplayer & Desert Vistas */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
            {visibleShots[4] && (
              <Reveal delayMs={180}>
                <GalleryCard
                  shot={visibleShots[4]}
                  onOpen={() => setLightboxIndex(4)}
                />
              </Reveal>
            )}
            {visibleShots[5] && (
              <Reveal delayMs={210}>
                <GalleryCard
                  shot={visibleShots[5]}
                  onOpen={() => setLightboxIndex(5)}
                />
              </Reveal>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeShot && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--c0B070E)]/95 p-4 backdrop-blur-md sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="mb-4 flex w-full max-w-5xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--cF9F0F4)] sm:text-base">
                {activeShot.title}
              </p>
              <p className="text-xs text-[var(--cB9A3B5)]">
                {activeShot.platformLabel}{' '}
                <span aria-hidden="true">·</span>{' '}
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {visibleShots.length}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close screenshot viewer"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1A1021)] text-[var(--cF9F0F4)] transition-colors duration-200 hover:border-[var(--cFFA8C8)]/40 hover:bg-[var(--c25162E)]"
            >
              <X className="h-5 w-5" strokeWidth={1.85} />
            </button>
          </div>

          <div
            className="animate-lightbox-in relative flex w-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full overflow-hidden rounded-2xl border border-[var(--cFFC0D8)]/16 bg-[var(--c120B16)] shadow-2xl">
              <img
                key={activeShot.id}
                src={activeShot.src}
                alt={activeShot.alt}
                referrerPolicy="no-referrer"
                className="animate-lightbox-in max-h-[68dvh] w-full object-contain"
              />
            </div>

            {visibleShots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous screenshot"
                  className="hidden h-11 w-11 items-center justify-center rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c120B16)]/85 text-[var(--cF9F0F4)] backdrop-blur transition-colors duration-200 hover:border-[var(--cFFA8C8)]/60 hover:text-[var(--cFFA8C8)] sm:absolute sm:left-3 sm:flex"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next screenshot"
                  className="hidden h-11 w-11 items-center justify-center rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c120B16)]/85 text-[var(--cF9F0F4)] backdrop-blur transition-colors duration-200 hover:border-[var(--cFFA8C8)]/60 hover:text-[var(--cFFA8C8)] sm:absolute sm:right-3 sm:flex"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={2} />
                </button>
              </>
            )}
          </div>

          <div
            className="mt-4 flex w-full max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--cB9A3B5)]">
              {activeShot.caption}
            </p>
            {visibleShots.length > 1 && (
              <div className="flex items-center gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1A1021)] px-4 text-sm font-medium text-[var(--cF9F0F4)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--cFFC0D8)]/16 bg-[var(--c1A1021)] px-4 text-sm font-medium text-[var(--cF9F0F4)]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

interface GalleryCardProps {
  shot: GameplayScreenshot;
  onOpen: () => void;
  featured?: boolean;
}

function GalleryCard({ shot, onOpen, featured = false }: GalleryCardProps) {
  return (
    <figure className="group flex flex-col">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${shot.title} fullscreen`}
        className="relative block w-full overflow-hidden rounded-2xl border border-[var(--cFFC0D8)]/12 bg-[var(--c120B16)] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--cF26C9C)]/45 focus-visible:outline-2 focus-visible:outline-[var(--cFFA8C8)]"
      >
        <div className={`relative w-full overflow-hidden ${shot.aspectClass}`}>
          <SafeImage
            src={shot.src}
            alt={shot.alt}
            fallbackLabel={shot.title}
            imgClassName="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.025]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--c120B16)]/80 via-[var(--c120B16)]/25 to-transparent opacity-90 transition-opacity duration-200 group-hover:opacity-100"
          />

          <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--c120B16)]/70 text-[var(--cF9F0F4)]/90 opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            <Expand className="h-4 w-4" strokeWidth={1.75} />
          </div>

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-4 py-3.5 sm:px-5 sm:py-4">
            <div>
              <h3
                className={`font-semibold text-[var(--cF9F0F4)] ${
                  featured ? 'text-base sm:text-xl' : 'text-base sm:text-lg'
                }`}
              >
                {shot.title}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--cF9F0F4)]/78 sm:text-sm">
                {shot.platformLabel}
              </p>
            </div>
            <span className="shrink-0 text-xs font-medium text-[var(--cFFA8C8)] sm:hidden">
              Tap to view
            </span>
          </div>
        </div>
      </button>
      <figcaption className="mt-3 px-1 text-sm leading-relaxed text-[var(--cB9A3B5)]">
        {shot.caption}
      </figcaption>
    </figure>
  );
}
