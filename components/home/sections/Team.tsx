import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Team() {
  const t = await getTranslations('Team');
  return (
    <Section className="team-section" id="team">
      <div className="wrap team-grid grid grid-cols-2 items-center gap-10 max-[800px]:grid-cols-1 mx-auto w-[min(1140px,calc(100%-32px))]">
        <div>
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">{t('intro')}</p>
        </div>
        <div className="founder-note rounded-card border border-line bg-paper p-7">
          <span className="founder-label mb-3 block text-xs font-bold uppercase tracking-[.14em] text-burgundy">{t('founderLabel')}</span>
          <h3 className="mb-2 text-xl">{t('founderTitle')}</h3>
          <p className="m-0 text-muted">{t('founderText')}</p>
        </div>
      </div>
    </Section>
  );
}
