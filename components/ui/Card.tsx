import type { HTMLAttributes } from 'react';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: 'paper' | 'cream';
};

export function Card({ tone = 'paper', className = '', ...props }: CardProps) {
  return (
    <div
      className={`rounded-[18px] border border-line p-6 text-ink shadow-card ${tone === 'cream' ? 'bg-cream' : 'bg-paper'} ${className}`.trim()}
      {...props}
    />
  );
}
