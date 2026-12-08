import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CONTACT, PHONE_PLACEHOLDER } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

function ContactIcon({ name }: { name: 'address' | 'hours' | 'phone' | 'messengers' }) {
  const paths = {
    address: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    hours: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-3-6Z" />,
    messengers: <><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 21 11.5Z" /><path d="m8 12 2.5 2 5-5" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block h-5 w-5 shrink-0 text-yellow">{paths[name]}</svg>;
}

function SocialIcon({ name }: { name: 'telegram' | 'viber' | 'instagram' }) {
  if (name === 'telegram') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="m21.8 4.2-3.3 15.5c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.2l-4.9-1.5c-1.1-.3-1.1-1 .2-1.5L20.4 2.8c.9-.3 1.7.2 1.4 1.4Z" /></svg>;
  if (name === 'viber') return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5l-4 4v-4H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M8 8c.5 3 2.5 5 5.5 5.5M14 7c1.5.5 2.5 1.5 3 3m-3-6c3 .5 5 2.5 5.5 5.5" /></svg>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>;
}

export default async function Contact() {
  const t = await getTranslations('Contact');
  return (
    <>
      <Section className="border-t border-line bg-graphite px-(--page-padding) text-white" id="contacts">
        <div className="wrap items-start gap-10 mx-auto">
          <Card tone="cream" className=" flex md:flex-row flex-col">
            <form className="lead-form p-10" id="apply" noValidate>
              <div className="form-body">
                <span className="eyebrow mb-4 flex  items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-yellow">{t('eyebrow')}</span>
                <h2>{t('title')}</h2>
                <p className="mb-2 flex items-center gap-2"><ContactIcon name="address" /><span>{t('addressPlaceholder')}</span><span className="sr-only">{t('address')}</span></p>
                <p className="mb-2 flex items-center gap-2"><ContactIcon name="hours" /><span>{t('hoursPlaceholder')}</span><span className="sr-only">{t('hours')}</span></p>
                <p className="mb-2 flex items-center gap-2"><ContactIcon name="phone" /><a href={CONTACT.phoneHref} data-track="click_phone" className="font-extrabold">{CONTACT.phoneLabel}</a><span className="sr-only">{t('phone')}</span></p>
                <p className="mb-2 flex items-center gap-3"><ContactIcon name="messengers" /><span className="sr-only">{t('messengers')}</span><a href={CONTACT.telegramUrl} target="_blank" rel="noopener" data-track="click_telegram" aria-label="Telegram" className="text-yellow"><SocialIcon name="telegram" /></a><a href={CONTACT.viberUrl} data-track="click_viber" aria-label="Viber" className="text-yellow"><SocialIcon name="viber" /></a><a href={CONTACT.instagramUrl} target="_blank" rel="noopener" data-track="click_instagram" aria-label="Instagram" className="text-yellow"><SocialIcon name="instagram" /></a></p>
                <p className="mb-4.5 ">{t('formIntro')}</p>
                <div className="field mb-3">
                  <label className="l mb-1.5 block text-sm font-bold" htmlFor="p2">
                    {t('phoneLabel')}
                  </label>
                  <input id="p2" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={PHONE_PLACEHOLDER} className="mask min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold  focus:border-graphite focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]" />
                </div>
                <Button type="submit" size="large" className="w-full">{t('submit')}</Button>
              </div>
            </form>
              <iframe
                className="min-h-90 w-full flex-1 border-0"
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
