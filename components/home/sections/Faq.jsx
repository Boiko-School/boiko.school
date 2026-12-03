const questions = [
  ['Скільки коштує навчання?', 'Вартість залежить від класу та обраного формату. Залиште заявку, і команда школи надасть актуальні умови.'],
  ['Які документи потрібні для вступу?', 'Перелік документів залежить від класу. Адміністратор надасть актуальний список під час консультації.'],
  ['Як школа забезпечує безпеку?', 'У школі є укриття, охорона, відеоспостереження та камери у класах. Учні навчаються офлайн у Харкові.'],
  ['Чи можна перейти до школи протягом навчального року?', 'Таку можливість і наявність місця в потрібному класі можна уточнити у команди школи.'],
  ['Як організоване харчування?', 'Харчування організоване у форматі шведського столу. Деталі меню можна уточнити під час консультації.'],
];

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
        <div className="sec-head mb-[34px] max-w-[760px]">
          <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Питання батьків</span>
          <h2>Відповіді на найчастіші запитання</h2>
        </div>
        <div className="faq max-w-[820px]">
          {questions.map(([question, answer]) => (
            <details className="mb-2.5 rounded-xl border border-line bg-paper px-5" key={question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] font-extrabold after:content-['+'] after:font-serif after:text-[26px] after:font-medium after:leading-none after:text-burgundy after:transition-transform open:after:rotate-45">{question}</summary>
              <p className="m-0 pb-4 text-base text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
