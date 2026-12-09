import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function FormatDay() {
  const t = await getTranslations('FormatDay');
  const moments = t.raw('items') as [string, string][];
  return (
    <Section id="day" className="border-y border-white/10 bg-graphite text-white">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-yellow before:bg-yellow before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">{t('intro')}</p>
        </div>
        <div className="day-grid grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {moments.map(([title, text], index) => (
            <article className="sf rounded-card border border-white/10 bg-white/[0.035] p-[22px]" key={title}>
              <span className="day-number mb-3.5 block font-serif text-[34px] font-semibold leading-none text-yellow">0{index + 1}</span>
              <h3 className="mb-2 text-[19px] text-white">{title}</h3>
              <p className="m-0 text-[15px] text-white/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
