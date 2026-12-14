import type { ReactNode } from 'react';

export function SectionEyebrow({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] before:h-0.5 before:w-[34px] before:bg-current before:content-[''] ${className}`.trim()}>
      {children}
    </span>
  );
}
