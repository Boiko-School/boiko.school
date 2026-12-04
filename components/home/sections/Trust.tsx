import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Trust() {
  const t = await getTranslations('Trust');
  const labels = t.raw('items') as string[];
  return (
    <>
<Section id="trust">
  <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
    <div className="sec-head mb-[34px] max-w-[760px]">
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
      <h2>{t('title')}</h2>
    </div>
    <div className="nums grid grid-cols-5 gap-4 max-[1000px]:grid-cols-3 max-[650px]:grid-cols-2">
      {['31', '1 679', '99,8%', '187'].map((value, index) => <div className="num rounded-card border border-line border-b-4 border-b-gold bg-paper px-[22px] py-[26px]" key={value}><b className="mb-2 block font-serif font-medium leading-none text-graphite text-[clamp(38px,4.4vw,52px)]">{value}</b><span className="text-[15px] text-muted">{labels[index]}</span></div>)}
    </div>
  </div>
</Section>


    </>
  );
}
