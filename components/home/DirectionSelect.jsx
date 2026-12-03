import { DIRECTIONS } from './site-data';

export default function DirectionSelect({ id }) {
  return (
    <select id={id} name="direction" className="dir-select min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold text-ink focus:border-navy focus:outline-none focus:shadow-[0_0_0_3px_rgba(31,58,95,.14)]">
      {DIRECTIONS.map((direction) => (
        <option key={direction}>{direction}</option>
      ))}
    </select>
  );
}
