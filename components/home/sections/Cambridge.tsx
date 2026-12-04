import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { getTranslations } from 'next-intl/server';

export default async function Cambridge() {
  const t = await getTranslations('Cambridge');
  const items = t.raw('items') as [string, string][];
  return (
    <>
<Section className="cam relative overflow-hidden bg-burgundy text-white before:content-[''] before:pointer-events-none before:absolute before:inset-0 before:bg-[repeating-linear-gradient(135deg,rgba(255,255,255,.03)_0_2px,transparent_2px_22px)]" id="english">
  <div className="wrap cam-grid relative grid items-center gap-[52px] [grid-template-columns:1.05fr_.95fr] max-[860px]:grid-cols-1 max-[860px]:gap-8 mx-auto w-[min(1140px,calc(100%-32px))]">
    <div>
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-[#f3d58a] before:bg-[#f3d58a] before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
      <h2 className="text-white">{t('title')}</h2>
      <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted text-white/90">{t('intro')}</p>
      <p className="my-[18px] mb-6 text-white/90">{t('detail')}</p>
      <Button href="#apply" size="large">{t('apply')}</Button>
    </div>
    <div className="prog-card rounded-card bg-cream px-[26px] py-2 text-ink shadow-[0_14px_34px_rgba(0,0,0,.22)]">
      {items.map(([title, text], index) => <div className="prog-row flex items-start gap-4 border-b border-line py-5 last:border-b-0" key={title}><b className="min-w-[46px] font-serif text-[28px] font-medium leading-none text-burgundy">{['EN', 'M', 'Sc'][index]}</b><div><h3 className="mb-1 text-[19px]">{title}</h3><p className="m-0 text-[15px] text-muted">{text}</p></div></div>)}
    </div>
  </div>
</Section>


    </>
  );
}
