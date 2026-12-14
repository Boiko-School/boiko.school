import { Section } from '@/components/ui/Section';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { getTranslations } from 'next-intl/server';

export default async function Faq() {
  const t = await getTranslations('Faq');
  const questions = t.raw('items') as [string, string][];
  return (
    <Section id="faq" className="bg-yellow text-graphite">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <SectionEyebrow className="text-graphite/75">{t('eyebrow')}</SectionEyebrow>
          <h2>{t('title')}</h2>
        </div>
        <div className="faq max-w-[820px]">
          {questions.map(([question, answer]) => (
            <details className="border-b border-graphite/20 px-1" key={question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] font-extrabold text-graphite after:content-['+'] after:font-serif after:text-[26px] after:font-medium after:leading-none after:text-graphite after:transition-transform open:after:rotate-45">{question}</summary>
              <p className="m-0 pb-4 text-base text-graphite/75">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
