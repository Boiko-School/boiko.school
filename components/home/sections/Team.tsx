import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

function TeamIcon({ index }: { index: number }) {
  const icons = [
    <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M9 7h6m-6 4h7"/></>,
    <><path d="m12 3 2.1 4.3 4.8.7-3.5 3.4.8 4.8-4.2-2.3-4.2 2.3.8-4.8L5.1 8l4.8-.7L12 3Z"/><path d="M8 21h8"/></>,
    <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  ];
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">{icons[index]}</svg>;
}

export default async function Team() {
  const t = await getTranslations('Team');
  const stats = t.raw('stats') as string[];
  return (
    <Section className="team-section border-y border-graphite/10 bg-yellow text-graphite" id="team">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="mb-9 max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-graphite before:h-0.5 before:w-[34px] before:bg-graphite before:content-['']">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="m-0 text-[18px] font-semibold text-graphite/85">{t('role')}</p>
        </div>

        <div className="grid items-stretch gap-8 md:grid-cols-[minmax(280px,0.85fr)_1.15fr] md:gap-12">
          <figure className="relative m-0 min-h-[340px] overflow-hidden rounded-card bg-graphite/10 max-md:aspect-[4/3] max-md:min-h-0">
            <img src="/img/head-of-school.jpg" alt={t('imageAlt')} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
          </figure>
          <div className="flex flex-col justify-center">
            <p className="m-0 max-w-[66ch] text-[16px] leading-[1.75] text-graphite/80">{t('bio')}</p>
            <div className="mt-8 grid gap-4 border-t border-graphite/20 pt-6 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <div className="flex items-start gap-3" key={stat}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-graphite/10 text-graphite"><TeamIcon index={index} /></span>
                  <p className="m-0 pt-1 text-[14px] font-semibold leading-snug text-graphite">{stat}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </Section>
  );
}
