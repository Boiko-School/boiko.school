import type { HTMLAttributes } from 'react';

type SectionProps = HTMLAttributes<HTMLElement> & {
  spacing?: 'default' | 'topless' | 'custom';
};

const spacingClasses = {
  default: 'py-[clamp(44px,5vw,64px)] px-(--page-padding)',
  topless: 'pb-[clamp(44px,5vw,64px)] px-(--page-padding)',
  custom: '',
};

export function Section({ spacing = 'default', className = '', ...props }: SectionProps) {
  return <section className={`${spacingClasses[spacing]} ${className}`.trim()} {...props} />;
}
