import { Section } from '@/components/ui/Section';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CONTACT, PHONE_PLACEHOLDER } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

function PhoneIcon() {
  const paths = {
    phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-3-6Z" />,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block h-5 w-5 shrink-0 text-yellow">{paths.phone}</svg>;
}

function AddressIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-5 w-5 shrink-0 text-yellow">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default async function Contact() {
  const t = await getTranslations('Contact');
  return (
    <>
      <Section className="border-t border-line bg-graphite px-(--page-padding) text-white" id="contacts">
        <div className="wrap mx-auto">
          <Card tone="graphite" className="flex flex-col overflow-hidden md:flex-row">
            <form className="lead-form min-w-0 flex-1 p-6 md:p-10" id="apply" noValidate>
              <div className="form-body">
                <SectionEyebrow className="text-yellow">{t('eyebrow')}</SectionEyebrow>
                <h2>{t('title')}</h2>
                <p className="mb-5 flex items-center gap-2"><PhoneIcon /><a href={CONTACT.phoneHref} data-track="click_phone" className="font-extrabold  no-underline hover:underline">{CONTACT.phoneLabel}</a><span className="sr-only">{t('phone')}</span></p>
                <p className="mb-5 flex items-start gap-2 text-sm text-white/80"><AddressIcon /><span><span className="font-bold text-white">{t('address')}</span> {t('addressValue')}</span></p>
                <p className="mb-4.5 ">{t('formIntro')}</p>
                <div className="field mb-3">
                  <label className="l mb-1.5 block text-sm font-bold" htmlFor="p2">
                    {t('phoneLabel')}
                  </label>
                  <input id="p2" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={PHONE_PLACEHOLDER} className="text-graphite min-h-12.5 w-full rounded-[10px] border-[1.5px] border-line bg-white   px-3.5 text-base font-semibold  focus:border-graphite focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]" />
                </div>
                <Button type="submit" size="large" className="w-full">{t('submit')}</Button>
              </div>
            </form>
              <iframe
                className="min-h-80 w-full flex-1 border-0 md:min-h-130"
                src="https://www.google.com/maps?q=%D0%90%D0%B2%D1%82%D0%BE%D1%80%D1%81%D1%8C%D0%BA%D0%B0%20%D1%88%D0%BA%D0%BE%D0%BB%D0%B0%20%D0%91%D0%BE%D0%B9%D0%BA%D0%B0%2C%20%D0%B2%D1%83%D0%BB.%20%D0%9E%D1%81%D0%B2%D1%96%D1%82%D1%8F%D0%BD%D1%81%D1%8C%D0%BA%D0%B0%2C%207%2C%20%D0%A5%D0%B0%D1%80%D0%BA%D1%96%D0%B2&output=embed"
                title="Авторська школа Бойка на мапі"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
          </Card>
        </div>
      </Section>
    </>
  );
}
