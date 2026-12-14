'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type Photo = {
  src: string;
  ratio: string;
  label: string;
};

export function GalleryGrid({
  photos,
  previewIndices,
  morePhotosLabel,
  previousLabel,
  nextLabel,
  closeLabel,
}: {
  photos: Photo[];
  previewIndices: number[];
  morePhotosLabel: string;
  previousLabel: string;
  nextLabel: string;
  closeLabel: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];
  const desktopPreviewColumns = [0, 1, 2].map((column) =>
    previewIndices.filter((_, index) => index % 3 === column),
  );
  const mobilePreviewColumns = [0, 1].map((column) =>
    previewIndices
      .filter((photoIndex) => photoIndex !== 14)
      .filter((_, index) => index % 2 === column),
  );

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex((index) => index === null ? null : (index - 1 + photos.length) % photos.length);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex((index) => index === null ? null : (index + 1) % photos.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, photos.length]);

  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => index === null ? null : (index + direction + photos.length) % photos.length);
  };

  return (
    <>
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="hidden grid-cols-3 items-start gap-4 min-[701px]:grid">
          {desktopPreviewColumns.map((column, columnIndex) => (
            <div className="flex min-w-0 flex-col gap-4 max-[480px]:gap-3" key={columnIndex}>
              {column.map((photoIndex) => {
                const photo = photos[photoIndex];
                return (
                  <figure className={`group relative m-0 w-full overflow-hidden rounded-[14px] ${photo.ratio}`} key={photo.src}>
                    <button
                      type="button"
                      aria-label={photo.label}
                      aria-haspopup="dialog"
                      onClick={() => setActiveIndex(photoIndex)}
                      className="absolute inset-0 z-10 block h-full w-full cursor-pointer focus-visible:outline-4 focus-visible:outline-yellow"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.label}
                        fill
                        sizes="(max-width: 700px) 50vw, 33vw"
                        unoptimized
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 items-start gap-3 min-[701px]:hidden">
          {mobilePreviewColumns.map((column, columnIndex) => (
            <div className="flex min-w-0 flex-col gap-3" key={columnIndex}>
              {column.map((photoIndex) => {
                const photo = photos[photoIndex];
                return (
                  <figure className={`group relative m-0 w-full overflow-hidden rounded-[14px] ${photo.ratio}`} key={photo.src}>
                    <button
                      type="button"
                      aria-label={photo.label}
                      aria-haspopup="dialog"
                      onClick={() => setActiveIndex(photoIndex)}
                      className="absolute inset-0 z-10 block h-full w-full cursor-pointer focus-visible:outline-4 focus-visible:outline-yellow"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.label}
                        fill
                        sizes="50vw"
                        unoptimized
                        className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      />
                    </button>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setActiveIndex(0)}
            className="rounded-full bg-white/10 px-6 py-3 text-center font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline-4 focus-visible:outline-yellow"
          >
            {morePhotosLabel}
          </button>
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-5 backdrop-blur-sm max-[480px]:p-3"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            type="button"
            autoFocus
            aria-label={closeLabel}
            onClick={() => setActiveIndex(null)}
            className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-3xl leading-none text-white transition-colors hover:bg-white/20 focus-visible:outline-4 focus-visible:outline-yellow max-[480px]:right-3 max-[480px]:top-3"
          >
            <span aria-hidden="true">×</span>
          </button>
          <div
            className="relative h-[min(88vh,1000px)] w-[min(92vw,1400px)] touch-pan-y"
            onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return;
              const endX = event.changedTouches[0]?.clientX;
              if (endX === undefined) return;
              const distance = endX - touchStartX.current;
              if (Math.abs(distance) > 40) move(distance > 0 ? -1 : 1);
              touchStartX.current = null;
            }}
          >
            <Image src={activePhoto.src} alt={activePhoto.label} fill unoptimized sizes="92vw" className="object-contain" priority />
          </div>
          <button type="button" aria-label={previousLabel} onClick={() => move(-1)} className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-3xl text-white transition-colors hover:bg-white/20 focus-visible:outline-4 focus-visible:outline-yellow max-[480px]:left-2">‹</button>
          <button type="button" aria-label={nextLabel} onClick={() => move(1)} className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-3xl text-white transition-colors hover:bg-white/20 focus-visible:outline-4 focus-visible:outline-yellow max-[480px]:right-2">›</button>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white" aria-live="polite">{activeIndex + 1} / {photos.length}</span>
        </div>
      )}
    </>
  );
}
