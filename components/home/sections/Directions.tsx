import { Section } from '@/components/ui/Section';
export default function Directions() {
  return (
    <>
<Section id="directions">
  <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
    <div className="sec-head mb-[34px] max-w-[760px]">
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Оберіть напрямок</span>
      <h2>Скільки років вашій дитині?</h2>
      <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">Виберіть підходящий напрямок, і ми підставимо його у форму запису.</p>
    </div>
    <div className="dirs grid grid-cols-5 gap-4 [grid-template-columns:repeat(5,minmax(0,1fr))]">
      <article className="dir flex flex-col gap-1.5 rounded-card border border-line border-t-[5px] bg-paper px-[18px] pb-5 pt-[22px] transition-[transform,box-shadow] [border-top-color:var(--c)] hover:-translate-y-[3px] hover:shadow-card" style={{'--c': 'var(--coral)'}}>
        <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-muted">3–6 років</span><h3 className="m-0 text-[21px]">Дитячий садок</h3>
        <p className="mb-2.5 flex-1 text-[15px] text-muted">Перший пункт маршруту: гра, мова і підготовка до школи.</p>
        <button data-dir="Дитячий садок" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Записатись →</button>
      </article>
      <article className="dir flex flex-col gap-1.5 rounded-card border border-line border-t-[5px] bg-paper px-[18px] pb-5 pt-[22px] transition-[transform,box-shadow] [border-top-color:var(--c)] hover:-translate-y-[3px] hover:shadow-card" style={{'--c': 'var(--sky)'}}>
        <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-muted">1–11 клас</span><h3 className="m-0 text-[21px]">Школа і ліцей</h3>
        <p className="mb-2.5 flex-1 text-[15px] text-muted">Початкова школа, гімназія та ліцей з акцентом на мови й точні науки.</p>
        <button data-dir="Школа / ліцей" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Записатись →</button>
      </article>
      <article className="dir flex flex-col gap-1.5 rounded-card border border-line border-t-[5px] bg-paper px-[18px] pb-5 pt-[22px] transition-[transform,box-shadow] [border-top-color:var(--c)] hover:-translate-y-[3px] hover:shadow-card" style={{'--c': 'var(--sky)'}}>
        <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-muted">Будь-яка країна</span><h3 className="m-0 text-[21px]">Онлайн-школа</h3>
        <p className="mb-2.5 flex-1 text-[15px] text-muted">Навчання за українською програмою, де б ви не жили.</p>
        <button data-dir="Онлайн-школа" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Залишити заявку →</button>
      </article>
      <article className="dir flex flex-col gap-1.5 rounded-card border border-line border-t-[5px] bg-paper px-[18px] pb-5 pt-[22px] transition-[transform,box-shadow] [border-top-color:var(--c)] hover:-translate-y-[3px] hover:shadow-card" style={{'--c': 'var(--gold)'}}>
        <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-muted">Курси та посилений</span><h3 className="m-0 text-[21px]">Англійська</h3>
        <p className="mb-2.5 flex-1 text-[15px] text-muted">Програма Cambridge International: англійська, математика й природничі науки.</p>
        <button data-dir="Англійська" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Тест рівня й пробне →</button>
      </article>
      <article className="dir flex flex-col gap-1.5 rounded-card border border-line border-t-[5px] bg-paper px-[18px] pb-5 pt-[22px] transition-[transform,box-shadow] [border-top-color:var(--c)] hover:-translate-y-[3px] hover:shadow-card" style={{'--c': 'var(--coral)'}}>
        <span className="age text-xs font-extrabold uppercase tracking-[.1em] text-muted">Для дітей і підлітків</span><h3 className="m-0 text-[21px]">Музична школа</h3>
        <p className="mb-2.5 flex-1 text-[15px] text-muted">Індивідуальні заняття та виступи на сцені школи.</p>
        <button data-dir="Музична школа" className="self-start border-0 bg-transparent p-0 text-[15px] font-extrabold text-graphite underline decoration-[3px] underline-offset-[5px] hover:text-burgundy">Пробне заняття →</button>
      </article>
    </div>
  </div>
</Section>


    </>
  );
}
