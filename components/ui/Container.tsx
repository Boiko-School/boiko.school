import type { HTMLAttributes } from 'react';

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({ className = '', ...props }: ContainerProps) {
  return <div className={`mx-auto w-[min(1140px,calc(100%-32px))] ${className}`.trim()} {...props} />;
}
