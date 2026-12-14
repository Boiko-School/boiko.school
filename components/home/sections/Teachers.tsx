import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Teachers() {
  const t = await getTranslations('Team');

  return (
    <Section className="border-y border-graphite/10 bg-yellow text-graphite" id="teachers">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="mb-8 max-w-[760px]">
          <h2 className="mb-3 text-graphite">{t('teachersTitle')}</h2>
          <p className="m-0 text-[16px] leading-relaxed text-graphite/80">{t('teachersIntro')}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {(['classroom', 'workshop', 'robotics', 'sports', 'library', 'courtyard'] as const).map((photo, index) => (
            <figure className="relative m-0 aspect-[4/5] overflow-hidden rounded-card bg-graphite/10" key={photo}>
              <img src={`/img/gallery/${photo}.png`} alt={t(`teacherPhotoAlts.${index}`)} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
