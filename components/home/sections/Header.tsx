import PrimaryNavigation from '@/components/home/sections/PrimaryNavigation';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/Button';
import { CONTACT } from '@/components/home/site-data';
import MobileMenu from '@/components/home/sections/MobileMenu';

export default async function Header() {
  const t = await getTranslations('Header');
  const labels = t.raw('links') as string[];
  const links = ['#advantages', '#english', '#day', '#safety', '#apply'];
  return (
    <>
      <header className="top fixed inset-x-0 top-0 z-50 h-(--site-header-height) text-white bg-graphite backdrop-blur-sm">
        <div className="top-in mx-auto flex h-full w-full items-center gap-5 px-(--page-padding)">
          <a className="logo mr-auto flex items-center gap-2.5 font-serif text-xl font-semibold no-underline" href="#top" aria-label={t('school')}>
            <span className="relative h-13.5 w-11.5 shrink-0">
              <img className="logo-image h-full w-full object-contain" src="/img/logo.webp" alt="" width="46" height="54" />
              <span className="logo-crown-yellow absolute inset-0" aria-hidden="true" />
            </span>
            <span>{t('school')}<small className="mt-0.75 block text-[11px] font-semibold uppercase tracking-[.14em] opacity-75 leading-none font-sans">{t('city')}</small></span>
          </a>
            <nav aria-label={t('navLabel')} className="flex max-[1020px]:hidden">
              <PrimaryNavigation />
            </nav>
          <Button href="#apply" className="max-[1020px]:hidden">{t('interview')}</Button>
          <a
            href={CONTACT.phoneHref}
            data-track="click_phone"
            className="hidden min-h-10 items-center rounded-full text-[16px] font-semibold text-yellow no-underline transition-colors hover:text-[color-mix(in_srgb,var(--yellow)_70%,var(--graphite))] min-[1021px]:inline-flex"
            aria-label={`Зателефонувати: ${CONTACT.phoneLabel}`}
          >
            {CONTACT.phoneLabel}
          </a>
          <MobileMenu links={links} labels={labels} menuLabel={t('navLabel')} actionLabel={t('interview')} />
        </div>
      </header>
    </>
  );
}
