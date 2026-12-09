'use client';

import { useEffect, useState } from 'react';

type ReviewImage = { src: string; alt: string };

type ReviewCarouselProps = {
  reviews: ReviewImage[];
  previousLabel: string;
  nextLabel: string;
  closeLabel: string;
  dialogLabel: string;
  counterLabel: string;
};

export function ReviewCarousel({
  reviews,
  previousLabel,
  nextLabel,
  closeLabel,
  dialogLabel,
  counterLabel,
}: ReviewCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const activeReview = reviews[activeIndex];
  const counter = counterLabel.replace('{index}', String(activeIndex + 1));

  const showPrevious = () => setActiveIndex((current) => (current - 1 + reviews.length) % reviews.length);
  const showNext = () => setActiveIndex((current) => (current + 1) % reviews.length);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
      if (event.key === 'ArrowLeft') setActiveIndex((current) => (current - 1 + reviews.length) % reviews.length);
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1) % reviews.length);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, reviews.length]);

  return (
    <div className="mx-auto max-w-[920px]">
      <div className="relative flex h-[min(62vw,450px)] min-h-[230px] items-center justify-center overflow-hidden rounded-[10px] border border-white/10 bg-white/[0.025] p-2.5 sm:p-4">
        <button
          type="button"
          aria-label={dialogLabel}
          aria-haspopup="dialog"
          onClick={() => setIsOpen(true)}
          className="block h-full w-full cursor-zoom-in focus-visible:outline-4 focus-visible:outline-yellow"
        >
          <img src={activeReview.src} alt={activeReview.alt} className="h-full w-full object-contain" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <button type="button" onClick={showPrevious} aria-label={previousLabel} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-xl text-white transition-colors hover:border-yellow hover:text-yellow focus-visible:outline-4 focus-visible:outline-yellow">
          <span aria-hidden="true">←</span>
        </button>
        <div className="flex flex-1 flex-col items-center gap-2">
          <span className="text-sm font-semibold text-white/70" aria-live="polite">{counter}</span>
          <div className="h-1 w-full max-w-[260px] overflow-hidden rounded-full bg-white/15" aria-hidden="true">
            <div className="h-full rounded-full bg-yellow transition-[width] duration-300" style={{ width: `${((activeIndex + 1) / reviews.length) * 100}%` }} />
          </div>
        </div>
        <button type="button" onClick={showNext} aria-label={nextLabel} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-xl text-white transition-colors hover:border-yellow hover:text-yellow focus-visible:outline-4 focus-visible:outline-yellow">
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-5 backdrop-blur-sm max-[480px]:p-3"
          role="dialog"
          aria-modal="true"
          aria-label={activeReview.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <button type="button" autoFocus aria-label={closeLabel} onClick={() => setIsOpen(false)} className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-3xl leading-none text-white hover:bg-white/20 focus-visible:outline-4 focus-visible:outline-yellow max-[480px]:right-3 max-[480px]:top-3">
            <span aria-hidden="true">×</span>
          </button>
          <img src={activeReview.src} alt={activeReview.alt} className="max-h-[90vh] max-w-[94vw] object-contain" />
          <div className="absolute bottom-4 flex items-center gap-6 text-white">
            <button type="button" onClick={showPrevious} aria-label={previousLabel} className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">←</button>
            <span aria-live="polite" className="text-sm text-white/80">{counter}</span>
            <button type="button" onClick={showNext} aria-label={nextLabel} className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20">→</button>
          </div>
        </div>
      )}
    </div>
  );
}
