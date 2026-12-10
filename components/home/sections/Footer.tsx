import { CONTACT } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

export default async function Footer() {
  const t = await getTranslations('Footer');
  return (
    <>
      <footer id="privacy" className="border-t border-white/10 bg-graphite-dark px-(--page-padding) py-8 text-sm text-white/65">
        <div className="wrap foot flex flex-wrap items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} {t('name')}</div>
          <a className="font-semibold text-white no-underline transition-colors hover:text-yellow" href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a>
        </div>
      </footer>
    </>
  );
}
