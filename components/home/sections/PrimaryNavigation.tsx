import { getTranslations } from 'next-intl/server';

export default async function PrimaryNavigation() {
  const t = await getTranslations('Header');
  const labels = t.raw('links') as string[];
  const links = ['#advantages', '#english', '#day', '#safety', '#gallery', '#reviews', '#contacts'];

  return links.map((href, index) => (
    <a
      className="hover:text-decoration-none rounded-sm px-2 py-1 opacity-[.88] transition-colors hover:bg-white/6 hover:opacity-100"
      href={href}
      key={href}
    >
      {labels[index]}
    </a>
  ));
}
