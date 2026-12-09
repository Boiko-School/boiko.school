import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';
import { ReviewCarousel } from './ReviewCarousel';

const reviewCount = 16;

export default async function Reviews() {
  const t = await getTranslations('Reviews');
  const reviews = Array.from({ length: reviewCount }, (_, index) => ({
    src: `/img/reviews/review-${String(index + 1).padStart(2, '0')}.jpg`,
    alt: t('slideLabel', { index: index + 1, total: reviewCount }),
  }));

  return (
    <Section className="rev border-y border-white/10 bg-graphite text-white" id="reviews">
      <div className="mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="mb-[34px] max-w-[760px]">
          <span className="mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-yellow before:h-0.5 before:w-[34px] before:bg-yellow before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-white/70">{t('intro')}</p>
        </div>
        <ReviewCarousel
          reviews={reviews}
          previousLabel={t('previous')}
          nextLabel={t('next')}
          closeLabel={t('close')}
          dialogLabel={t('dialogLabel')}
          counterLabel={t('slideLabel', { index: '{index}', total: reviewCount })}
        />
      </div>
    </Section>
  );
}
