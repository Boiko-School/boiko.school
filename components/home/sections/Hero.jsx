import { HERO_BACKGROUND_IMAGE } from '../site-data';

export default function Hero() {
  return (
    <section className="hero relative isolate bg-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(6, 15, 42, .97) 0%, rgba(6, 15, 42, .88) 48%, rgba(6, 15, 42, .62) 100%), url("${HERO_BACKGROUND_IMAGE}")`,
        }}
      />
      <div className="wrap hero-grid hero-intro relative z-10 mx-auto w-[min(1140px,calc(100%-32px))]">
        <div>
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">
            Авторська школа Бойка · Харків
          </span>
          <h1>Найбільша приватна школа Харкова</h1>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">
            Cambridge International та навчання з 1 по 11 клас. Сильна академічна база, англійська щодня й уважна команда вчителів.
          </p>
          <div className="hero-cta my-7 flex flex-wrap gap-3.5">
            <a className="btn btn-primary inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full border-0 px-[26px] text-base font-extrabold leading-none no-underline transition-[transform,box-shadow,background] bg-yellow text-navy shadow-[0_5px_0_#c99500] hover:bg-[#ffcf3a]" href="#apply">
              Подати заявку на співбесіду
            </a>
          </div>
          <ul className="chips m-0 flex list-none flex-wrap gap-2.5 p-0">
            <li className="rounded-full border border-line bg-paper px-3.5 py-[7px] text-[13.5px] font-bold text-navy">1–11 клас</li>
            <li className="rounded-full border border-line bg-paper px-3.5 py-[7px] text-[13.5px] font-bold text-navy">Cambridge International</li>
            <li className="rounded-full border border-line bg-paper px-3.5 py-[7px] text-[13.5px] font-bold text-navy">Англійська щодня</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
