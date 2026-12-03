export default function Team() {
  return (
    <section className="team-section" id="team">
      <div className="wrap team-grid grid grid-cols-2 items-center gap-10 max-[800px]:grid-cols-1 mx-auto w-[min(1140px,calc(100%-32px))]">
        <div>
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Команда школи</span>
          <h2>187 учителів — одна команда поруч із дитиною</h2>
          <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">Учителі супроводжують учнів на кожному етапі навчання — від першого класу до випуску.</p>
        </div>
        <div className="founder-note rounded-card border border-line bg-paper p-7">
          <span className="founder-label mb-3 block text-xs font-bold uppercase tracking-[.14em] text-burgundy">Засновник школи</span>
          <h3 className="mb-2 text-xl">Слово засновника</h3>
          <p className="m-0 text-muted">Тут буде особисте звернення засновника про цінності школи та її освітній підхід.</p>
        </div>
      </div>
    </section>
  );
}
