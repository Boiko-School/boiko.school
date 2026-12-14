'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const stories = [
  { photo: '/img/gallery/gal_16.webp', icon: 'cap' },
  { photo: '/img/gallery/gal_8.webp', icon: 'math' },
  { photo: '/img/gallery/gal_13.webp', icon: 'leaf' },
  { photo: '/img/gallery/gal_10.webp', icon: 'bell' },
  { photo: '/img/gallery/gal_1.webp', icon: 'book' },
  { photo: '/img/gallery/gal_2.webp', icon: 'ball' },
  { photo: '/img/gallery/gal_3.webp', icon: 'art' },
  { photo: '/img/gallery/gal_4.webp', icon: 'school' },
];

function StoryIcon({ type }: { type: string }) {
  if (type === 'cap') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12">
        <path d="m4 17 20-10 20 10-20 10L4 17Z" />
        <path d="M12 22v10c7 6 17 6 24 0V22M44 17v13" />
        <path d="M44 30v5" className="text-yellow" />
      </svg>
    );
  }
  if (type === 'math') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12">
        <path d="M13 8v16m-8-8h16" className="text-yellow" />
        <path d="m29 9 12 12m0-12L29 21M7 34h15m10 0h10m-10 7h10" />
      </svg>
    );
  }
  if (type === 'leaf') {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-12 w-12 text-yellow" fill="currentColor">
        <path d="M41.5 5.5C29 5.8 17.6 8.3 12 15.1c-4.7 5.7-3.8 13.5 1.7 16.2 5.4 2.7 12.1-.1 15.8-6.7 2.8-5 4.1-11.1 12-19.1ZM8 42l14-17" />
      </svg>
    );
  }
  if (type === 'bell') return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12">
      <path d="M10 34h28l-4-5V19a10 10 0 0 0-20 0v10l-4 5Z" />
      <path d="M20 40h8" />
      <circle cx="24" cy="8" r="2" className="fill-yellow stroke-yellow" />
      <circle cx="24" cy="39" r="2" className="fill-yellow stroke-yellow" />
    </svg>
  );
  if (type === 'book') return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12">
      <path d="M24 14c-6-5-13-5-19-3v27c6-2 13-2 19 3m0-27c6-5 13-5 19-3v27c-6-2-13-2-19 3V14Z" />
      <path d="M6 18c5-1 10 0 14 2m22-2c-5-1-10 0-14 2" />
    </svg>
  );
  if (type === 'ball') return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12">
      <circle cx="24" cy="24" r="18" />
      <path d="m24 15 8 6-3 9h-10l-3-9 8-6Zm0 0V6m8 15 10-3m-13 12 4 11m-14-11-5 10m2-19L7 18" />
    </svg>
  );
  if (type === 'art') return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12">
      <path d="M24 5C13 5 5 13 5 23s8 18 19 18h3a5 5 0 0 0 3-9 3 3 0 0 1 2-5h2c6 0 9-4 9-9C43 11 34 5 24 5Z" />
      <circle cx="15" cy="19" r="2" className="fill-yellow stroke-yellow" />
      <circle cx="22" cy="13" r="2" className="fill-yellow stroke-yellow" />
      <circle cx="31" cy="15" r="2" className="fill-yellow stroke-yellow" />
    </svg>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12">
      <path d="M6 42V13l18-8 18 8v29M17 42V27h14v15M11 18h5m8-8v5m8 3h5" />
    </svg>
  );
}

export default function StoriesClient({ labels, ariaLabel, closeLabel, previousLabel, nextLabel }: {
  labels: string[];
  ariaLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const activeStory = activeIndex === null ? null : stories[activeIndex];

  const advance = (direction: -1 | 1) => {
    setActiveIndex((index) => {
      if (index === null) return null;
      const next = index + direction;
      return next < 0 ? 0 : next >= stories.length ? null : next;
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;

    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => index === null || index + 1 >= stories.length ? null : index + 1);
    }, 5000);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowLeft') advance(-1);
      if (event.key === 'ArrowRight') advance(1);
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  return (
    <>
      <nav aria-label={ariaLabel} className="mx-auto flex w-full max-w-310 snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-2 md:justify-around md:gap-4 md:overflow-visible">
        {stories.map((story, index) => (
          <button type="button" onClick={() => setActiveIndex(index)} className="group flex w-[clamp(68px,calc(28.57vw_-_23px),92px)] shrink-0 snap-center flex-col items-center border-0 bg-transparent p-0" key={story.icon}>
            <span className="relative grid aspect-square w-full place-items-center rounded-full border-[3px] border-[#222a34] before:absolute before:inset-[6px] before:rounded-full before:border-[3px] before:border-[#303742] before:content-[''] transition-transform group-hover:scale-105">
              <span className="grid h-[78%] w-[78%] place-items-center rounded-full border-2 border-yellow bg-[#171a1f] text-white">
                <StoryIcon type={story.icon} />
              </span>
            </span>
            <span className="mt-2 min-h-8 w-full whitespace-normal text-center text-[10px] font-medium leading-tight text-white">{labels[index]}</span>
          </button>
        ))}
      </nav>

      {activeStory && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={labels[activeIndex]}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
          onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const endX = event.changedTouches[0]?.clientX;
            if (endX === undefined) return;
            const distance = endX - touchStartX.current;
            if (Math.abs(distance) > 40) advance(distance > 0 ? -1 : 1);
            touchStartX.current = null;
          }}
        >
          <div className="absolute inset-x-4 top-4 z-10 flex gap-1.5">
            {stories.map((story, index) => (
              <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/35" key={story.icon}>
                {index < activeIndex && <span className="block h-full bg-white" />}
                {index === activeIndex && <span key={activeIndex} className="story-progress-fill block h-full bg-white" />}
              </span>
            ))}
          </div>
          <button type="button" aria-label={closeLabel} onClick={() => setActiveIndex(null)} className="absolute right-4 top-9 z-20 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-3xl leading-none text-white focus-visible:outline-4 focus-visible:outline-yellow">×</button>
          <div className="relative h-[min(88vh,900px)] w-[min(92vw,520px)] overflow-hidden rounded-2xl bg-[#111318]">
            <Image src={activeStory.photo} alt={labels[activeIndex]} fill unoptimized sizes="92vw" className="object-contain" priority />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-6 pt-16 text-xl font-semibold text-white">{labels[activeIndex]}</div>
            <button type="button" aria-label={previousLabel} onClick={() => advance(-1)} className="absolute inset-y-12 left-0 w-1/3 cursor-pointer bg-transparent focus-visible:outline-4 focus-visible:outline-yellow" />
            <button type="button" aria-label={nextLabel} onClick={() => advance(1)} className="absolute inset-y-12 right-0 w-2/3 cursor-pointer bg-transparent focus-visible:outline-4 focus-visible:outline-yellow" />
          </div>
        </div>
      )}
    </>
  );
}
