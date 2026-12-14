import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { HERO_BACKGROUND_IMAGE } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

export default async function Hero() {
  const t = await getTranslations('Hero');
  return (
    <Section spacing="custom" className="relative isolate flex min-h-[min(760px,calc(100svh-var(--site-header-height)))] items-center px-(--page-padding) py-20 text-white max-[700px]:items-stretch max-[700px]:py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={HERO_BACKGROUND_IMAGE}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(37,38,41,.65)_0%,rgba(37,38,41,.54)_48%,rgba(37,38,41,.31)_100%)]" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-295 max-[700px]:flex max-[700px]:flex-col">
        <div className="max-w-155 max-[700px]:flex max-[700px]:flex-1 max-[700px]:flex-col">
          <SectionEyebrow className="text-yellow">{t('eyebrow')}</SectionEyebrow>
          <h1>{t('title')}</h1>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] ">
            {t('intro')}
          </p>
          <div className="my-7 flex flex-wrap gap-3.5 max-[700px]:mt-auto max-[700px]:mb-0">
            <Button href="#apply" size="large">{t('apply')}</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
