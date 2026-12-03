const steps = [
  ['Математика', 'Знайомимось із тим, як дитина розв’язує навчальні задачі.'],
  ['Логіка', 'Дивимось на міркування, уважність і спосіб знаходити рішення.'],
  ['Мови', 'Оцінюємо мовні навички та готовність до навчання англійською.'],
  ['Рекомендації', 'Обговорюємо результати та радимо подальший освітній маршрут.'],
];

export default function Interview() {
  return (
    <section className="interview-section" id="interview">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Знайомство зі школою</span>
          <h2>Співбесіда у чотири кроки</h2>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">Мета — зрозуміти потреби дитини й підібрати відповідний клас та підтримку.</p>
        </div>
        <div className="steps grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {steps.map(([title, text], index) => (
            <article className="stp rounded-card border border-line bg-paper px-6 py-[26px]" key={title}>
              <span className="interview-number mb-3 block font-serif text-[40px] font-semibold leading-none text-burgundy">0{index + 1}</span>
              <h3 className="mb-2 text-xl">{title}</h3>
              <p className="m-0 text-[15px] text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
