import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Interview() {
  const t = await getTranslations('Interview');
  const steps = t.raw('items') as [string, string][];
  return (
    <Section className="interview-section border-y border-white/10 bg-graphite text-white" id="interview">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-yellow before:bg-yellow before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">{t('intro')}</p>
        </div>
        <div className="steps grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {steps.map(([title, text], index) => (
            <article className="stp rounded-card border border-white/10 bg-white/[0.035] px-6 py-[26px]" key={title}>
              <span className="interview-number mb-3 block font-serif text-[40px] font-semibold leading-none text-yellow">0{index + 1}</span>
              <h3 className="mb-2 text-xl text-white">{title}</h3>
              <p className="m-0 text-[15px] text-white/70">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
