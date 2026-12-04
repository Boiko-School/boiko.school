import type { ReactNode } from 'react';

type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  level?: 1 | 2;
  variant?: 'default' | 'inverse';
  className?: string;
};

const eyebrowClasses = 'mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-burgundy before:h-0.5 before:w-[34px] before:bg-gold before:content-[\'\']';
const inverseEyebrowClasses = 'mb-4 flex items-center gap-3 text-[12.5px] font-extrabold uppercase tracking-[.16em] text-[#f3d58a] before:h-0.5 before:w-[34px] before:bg-[#f3d58a] before:content-[\'\']';

export function SectionHeading({ eyebrow, title, description, level = 2, variant = 'default', className = '' }: SectionHeadingProps) {
  const Heading = level === 1 ? 'h1' : 'h2';
  const inverse = variant === 'inverse';

  return (
    <div className={`mb-[34px] max-w-[760px] ${inverse ? 'text-white [&_h1]:text-white [&_h2]:text-white' : ''} ${className}`.trim()}>
      <span className={inverse ? inverseEyebrowClasses : eyebrowClasses}>{eyebrow}</span>
      <Heading>{title}</Heading>
      {description ? <p className={`max-w-[62ch] text-[clamp(17px,1.8vw,20px)] ${inverse ? 'text-white/90' : 'text-muted'}`}>{description}</p> : null}
    </div>
  );
}
