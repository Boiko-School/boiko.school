import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function LanguageSwitcher() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations('Language')]);
  const nextLocale = locale === 'uk' ? 'ru' : locale === 'ru' ? 'en' : 'uk';
  const nextLabel = nextLocale === 'uk' ? t('ukrainian') : nextLocale === 'ru' ? t('russian') : t('english');

  return (
    <Link
      className="rounded-sm px-2 py-1 text-sm font-bold text-white/85 hover:text-white"
      href={`/${nextLocale}/`}
      hrefLang={nextLocale}
      lang={nextLocale}
      aria-label={nextLabel}
    >
      {nextLabel}
    </Link>
  );
}
