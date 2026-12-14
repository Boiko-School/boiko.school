import { Section } from '@/components/ui/Section';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { getTranslations } from 'next-intl/server';
import { GalleryGrid } from './GalleryGrid';

const photoRatios = [
  'aspect-[4/3]', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-[4/3]',
  'aspect-[4/3]', 'aspect-[3/2]', 'aspect-[3/2]', 'aspect-[3/4]',
  'aspect-square', 'aspect-square', 'aspect-[4/3]', 'aspect-[4/3]',
  'aspect-[4/3]', 'aspect-[4/3]', 'aspect-[3/4]', 'aspect-[4/3]',
];

export default async function Photos() {
  const t = await getTranslations('Photos');
  const photos = photoRatios.map((ratio, index) => ({
    src: `/img/gallery/gal_${index + 1}.webp`,
    ratio,
    label: `${t('photoLabel')} ${index + 1}`,
  }));
  const previewIndices = [15, 7, 12, 9, 13, 14];
  const morePhotosLabel = t('morePhotos', { count: photos.length - previewIndices.length });

  return (
    <Section spacing="custom" id="gallery" aria-label={t('ariaLabel')} className="bg-graphite px-(--page-padding) py-6">
      <div className="mx-auto w-full max-w-310">
        <div className="mb-8 max-w-190 text-white">
          <SectionEyebrow className="text-yellow">{t('eyebrow')}</SectionEyebrow>
          <h2 className="mb-5 font-semibold leading-[1.1] tracking-[-.035em]">{t('title')}</h2>
          <p className="m-0 max-w-162.5 text-[16px] leading-relaxed text-white/90">{t('intro')}</p>
        </div>
        <GalleryGrid
          photos={photos}
          previewIndices={previewIndices}
          morePhotosLabel={morePhotosLabel}
          previousLabel={t('previousPhoto')}
          nextLabel={t('nextPhoto')}
          closeLabel={t('closePhoto')}
        />
      </div>
    </Section>
  );
}
