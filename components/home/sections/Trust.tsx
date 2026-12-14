import { Section } from '@/components/ui/Section';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { getTranslations } from 'next-intl/server';

const values = ['31', '1 679', '99,8%', '187', '1 / 16'];

export default async function Trust() {
  const t = await getTranslations('Trust');
  const labels = t.raw('items') as string[];
  const descriptions = t.raw('descriptions') as string[];

  return (
    <Section id="trust" className="bg-primary text-graphite">
      <div className="wrap mx-auto w-full ">
        <div className="mb-8 max-w-150">
          <SectionEyebrow className="text-graphite">{t('eyebrow')}</SectionEyebrow>
          <h2 className="mb-5 font-bold leading-[1.08] tracking-[-.035em]">{t('title')}</h2>
          <p className="m-0 max-w-140 text-[17px] leading-relaxed">{t('intro')}</p>
        </div>
        <div className="grid grid-cols-5 max-[1000px]:grid-cols-3 max-[850px]:grid-cols-2 max-[520px]:grid-cols-1">
          {values.map((value, index) => (
            <div className="border-l border-graphite/20 px-8 py-1 lg:first:pl-8 max-[520px]:px-5 max-[520px]:py-4" key={value}>
              <b className="mb-3 block text-[clamp(42px,4.2vw,52px)] font-bold leading-none tracking-[-.04em]">{value}</b>
              <h3 className="mb-2 text-[21px] font-bold leading-tight">{labels[index]}</h3>
              {descriptions[index] && <p className="m-0 text-[16px] leading-relaxed">{descriptions[index]}</p>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
