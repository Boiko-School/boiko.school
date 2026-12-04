import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Photos() {
  const t = await getTranslations('Photos');
  const labels = t.raw('items') as string[];
  return (
    <>
<Section spacing="topless" className="pt-0" id="gallery" aria-label={t('ariaLabel')}>
  <div className="wrap pgrid grid gap-3.5 [grid-template-columns:1.4fr_1fr_1fr] [grid-template-rows:230px_230px] max-[820px]:grid-cols-2 max-[820px]:[grid-template-rows:200px_160px_160px] mx-auto w-[min(1140px,calc(100%-32px))]">
    {/* Replace these labeled frames with approved school photos. */}
    {labels.map((label) => <div className="photo relative flex items-end overflow-hidden rounded-card border-[1.5px] border-dashed p-3.5 [border-color:rgb(37_38_41_/_30%)] [background:linear-gradient(135deg,_rgb(37_38_41_/_7%),_rgb(122_31_43_/_6%)),_var(--color-paper)] first:row-span-2 max-[820px]:first:col-span-full max-[820px]:first:row-auto" key={label}><span className="rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-graphite bg-[rgba(255,253,248,.92)]">{label}</span></div>)}
  </div>
</Section>


    </>
  );
}
