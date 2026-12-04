import type { HTMLAttributes } from 'react';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: 'paper' | 'cream';
};

export function Card({ tone = 'paper', className = '', ...props }: CardProps) {
  return (
    <div
      className={`rounded-[18px] border border-border text-ink shadow-card bg-graphite-lt ${className}`.trim()}
      {...props}
    />
  );
}
