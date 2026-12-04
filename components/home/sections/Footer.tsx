import { CONTACT } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

export default async function Footer() {
  const t = await getTranslations('Footer');
  return (
    <>
      <footer id="privacy" className="bg-graphite-dark pb-27.5 pt-9 text-sm text-white/80 px-(--page-padding)">
        <div className="wrap foot flex flex-wrap justify-between gap-4.5 w-full">
          <div>© <span id="yr"></span> {t('name')}<br />{t('placeholder')}</div>
          <div><a href={CONTACT.instagramUrl} target="_blank" rel="noopener">Instagram</a> · <a href={CONTACT.facebookUrl} target="_blank" rel="noopener">Facebook</a></div>
        </div>
      </footer>
    </>
  );
}
