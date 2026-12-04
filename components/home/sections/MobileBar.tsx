import { CONTACT } from '../site-data';
import { getTranslations } from 'next-intl/server';

export default async function MobileBar() {
  const t = await getTranslations('MobileBar');
  return (
    <>
<div className="mbar fixed bottom-0 left-0 right-0 z-[60] hidden gap-2.5 bg-navy-dark px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] max-[760px]:flex">
  <a className="btn btn-primary min-h-12 flex-1 px-2.5 text-[15px] shadow-none inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 font-extrabold leading-none no-underline transition-[transform,box-shadow,background] bg-yellow text-navy hover:bg-[#ffcf3a]" href={CONTACT.phoneHref} data-track="click_phone">{t('call')}</a>
  <a className="btn btn-navy min-h-12 flex-1 px-2.5 text-[15px] shadow-none inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 font-extrabold leading-none no-underline transition-[transform,box-shadow,background] bg-navy text-white hover:bg-navy-dark" href={CONTACT.telegramUrl} target="_blank" rel="noopener" data-track="click_telegram" style={{ boxShadow: 'inset 0 0 0 2px rgba(255,255,255,.35)' }}>{t('telegram')}</a>
</div>

    </>
  );
}
