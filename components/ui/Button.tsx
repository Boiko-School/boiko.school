import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'graphite' | 'outline';
export type ButtonSize = 'default' | 'large';

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

type ButtonLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href'> & {
    href: string;
  };

type ButtonElementProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'size'> & {
    href?: undefined;
  };

export type ButtonProps = ButtonLinkProps | ButtonElementProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-graphite hover:bg-[#e6bf00]',
  graphite: 'bg-graphite text-white hover:bg-[#1d1e20]',
  outline: 'bg-transparent text-graphite shadow-[inset_0_0_0_1px_var(--color-graphite)] hover:bg-graphite/5',
};

function classes(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return [
    'inline-flex min-h-9 items-center justify-center gap-2.5 rounded-[var(--button-radius)] px-4 text-4 font-extrabold leading-[1.2] no-underline transition-[background-color,color,transform] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    size === 'large' ? 'min-h-[52px] px-[26px] text-base' : '',
    className,
  ].filter(Boolean).join(' ');
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? 'primary';
  const size = props.size ?? 'default';
  const className = classes(variant, size, props.className);

  if ('href' in props && props.href) {
    const { href, children, variant: _variant, size: _size, className: _className, ...anchorProps } = props;
    return <a href={href} className={className} {...anchorProps}>{children}</a>;
  }

  const { children, variant: _variant, size: _size, className: _className, ...buttonProps } = props as ButtonElementProps;
  return <button className={className} {...buttonProps}>{children}</button>;
}
