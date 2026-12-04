import PrimaryNavigation from './PrimaryNavigation';
import { getTranslations } from 'next-intl/server';

export default async function Header() {
  const t = await getTranslations('Header');
  return (
    <>
      <header className="top sticky top-0 z-50 text-white bg-navy backdrop-blur-sm">
        <div className="wrap top-in flex min-h-17 items-center gap-5 mx-auto w-[min(1140px,calc(100%-32px))]">
          <a className="logo mr-auto flex items-center gap-2.5 font-serif text-xl font-semibold no-underline" href="#top" aria-label={t('school')}>
            <img className="logo-image h-13.5 w-11.5 shrink-0 object-contain" src="/img/logo.webp" alt="" width="46" height="54" />
            <span>{t('school')}<small className="mt-0.75 block text-[11px] font-semibold uppercase tracking-[.14em] opacity-75 leading-none font-sans">{t('city')}</small></span>
          </a>
            <nav aria-label={t('navLabel')} className="flex gap-1 text-[15px] max-[1020px]:hidden">
              <PrimaryNavigation />
            </nav>
          <a className="btn btn-primary min-h-11 px-5 text-[15px] shadow-none inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 text-base font-extrabold leading-none no-underline transition-[transform,box-shadow,background] bg-yellow text-navy hover:bg-[#ffcf3a]" href="#apply">{t('interview')}</a>
        </div>
      </header>
    </>
  );
}
