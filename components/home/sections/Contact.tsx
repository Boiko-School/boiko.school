import DirectionSelect from '../DirectionSelect';
import { CONTACT, PHONE_PLACEHOLDER } from '../site-data';
import { getTranslations } from 'next-intl/server';

export default async function Contact() {
  const t = await getTranslations('Contact');
  return (
    <>
<section className="contact border-t border-line bg-paper" id="contacts">
  <div className="wrap contact-grid grid items-start gap-10 [grid-template-columns:1fr_1fr] max-[860px]:grid-cols-1 mx-auto w-[min(1140px,calc(100%-32px))]">
    <div className="cinfo">
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">{t('eyebrow')}</span>
      <h2>{t('title')}</h2>
      <p className="mb-2"><b>{t('address')}</b> {t('addressPlaceholder')}</p>
      <p className="mb-2"><b>{t('hours')}</b> {t('hoursPlaceholder')}</p>
      <p className="mb-2"><b>{t('phone')}</b> <a href={CONTACT.phoneHref} data-track="click_phone" className="font-extrabold">{CONTACT.phoneLabel}</a></p>
      <p className="mb-2"><b>{t('messengers')}</b> <a href={CONTACT.telegramUrl} target="_blank" rel="noopener" data-track="click_telegram" className="font-extrabold">Telegram</a> · <a href={CONTACT.viberUrl} data-track="click_viber" className="font-extrabold">Viber</a> · <a href={CONTACT.instagramUrl} target="_blank" rel="noopener" className="font-extrabold">Instagram</a></p>
      <div className="map-ph mt-5 grid h-[240px] place-items-center rounded-card border-2 border-dashed border-line text-center font-bold text-muted bg-[repeating-linear-gradient(45deg,transparent_0_14px,rgba(37,38,41,.04)_14px_28px)] [background:repeating-linear-gradient(45deg,_transparent_0_14px,_rgb(37_38_41_/_4%)_14px_28px)]">{t('map')}</div>
    </div>
    <div className="card rounded-[18px] border border-line bg-cream p-[26px] text-ink shadow-card">
      <form className="lead-form" id="apply" noValidate>
        <div className="form-body">
          <h2 className="mb-1.5 text-2xl">{t('formTitle')}</h2>
          <p className="sub mb-[18px] text-[15px] text-muted">{t('formIntro')}</p>
          <div className="field mb-3"><label className="l mb-1.5 block text-sm font-bold" htmlFor="d2">{t('direction')}</label>
            <DirectionSelect id="d2" /></div>
          <div className="field mb-3"><label className="l mb-1.5 block text-sm font-bold" htmlFor="n2">{t('name')}</label><input id="n2" name="name" type="text" autoComplete="given-name"  className="min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold text-ink focus:border-navy focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]" /></div>
          <div className="field mb-3"><label className="l mb-1.5 block text-sm font-bold" htmlFor="p2">{t('phoneLabel')}</label><input id="p2" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={PHONE_PLACEHOLDER} className="mask min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold text-ink focus:border-navy focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]" /></div>
          <input className="hp absolute -left-[9999px] opacity-0" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <label className="consent mb-4 mt-1.5 flex items-start gap-2.5 text-[13px] text-muted"><input type="checkbox" name="consent" className="mt-[3px] h-[18px] w-[18px] shrink-0 accent-navy"/><span>{t('consent')} <a href="#privacy" className="font-extrabold">{t('privacy')}</a></span></label>
          <button className="btn btn-primary btn-block inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 px-[26px] text-base font-extrabold leading-none no-underline transition-[transform,box-shadow,background] bg-yellow text-navy shadow-[0_5px_0_#c1a100] hover:bg-[#ffcf3a] w-full" type="submit">{t('submit')}</button>
          <div className="msg mt-2 min-h-[18px] text-[13px] font-bold text-burgundy" role="alert"></div>
        </div>
      </form>
    </div>
  </div>
</section>


    </>
  );
}
