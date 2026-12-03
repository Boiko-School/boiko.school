const moments = [
  ['Навчальні блоки', 'Уроки чергуються з перервами впродовж дня.'],
  ['Три прогулянки', 'У розкладі є три виходи на свіже повітря.'],
  ['Обід', 'Під час обіду діти обирають страви зі шведського столу.'],
  ['Домашня робота', 'Після уроків завдання виконуються та перевіряються вчителем.'],
];

export default function FormatDay() {
  return (
    <section id="day">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Шкільний день</span>
          <h2>Навчання, рух і час для відпочинку</h2>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">Уроки, прогулянки, обід і домашні завдання організовані в межах шкільного дня.</p>
        </div>
        <div className="day-grid grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {moments.map(([title, text], index) => (
            <article className="sf rounded-card border border-line bg-paper p-[22px]" key={title}>
              <span className="day-number mb-3.5 block font-serif text-[34px] font-semibold leading-none text-gold">0{index + 1}</span>
              <h3 className="mb-2 text-[19px]">{title}</h3>
              <p className="m-0 text-[15px] text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
