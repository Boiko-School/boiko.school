import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';
import { GalleryGrid } from './GalleryGrid';

const columns = [
  [
    { src: '/img/gallery/classroom.png', ratio: 'aspect-[3/4]', label: 0 },
    { src: '/img/gallery/library.png', ratio: 'aspect-square', label: 4 },
  ],
  [
    { src: '/img/gallery/courtyard.png', ratio: 'aspect-[3/2]', label: 1 },
    { src: '/img/gallery/robotics.png', ratio: 'aspect-square', label: 2 },
  ],
  [
    { src: '/img/gallery/workshop.png', ratio: 'aspect-[3/4]', label: 3 },
    { src: '/img/gallery/sports.png', ratio: 'aspect-[3/2]', label: 5 },
  ],
];

export default async function Photos() {
  const t = await getTranslations('Photos');
  const labels = t.raw('items') as string[];
  const photos = columns.map((column) => column.map((photo) => ({ ...photo, label: labels[photo.label] ?? '' })));

  return (
    <Section spacing="custom" id="gallery" aria-label={t('ariaLabel')} className="bg-graphite px-(--page-padding) py-6">
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="mb-8 max-w-[760px] text-white">
          <span className="mb-4 block text-[16px] font-bold uppercase tracking-wide text-yellow">{t('eyebrow')}</span>
          <h2 className="mb-5 text-[clamp(36px,6vw,56px)] font-semibold leading-[1.1] tracking-[-.035em]">{t('title')}</h2>
          <p className="m-0 max-w-[650px] text-[16px] leading-relaxed text-white/90">{t('intro')}</p>
        </div>
        <GalleryGrid columns={photos} />
      </div>
    </Section>
  );
}
