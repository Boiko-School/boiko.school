import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { getTranslations } from 'next-intl/server';

const graduatesPhoto = '/img/cambridge-graduates-group.jpg';

export default async function Cambridge() {
  const t = await getTranslations('Cambridge');
  const items = t.raw('items') as [string, string][];

  return (
    <Section className="relative overflow-hidden bg-graphite text-white before:pointer-events-none before:absolute before:inset-0 before:bg-[repeating-linear-gradient(135deg,rgba(255,255,255,.025)_0_2px,transparent_2px_22px)] before:content-['']" id="english">
      <div className="relative mx-auto grid w-[min(1240px,calc(100%-32px))] items-center gap-10 [grid-template-columns:1fr_1fr] max-[860px]:grid-cols-1 max-[860px]:gap-8">
        <div>
          <span className="mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-[#f3d58a] before:h-0.5 before:w-[34px] before:bg-[#f3d58a] before:content-['']">{t('eyebrow')}</span>
          <h2 className="mb-4 max-w-[600px] text-white">{t('title')}</h2>
          <p className="mb-6 max-w-[62ch] text-[clamp(17px,1.8vw,20px)] leading-relaxed text-white/90">{t('intro')}</p>

          <div className="divide-y divide-white/15">
            {items.map(([title, text], index) => (
              <div className="flex items-start gap-4 py-5 first:pt-0" key={title}>
                <b className="min-w-[46px] font-serif text-[24px] font-semibold leading-none text-yellow">{['EN', 'M', 'Sc'][index]}</b>
                <div>
                  <h3 className="mb-1 text-[19px] text-white">{title}</h3>
                  <p className="m-0 text-[15px] text-white/70">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="my-5 max-w-[62ch] text-[15px] leading-relaxed text-white/85">{t('detail')}</p>
          <Button href="#apply" size="large">{t('apply')}</Button>
        </div>

        <figure className="relative m-0 min-h-[520px] overflow-hidden rounded-card bg-graphite/30 max-[860px]:min-h-0 max-[860px]:aspect-[4/3]">
          <img
            src={graduatesPhoto}
            alt={t('imageAlt')}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <figcaption className="absolute bottom-3 right-3 rounded bg-black/55 px-2.5 py-1 text-[11px] text-white/90">
            <a href="https://unsplash.com/photos/students-in-graduation-caps-and-gowns-STw47GkJivE" target="_blank" rel="noreferrer" className="underline decoration-white/50 underline-offset-2">Photo: Olek Buzunov / Unsplash</a>
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
