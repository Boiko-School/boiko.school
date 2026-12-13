import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

function SafetyIcon({ index }: { index: number }) {
  const icons = [
    <><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></>,
    <><path d="M12 3 5 6v5c0 4.5 3 8 7 10V3Z"/><path d="m12 3 7 3v5c0 3-1.5 5.5-4 7"/></>,
    <><rect x="3" y="7" width="13" height="10" rx="2"/><path d="m16 10 5-3v10l-5-3"/></>,
  ];
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">{icons[index]}</svg>;
}

export default async function Safety() {
  const t = await getTranslations('Safety');
  const safeguards = t.raw('items') as [string, string][];
  return (
    <Section id="safety" className="safety-section bg-yellow text-graphite">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-graphite before:bg-graphite before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
          <h2 className="text-graphite">{t('title')}</h2>
          <p className="m-0 max-w-[62ch] text-[15px] leading-relaxed text-graphite/80">{t('intro')}</p>
        </div>
        <div className="sgrid safety-grid grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {safeguards.map(([title, text], index) => (
            <article className="sf min-w-0 p-0" key={title}>
              <span className="mb-3.5 grid h-11 w-11 place-items-center rounded-xl bg-graphite/10 text-graphite"><SafetyIcon index={index} /></span>
              <h3 className="mb-2 text-[19px] text-graphite">{title}</h3>
              <p className="m-0 text-[15px] text-graphite/80">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
