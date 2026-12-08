'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

type Photo = {
  src: string;
  ratio: string;
  label: string;
};

export function GalleryGrid({ columns }: { columns: Photo[][] }) {
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  useEffect(() => {
    if (!activePhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePhoto(null);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activePhoto]);

  return (
    <>
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-3 items-start gap-4 max-[700px]:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:gap-3">
        {columns.map((column, columnIndex) => (
          <div className="flex min-w-0 flex-col gap-4 max-[480px]:gap-3" key={columnIndex}>
            {column.map((photo) => (
              <figure className={`group relative m-0 w-full overflow-hidden rounded-[14px] ${photo.ratio}`} key={photo.src}>
                <button
                  type="button"
                  aria-label={`Open photo: ${photo.label}`}
                  aria-haspopup="dialog"
                  onClick={() => setActivePhoto(photo)}
                  className="absolute inset-0 z-10 block h-full w-full cursor-pointer focus-visible:outline-4 focus-visible:outline-yellow"
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    sizes="(max-width: 480px) 100vw, (max-width: 700px) 50vw, 33vw"
                    unoptimized
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              </figure>
            ))}
          </div>
        ))}
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-5 backdrop-blur-sm max-[480px]:p-3"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActivePhoto(null);
          }}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close photo"
            onClick={() => setActivePhoto(null)}
            className="absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-3xl leading-none text-white transition-colors hover:bg-white/20 focus-visible:outline-4 focus-visible:outline-yellow max-[480px]:right-3 max-[480px]:top-3"
          >
            <span aria-hidden="true">×</span>
          </button>
          <div className="relative h-[min(88vh,1000px)] w-[min(92vw,1400px)]">
            <Image src={activePhoto.src} alt={activePhoto.label} fill unoptimized sizes="92vw" className="object-contain" priority />
          </div>
        </div>
      )}
    </>
  );
}
