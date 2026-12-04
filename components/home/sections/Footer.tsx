import { CONTACT } from '../site-data';
import { getTranslations } from 'next-intl/server';

export default async function Footer() {
  const t = await getTranslations('Footer');
  return (
    <>
<footer id="privacy" className="bg-navy-dark pb-[110px] pt-9 text-sm text-white/80">
  <div className="wrap foot flex flex-wrap justify-between gap-[18px] mx-auto w-[min(1140px,calc(100%-32px))]">
    <div>© <span id="yr"></span> {t('name')}<br />{t('placeholder')}</div>
    <div><a href={CONTACT.instagramUrl} target="_blank" rel="noopener">Instagram</a> · <a href={CONTACT.facebookUrl} target="_blank" rel="noopener">Facebook</a></div>
  </div>
</footer>


    </>
  );
}
