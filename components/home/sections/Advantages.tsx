import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

function AdvantageIcon({ index }: { index: number }) {
  const icons = [
    <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 11h3m2 0h3m-8 4h3m2 0h3m-8 3h3" /></>,
    <><path d="m12 3 2.2 5.2L20 9l-4.3 3.8 1.2 5.8L12 15.7 7.1 18.6l1.2-5.8L4 9l5.8-.8L12 3Z" /><path d="M12 15v6m-3 0h6" /></>,
    <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2" /><path d="M3 20c0-4 2-6 6-6s6 2 6 6m0-4c3-1 6 1 6 4" /></>,
    <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8m-4-3v3m-5-9 3 3 6-6" /></>,
    <><path d="M5 3h14v18l-7-4-7 4V3Z" /><path d="M8 8h8m-8 4h8" /></>,
    <><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" /><path d="M9 12h2l1-2 2 4 1-2h1" /></>,
  ];
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">{icons[index]}</svg>;
}

export default async function Advantages() {
  const t = await getTranslations('Advantages');
  const items = t.raw('items') as [string, string][];

  return (
    <Section className="border-y border-graphite/10 bg-yellow px-(--page-padding) text-graphite" id="advantages">
      <div className="wrap w-full">
        <div className="mb-6">
          <span className="mb-4 block text-[12.5px] font-extrabold uppercase tracking-[.16em] text-graphite/75">{t('eyebrow')}</span>
          <h2 className="mb-3 text-[clamp(40px,4vw,48px)] font-bold leading-tight tracking-[-.03em] text-graphite">{t('title')}</h2>
          <p className="m-0 max-w-[62ch] text-[16px] leading-relaxed text-graphite/75">{t('intro')}</p>
        </div>
        <div className="grid grid-cols-3 gap-x-10 gap-y-8 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-y-6">
          {items.map(([title, text], index) => (
            <article className="grid min-w-0 grid-cols-[48px_minmax(0,1fr)] items-start gap-4" key={title}>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-graphite/10 text-burgundy">
                <AdvantageIcon index={index} />
              </div>
              <div>
                <h3 className="mb-1.5 text-[20px] font-semibold leading-tight tracking-tight text-graphite">{title}</h3>
                <p className="m-0 text-[15px] leading-[1.45] text-graphite/80">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
