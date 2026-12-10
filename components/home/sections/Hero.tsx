import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { HERO_BACKGROUND_IMAGE } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

export default async function Hero() {
  const t = await getTranslations('Hero');
  return (
    <Section spacing="custom" className="relative isolate flex min-h-[min(760px,calc(100svh_-_var(--site-header-height)))] items-center px-(--page-padding) py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-[center_42%]"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(37, 38, 41, .65) 0%, rgba(37, 38, 41, .54) 48%, rgba(37, 38, 41, .31) 100%), url("${HERO_BACKGROUND_IMAGE}")`,
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-[1180px]">
        <div className="max-w-[620px]">
          <span className="eyebrow mb-4 flex items-center gap-3 font-extrabold uppercase tracking-[.16em] text-yellow ">
            {t('eyebrow')}
          </span>
          <h1>{t('title')}</h1>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] ">
            {t('intro')}
          </p>
          <div className="my-7 flex flex-wrap gap-3.5">
            <Button href="#apply" size="large">{t('apply')}</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
