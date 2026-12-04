import { DIRECTIONS } from './site-data';
import { getTranslations } from 'next-intl/server';

export default async function DirectionSelect({ id }: { id: string }) {
  const t = await getTranslations('DirectionOptions');
  const labels = t.raw('items') as string[];

  return (
    <select id={id} name="direction" className="dir-select min-h-[50px] w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 text-base font-semibold text-ink focus:border-graphite focus:outline-none focus:shadow-[0_0_0_3px_rgba(37,38,41,.14)]">
      {DIRECTIONS.map((direction, index) => (
        <option key={direction} value={direction}>{labels[index]}</option>
      ))}
    </select>
  );
}
