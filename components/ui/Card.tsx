import type { HTMLAttributes } from 'react';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: 'paper' | 'cream';
};

export function Card({ tone = 'paper', className = '', ...props }: CardProps) {
  const toneClasses = tone === 'cream'
    ? 'bg-cream text-ink border-graphite/10'
    : 'bg-paper text-ink border-graphite/10';

  return (
    <div
      className={`rounded-[20px] border shadow-[0_18px_50px_rgba(0,0,0,.12)] ${toneClasses} ${className}`.trim()}
      {...props}
    />
  );
}
