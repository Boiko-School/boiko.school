import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Safety() {
  const t = await getTranslations('Safety');
  const safeguards = t.raw('items') as [string, string][];
  return (
    <Section id="safety" className="safety-section">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
        </div>
        <div className="sgrid safety-grid grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {safeguards.map(([title, text], index) => (
            <article className="sf rounded-card border border-line bg-paper p-[22px]" key={title}>
              <span className="safety-number mb-3.5 grid h-11 w-11 place-items-center rounded-card bg-graphite text-sm font-bold text-white">0{index + 1}</span>
              <h3 className="mb-2 text-[19px]">{title}</h3>
              <p className="m-0 text-[15px] text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
