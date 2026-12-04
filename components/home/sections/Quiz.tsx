import { Section } from '../../ui/Section';
import { Button } from '../../ui/Button';
import { Card } from '../../ui/Card';
import { CHILD_AGES, PHONE_PLACEHOLDER, QUIZ_FORMATS, QUIZ_GOALS } from '../site-data';

export default function Quiz() {
  return (
    <>
<Section className="quiz-sec border-y border-line bg-paper" id="quiz">
  <div className="wrap quiz-grid grid items-start gap-12 [grid-template-columns:.8fr_1.2fr] max-[900px]:grid-cols-1 max-[900px]:gap-7 mx-auto w-[min(1140px,calc(100%-32px))]">
    <div>
      <span className="eyebrow mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:bg-gold before:h-0.5 before:w-[34px] before:content-['']">Підбір програми</span>
      <h2>Підберемо програму за 4 кроки</h2>
      <p className="lead max-w-[62ch] text-[clamp(17px,1.8vw,20px)] text-muted">Дайте кілька відповідей, і менеджер зв'яжеться з готовою рекомендацією, а не з довгою анкетою.</p>
    </div>
    <Card tone="cream" className="quiz min-h-[380px] p-[26px]" id="quizBox">
      <div className="prog mb-5 h-2 overflow-hidden rounded-lg border border-line bg-paper"><i className="block h-full w-1/4 bg-burgundy transition-[width]" id="qprog"></i></div>

      <div className="qstep hidden [&.on]:block" data-step="1">
        <h3 className="text-[22px]">Скільки років дитині?</h3>
        <div className="opts my-[14px] mb-[18px] grid grid-cols-2 gap-2.5 max-[480px]:grid-cols-1">
          {CHILD_AGES.map((age) => (
            <label className="opt relative" key={age}><input type="radio" className="peer absolute inset-0 cursor-pointer opacity-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-yellow" name="q_age" value={age} /><span className="flex min-h-14 items-center rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-2.5 font-bold transition peer-checked:border-burgundy peer-checked:bg-burgundy/5 peer-checked:shadow-[inset_0_0_0_1px_#7a1f2b]">{age}</span></label>
          ))}
        </div>
      </div>
      <div className="qstep hidden [&.on]:block" data-step="2">
        <h3 className="text-[22px]">Що для вас головне?</h3>
        <div className="opts my-[14px] mb-[18px] grid grid-cols-2 gap-2.5 max-[480px]:grid-cols-1">
          {QUIZ_GOALS.map(({ value, label }) => (
            <label className="opt relative" key={value}><input type="radio" className="peer absolute inset-0 cursor-pointer opacity-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-yellow" name="q_goal" value={value} /><span className="flex min-h-14 items-center rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-2.5 font-bold transition peer-checked:border-burgundy peer-checked:bg-burgundy/5 peer-checked:shadow-[inset_0_0_0_1px_#7a1f2b]">{label}</span></label>
          ))}
        </div>
      </div>
      <div className="qstep hidden [&.on]:block" data-step="3">
        <h3 className="text-[22px]">Який формат зручний?</h3>
        <div className="opts my-[14px] mb-[18px] grid grid-cols-2 gap-2.5 max-[480px]:grid-cols-1">
          {QUIZ_FORMATS.map(({ value, label }) => (
            <label className="opt relative" key={value}><input type="radio" className="peer absolute inset-0 cursor-pointer opacity-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-yellow" name="q_fmt" value={value} /><span className="flex min-h-14 items-center rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-2.5 font-bold transition peer-checked:border-burgundy peer-checked:bg-burgundy/5 peer-checked:shadow-[inset_0_0_0_1px_#7a1f2b]">{label}</span></label>
          ))}
        </div>
      </div>
      <div className="qstep hidden [&.on]:block" data-step="4">
        <form className="lead-form" noValidate data-quiz="1">
          <div className="form-body">
            <h3 className="text-[22px]">Куди надіслати рекомендацію?</h3>
            <div className="reco mb-3.5 rounded-[10px] border-l-[6px] border-burgundy bg-paper px-4 py-3.5 font-bold" id="reco"></div>
            <div className="field mb-3"><label className="l mb-1.5 block text-sm font-bold" htmlFor="qn">Ім'я</label><input id="qn" name="name" type="text" autoComplete="given-name"  className="min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold text-ink focus:border-graphite focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]" /></div>
            <div className="field mb-3"><label className="l mb-1.5 block text-sm font-bold" htmlFor="qp">Телефон</label><input id="qp" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={PHONE_PLACEHOLDER} className="mask min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold text-ink focus:border-graphite focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]" /></div>
            <input type="hidden" name="direction" id="qdir" />
            <input className="hp absolute -left-[9999px] opacity-0" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
            <label className="consent mb-4 mt-1.5 flex items-start gap-2.5 text-[13px] text-muted"><input type="checkbox" name="consent" className="mt-[3px] h-[18px] w-[18px] shrink-0 accent-graphite"/><span>Погоджуюсь на обробку персональних даних згідно з <a href="#privacy">політикою конфіденційності</a></span></label>
            <Button type="submit" size="large" className="w-full">Отримати рекомендацію</Button>
            <div className="msg mt-2 min-h-[18px] text-[13px] font-bold text-burgundy" role="alert"></div>
          </div>
        </form>
      </div>

      <div className="qnav flex justify-between gap-2.5" id="qnav">
        <Button type="button" variant="outline" id="qback" hidden>Назад</Button>
        <Button type="button" variant="graphite" className="ml-auto" id="qnext" style={{'marginLeft': 'auto'}} disabled>Далі</Button>
      </div>
      <div className="msg mt-2 min-h-[18px] text-[13px] font-bold text-burgundy" id="qmsg"></div>
    </Card>
  </div>
</Section>


    </>
  );
}
