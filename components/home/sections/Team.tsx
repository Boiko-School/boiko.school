import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Team() {
  const t = await getTranslations('Team');
  return (
    <Section className="team-section border-y border-white/10 bg-graphite text-white" id="team">
      <div className="wrap team-grid grid grid-cols-2 items-center gap-10 max-[800px]:grid-cols-1 mx-auto w-[min(1140px,calc(100%-32px))]">
        <div>
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-yellow before:bg-yellow before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-white/70">{t('intro')}</p>
        </div>
        <div className="founder-note rounded-card border border-white/10 bg-white/[0.035] p-7">
          <span className="founder-label mb-3 block text-xs font-bold uppercase tracking-[.14em] text-yellow">{t('founderLabel')}</span>
          <h3 className="mb-2 text-xl text-white">{t('founderTitle')}</h3>
          <p className="m-0 text-white/70">{t('founderText')}</p>
        </div>
      </div>
    </Section>
  );
}
