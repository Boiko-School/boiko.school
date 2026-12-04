import { Section } from '@/components/ui/Section';
export default function Route() {
  return (
    <>
<Section id="route">
  <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
    <div className="sec-head mb-[34px] max-w-[760px]">
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Наш маршрут</span>
      <h2>Один автобус, чотири зупинки, одна команда</h2>
      <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">Дитина проходить увесь шлях в одній школі, а англійська, музика й онлайн-формат підключаються на будь-якій зупинці.</p>
    </div>

    <div className="route relative mt-[60px]" id="routeBox">
      <div className="route-line absolute left-0 right-0 top-[34px] h-2 rounded-lg bg-graphite max-[860px]:bottom-0 max-[860px]:left-[15px] max-[860px]:right-auto max-[860px]:top-0 max-[860px]:h-auto max-[860px]:w-2 after:content-[''] after:absolute after:inset-[3px_0] after:bg-[repeating-linear-gradient(90deg,#FFD301_0_22px,transparent_22px_40px)] max-[860px]:after:inset-y-0 max-[860px]:after:left-[3px] max-[860px]:after:right-[3px] max-[860px]:after:bg-[repeating-linear-gradient(180deg,#FFD301_0_22px,transparent_22px_40px)]" aria-hidden="true"></div>
      <svg className="bus absolute top-[-11px] z-[3] w-[92px] drop-shadow-[0_6px_6px_rgba(21,42,71,.22)] [left:calc(var(--p)_*_(100%_-_92px))] [transition:left_.08s_linear] max-[860px]:left-[-12px] max-[860px]:top-auto max-[860px]:w-[62px] max-[860px]:rotate-90 max-[860px]:[top:calc(var(--p)_*_(100%_-_62px))] max-[860px]:[transition:top_.08s_linear] max-[860px]:[transform-origin:center]" viewBox="0 0 92 56" aria-hidden="true">
        <rect x="2" y="6" width="84" height="38" rx="9" fill="#FFD301" />
        <rect x="2" y="30" width="84" height="5" fill="#252629" opacity=".85" />
        <rect x="9" y="12" width="14" height="12" rx="3" fill="#fffdf8" />
        <rect x="27" y="12" width="14" height="12" rx="3" fill="#fffdf8" />
        <rect x="45" y="12" width="14" height="12" rx="3" fill="#fffdf8" />
        <path d="M64 12h13a5 5 0 0 1 5 5v7H64z" fill="#fffdf8" />
        <circle cx="23" cy="45" r="8" fill="#252629" /><circle cx="23" cy="45" r="3" fill="#cfd6e0" />
        <circle cx="68" cy="45" r="8" fill="#252629" /><circle cx="68" cy="45" r="3" fill="#cfd6e0" />
        <rect x="84" y="34" width="4" height="5" rx="1" fill="#7A1F2B" />
      </svg>

      <div className="stops relative grid grid-cols-4 gap-5">
        <div className="stop relative pt-[78px] max-[860px]:min-h-[130px] max-[860px]:pb-[26px] max-[860px]:pl-14 max-[860px]:pt-0" style={{'--c': 'var(--coral)'}}><span className="dot absolute left-0 top-[22px] z-[2] h-8 w-8 rounded-full border-[6px] border-burgundy bg-cream shadow-[0_0_0_6px_#f7f3ea] max-[860px]:left-[3px] max-[860px]:top-1"></span>
          <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-burgundy">3–6 років</span><h3 className="mb-2 mt-0.5">Садок</h3>
          <p className="text-[15px] text-muted">Спокійний старт: адаптація, ігрова англійська, підготовка до школи.</p>
          <ul className="tags mb-3 flex list-none flex-wrap gap-1.5 p-0"><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Англійська</li><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Музика</li></ul>
          <button data-dir="Дитячий садок" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Дізнатись більше</button></div>
        <div className="stop relative pt-[78px] max-[860px]:min-h-[130px] max-[860px]:pb-[26px] max-[860px]:pl-14 max-[860px]:pt-0" style={{'--c': 'var(--sky)'}}><span className="dot absolute left-0 top-[22px] z-[2] h-8 w-8 rounded-full border-[6px] border-burgundy bg-cream shadow-[0_0_0_6px_#f7f3ea] max-[860px]:left-[3px] max-[860px]:top-1"></span>
          <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-burgundy">1–4 клас</span><h3 className="mb-2 mt-0.5">Початкова школа</h3>
          <p className="text-[15px] text-muted">Базові навички, інтерес до навчання, мультимедійні заняття й щоденна англійська.</p>
          <ul className="tags mb-3 flex list-none flex-wrap gap-1.5 p-0"><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Англійська</li><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Музика</li><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Онлайн</li></ul>
          <button data-dir="Школа / ліцей" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Дізнатись більше</button></div>
        <div className="stop relative pt-[78px] max-[860px]:min-h-[130px] max-[860px]:pb-[26px] max-[860px]:pl-14 max-[860px]:pt-0" style={{'--c': 'var(--sky)'}}><span className="dot absolute left-0 top-[22px] z-[2] h-8 w-8 rounded-full border-[6px] border-burgundy bg-cream shadow-[0_0_0_6px_#f7f3ea] max-[860px]:left-[3px] max-[860px]:top-1"></span>
          <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-burgundy">5–11 клас</span><h3 className="mb-2 mt-0.5">Гімназія і ліцей</h3>
          <p className="text-[15px] text-muted">Профільні предмети, посилена англійська, підготовка до НМТ.</p>
          <ul className="tags mb-3 flex list-none flex-wrap gap-1.5 p-0"><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Cambridge</li><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Музика</li><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Онлайн</li></ul>
          <button data-dir="Школа / ліцей" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Дізнатись більше</button></div>
        <div className="stop relative pt-[78px] max-[860px]:min-h-[130px] max-[860px]:pb-[26px] max-[860px]:pl-14 max-[860px]:pt-0" style={{'--c': 'var(--gold)'}}><span className="dot absolute left-0 top-[22px] z-[2] h-8 w-8 rounded-full border-[6px] border-burgundy bg-cream shadow-[0_0_0_6px_#f7f3ea] max-[860px]:left-[3px] max-[860px]:top-1"></span>
          <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-burgundy">Випуск</span><h3 className="mb-2 mt-0.5">Вступ і далі</h3>
          <p className="text-[15px] text-muted">Атестат, результати НМТ та міжнародна програма для вступу в Україні й за кордоном.</p>
          <ul className="tags mb-3 flex list-none flex-wrap gap-1.5 p-0"><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">НМТ</li><li className="rounded-full border border-line bg-paper px-2.5 py-[5px] text-xs font-bold text-graphite">Cambridge</li></ul>
          <button data-dir="Школа / ліцей" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Дізнатись більше</button></div>
      </div>
    </div>
  </div>
</Section>


    </>
  );
}
