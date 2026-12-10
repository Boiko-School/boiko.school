import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Team() {
  const t = await getTranslations('Team');
  return (
    <Section className="team-section border-y border-white/10 bg-graphite text-white" id="team">
      <div className="wrap team-grid">
        <div>
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-yellow before:bg-yellow before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="lead m-0 max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-white/70">{t('intro')}</p>
        </div>
      </div>
    </Section>
  );
}
