import { Section } from '@/components/ui/Section';
export default function HowToApply() {
  return (
    <>
<Section id="how">
  <div className="wrap mx-auto w-[min(1140px,calc(100%-32px))]">
    <div className="sec-head mb-[34px] max-w-[760px]">
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Як це відбувається</span>
      <h2>Три кроки до першого заняття</h2>
    </div>
    <div className="steps grid grid-cols-3 gap-[18px]">
      <div className="stp before:content-[counter(s)] before:mb-2.5 before:block before:font-serif before:text-[44px] before:font-medium before:leading-none before:text-burgundy rounded-card border border-line bg-paper px-6 py-[26px] [counter-increment:s]"><h3 className="text-xl">Залишаєте заявку</h3><p className="m-0 text-[15px] text-muted">Форма на одну хвилину або повідомлення в Telegram чи Viber. Вам не потрібно нічого готувати.</p></div>
      <div className="stp before:content-[counter(s)] before:mb-2.5 before:block before:font-serif before:text-[44px] before:font-medium before:leading-none before:text-burgundy rounded-card border border-line bg-paper px-6 py-[26px] [counter-increment:s]"><h3 className="text-xl">Говоримо з вами</h3><p className="m-0 text-[15px] text-muted">Менеджер передзвонює або пише, відповідає на запитання, підбирає формат і зручний час.</p></div>
      <div className="stp before:content-[counter(s)] before:mb-2.5 before:block before:font-serif before:text-[44px] before:font-medium before:leading-none before:text-burgundy rounded-card border border-line bg-paper px-6 py-[26px] [counter-increment:s]"><h3 className="text-xl">Знайомимось зі школою</h3><p className="m-0 text-[15px] text-muted">Екскурсія, пробне заняття або тест рівня англійської. Рішення приймаєте ви, без тиску.</p></div>
    </div>
  </div>
</Section>


    </>
  );
}
