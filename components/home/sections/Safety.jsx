const safeguards = [
  ['Укриття', 'У школі є укриття для учнів і працівників.'],
  ['Охорона', 'Територія школи перебуває під охороною.'],
  ['Відеоспостереження', 'У школі встановлена система відеоспостереження.'],
  ['Камери у класах', 'Батькам доступні камери у навчальних класах.'],
  ['Електронний щоденник', 'Розклад, завдання та навчальні результати доступні онлайн.'],
  ['Офлайн-навчання', 'Заняття проходять у школі в Харкові.'],
];

export default function Safety() {
  return (
    <section id="safety" className="safety-section">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Безпека і прозорість</span>
          <h2>Батьки знають, як минає шкільний день</h2>
        </div>
        <div className="sgrid safety-grid grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
          {safeguards.map(([title, text], index) => (
            <article className="sf rounded-card border border-line bg-paper p-[22px]" key={title}>
              <span className="safety-number mb-3.5 grid h-11 w-11 place-items-center rounded-card bg-navy text-sm font-bold text-white">0{index + 1}</span>
              <h3 className="mb-2 text-[19px]">{title}</h3>
              <p className="m-0 text-[15px] text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
