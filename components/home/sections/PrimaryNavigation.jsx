const links = [
  ['Переваги', '#advantages'],
  ['Cambridge', '#english'],
  ['День у школі', '#day'],
  ['Безпека', '#safety'],
  ['Галерея', '#gallery'],
  ['Відгуки', '#reviews'],
  ['Контакти', '#contacts'],
];

export default function PrimaryNavigation() {
  return links.map(([label, href]) => (
    <a
      className="hover:text-decoration-none rounded-sm px-2 py-1 opacity-[.88] transition-colors hover:bg-white/6 hover:opacity-100"
      href={href}
      key={href}
    >
      {label}
    </a>
  ));
}
