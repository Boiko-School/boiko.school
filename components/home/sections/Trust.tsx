import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

const values = ['31', '1 679', '99,8%', '187'];

export default async function Trust() {
  const t = await getTranslations('Trust');
  const labels = t.raw('items') as string[];
  const descriptions = t.raw('descriptions') as string[];

  return (
    <Section id="trust" className="bg-primary text-graphite">
      <div className="wrap mx-auto w-full ">
        <div className="mb-[clamp(48px,6vw,78px)] max-w-150">
          <span className="mb-4 block text-[12.5px] font-extrabold uppercase tracking-[.16em]">{t('eyebrow')}</span>
          <h2 className="mb-5 max-w-142.5 text-[clamp(38px,5vw,56px)] font-bold leading-[1.08] tracking-[-.035em]">{t('title')}</h2>
          <p className="m-0 max-w-140 text-[17px] leading-relaxed">{t('intro')}</p>
        </div>
        <div className="grid grid-cols-4 max-[850px]:grid-cols-2 max-[520px]:grid-cols-1">
          {values.map((value, index) => (
            <div className="border-l border-graphite/20 px-8 py-1 first:pl-8 max-[520px]:px-5 max-[520px]:py-4" key={value}>
              <b className="mb-3 block text-[clamp(42px,4.2vw,52px)] font-bold leading-none tracking-[-.04em]">{value}</b>
              <h3 className="mb-2 text-[21px] font-bold leading-tight">{labels[index]}</h3>
              <p className="m-0 text-[16px] leading-relaxed">{descriptions[index]}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
