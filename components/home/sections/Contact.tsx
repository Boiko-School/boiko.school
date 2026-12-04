import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CONTACT, PHONE_PLACEHOLDER } from '@/components/home/site-data';
import { getTranslations } from 'next-intl/server';

export default async function Contact() {
  const t = await getTranslations('Contact');
  return (
    <>
      <Section className="contact border-t border-line bg-graphite px-(--page-padding)" id="contacts">
        <div className="wrap items-start gap-10 mx-auto">
          <Card tone="cream" className=" flex">
            <form className="lead-form p-10" id="apply" noValidate>
              <div className="form-body">
                <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-yellow">{t('eyebrow')}</span>
                <h2>{t('title')}</h2>
                <p className="mb-2"><b>{t('address')}</b> {t('addressPlaceholder')}</p>
                <p className="mb-2"><b>{t('hours')}</b> {t('hoursPlaceholder')}</p>
                <p className="mb-2"><b>{t('phone')}</b> <a href={CONTACT.phoneHref} data-track="click_phone" className="font-extrabold">{CONTACT.phoneLabel}</a></p>
                <p className="mb-2"><b>{t('messengers')}</b> <a href={CONTACT.telegramUrl} target="_blank" rel="noopener" data-track="click_telegram" className="font-extrabold">Telegram</a> · <a href={CONTACT.viberUrl} data-track="click_viber" className="font-extrabold">Viber</a> · <a href={CONTACT.instagramUrl} target="_blank" rel="noopener" className="font-extrabold">Instagram</a></p>

                <h2 className="mb-1.5 text-2xl">{t('formTitle')}</h2>
                <p className="sub mb-4.5 text-muted">{t('formIntro')}</p>
                <div className="field mb-3">
                  <label className="l mb-1.5 block text-sm font-bold" htmlFor="p2">
                    {t('phoneLabel')}
                  </label>
                  <input id="p2" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={PHONE_PLACEHOLDER} className="mask min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold text-ink focus:border-graphite focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]" />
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
