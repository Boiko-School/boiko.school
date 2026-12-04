import { Section } from '@/components/ui/Section';
import { getTranslations } from 'next-intl/server';

export default async function Reviews() {
  const t = await getTranslations('Reviews');
  const items = t.raw('items') as [string, string, string][];
  return (
    <>
<Section className="rev border-y border-line bg-paper" id="reviews">
  <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
    <div className="sec-head mb-[34px] max-w-[760px]">
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
      <h2>{t('title')}</h2>
      <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">{t('intro')}</p>
    </div>
    <div className="rgrid grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-1">
      {/*  TODO: підставити реальні відгуки з письмового дозволу авторів; не копіювати з чужих сайтів без згоди  */}
      {items.map(([review, author, program], index) => <article className="rc relative flex flex-col rounded-card border border-line border-t-[5px] bg-cream px-6 py-[26px] before:content-['“'] before:mb-1.5 before:font-serif before:text-[64px] before:font-medium before:leading-[.7] before:text-[var(--c)] [border-top-color:var(--c)]" style={{'--c': ['var(--sky)', 'var(--gold)', 'var(--coral)'][index]}} key={review}><p className="ph-txt rounded-lg border border-dashed border-burgundy/40 bg-burgundy/5 px-2.5 py-2 text-sm font-bold text-burgundy">{review}</p><div className="by text-sm font-bold text-graphite">{author}<small className="mt-0.5 block font-semibold text-muted">{program}</small></div></article>)}
    </div>
    <div className="rgrid grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-1" style={{'marginTop': '18px'}}>
      <div className="vid flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-card bg-graphite p-[26px] text-center text-white" style={{'gridColumn': 'span 1'}}>
        <div className="play grid h-[60px] w-[60px] place-items-center rounded-full bg-primary text-graphite"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></div>
        <b className="text-center">{t('video')}</b><span style={{'opacity': '.8', 'fontSize': '14px'}} className="text-center">{t('seconds')}</span>
      </div>
      <div className="vid flex min-h-[220px] flex-col items-center justify-center gap-3 rounded-card bg-graphite p-[26px] text-center text-white" style={{'gridColumn': 'span 1', 'background': 'var(--burg)'}}>
        <div className="play grid h-[60px] w-[60px] place-items-center rounded-full bg-primary text-graphite"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></div>
        <b className="text-center">{t('graduateVideo')}</b><span style={{'opacity': '.8', 'fontSize': '14px'}} className="text-center">{t('graduateCaption')}</span>
      </div>
      <div className="card flex flex-col justify-center gap-2.5 rounded-[18px] border border-line bg-paper p-[26px] text-ink shadow-card" style={{'display': 'flex', 'flexDirection': 'column', 'justifyContent': 'center', 'gap': '10px'}}>
        <h3 style={{'margin': '0'}} className="m-0 text-[21px]">{t('all')}</h3>
        <p style={{'margin': '0', 'color': 'var(--muted)', 'fontSize': '15px'}} className="flex-1 text-base">{t('rating')}</p>
        <a className="font-extrabold text-burgundy" href="https://maps.google.com/" target="_blank" rel="noopener" style={{'fontWeight': '800', 'color': 'var(--burg)'}}>{t('read')}</a>
      </div>
    </div>
  </div>
</Section>


    </>
  );
}
