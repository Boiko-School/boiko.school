export default function Photos() {
  return (
    <>
<section className="photos pt-0" id="gallery" aria-label="Галерея школи">
  <div className="wrap pgrid grid gap-3.5 [grid-template-columns:1.4fr_1fr_1fr] [grid-template-rows:230px_230px] max-[820px]:grid-cols-2 max-[820px]:[grid-template-rows:200px_160px_160px] mx-auto w-[min(1140px,calc(100%-32px))]">
    {/* Replace these labeled frames with approved school photos. */}
    <div className="photo relative flex items-end overflow-hidden rounded-card border-[1.5px] border-dashed p-3.5 [border-color:rgb(31_58_95_/_30%)] [background:linear-gradient(135deg,_rgb(31_58_95_/_7%),_rgb(122_31_43_/_6%)),_var(--color-paper)] first:row-span-2 max-[820px]:first:col-span-full max-[820px]:first:row-auto"><span className="rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-navy bg-[rgba(255,253,248,.92)]">Класи</span></div>
    <div className="photo relative flex items-end overflow-hidden rounded-card border-[1.5px] border-dashed p-3.5 [border-color:rgb(31_58_95_/_30%)] [background:linear-gradient(135deg,_rgb(31_58_95_/_7%),_rgb(122_31_43_/_6%)),_var(--color-paper)] first:row-span-2 max-[820px]:first:col-span-full max-[820px]:first:row-auto"><span className="rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-navy bg-[rgba(255,253,248,.92)]">Лабораторії</span></div>
    <div className="photo relative flex items-end overflow-hidden rounded-card border-[1.5px] border-dashed p-3.5 [border-color:rgb(31_58_95_/_30%)] [background:linear-gradient(135deg,_rgb(31_58_95_/_7%),_rgb(122_31_43_/_6%)),_var(--color-paper)] first:row-span-2 max-[820px]:first:col-span-full max-[820px]:first:row-auto"><span className="rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-navy bg-[rgba(255,253,248,.92)]">Їдальня</span></div>
    <div className="photo relative flex items-end overflow-hidden rounded-card border-[1.5px] border-dashed p-3.5 [border-color:rgb(31_58_95_/_30%)] [background:linear-gradient(135deg,_rgb(31_58_95_/_7%),_rgb(122_31_43_/_6%)),_var(--color-paper)] first:row-span-2 max-[820px]:first:col-span-full max-[820px]:first:row-auto"><span className="rounded-lg px-2.5 py-1.5 text-[13px] font-bold text-navy bg-[rgba(255,253,248,.92)]">Школьный двор</span></div>
  </div>
</section>


    </>
  );
}
