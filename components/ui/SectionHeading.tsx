import type { ReactNode } from 'react';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';

type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  level?: 1 | 2;
  variant?: 'default' | 'inverse';
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, level = 2, variant = 'default', className = '' }: SectionHeadingProps) {
  const Heading = level === 1 ? 'h1' : 'h2';
  const inverse = variant === 'inverse';

  return (
    <div className={`mb-[34px] max-w-[760px] ${inverse ? 'text-white [&_h1]:text-white [&_h2]:text-white' : ''} ${className}`.trim()}>
      <SectionEyebrow className={inverse ? 'text-yellow' : 'text-burgundy'}>{eyebrow}</SectionEyebrow>
      <Heading>{title}</Heading>
      {description ? <p className={`max-w-[62ch] text-[clamp(17px,1.8vw,20px)] ${inverse ? 'text-white/90' : 'text-muted'}`}>{description}</p> : null}
    </div>
  );
}
