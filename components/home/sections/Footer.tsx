import { CONTACT } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

export default async function Footer() {
  const t = await getTranslations('Footer');
  return (
    <>
      <footer id="privacy" className="block border-t border-white/10 bg-graphite-dark px-(--page-padding) py-8 text-sm text-white/65 max-[760px]:pb-[calc(7rem+env(safe-area-inset-bottom))]">
        <div className="wrap foot flex flex-col items-start justify-between gap-3 min-[761px]:flex-row min-[761px]:items-center min-[761px]:gap-4">
          <div>© {new Date().getFullYear()} {t('name')}</div>
          <a className="font-semibold text-white no-underline transition-colors hover:text-yellow" href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a>
        </div>
      </footer>
    </>
  );
}
