import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'white';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    to?: never;
    href?: never;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: never;
  onClick?: () => void;
};

type ButtonAsAnchor = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
    to?: never;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[#1557E8] text-white hover:bg-[#1146BE]',
  secondary:
    'bg-white text-[#101B38] border border-[#DCE2EC] hover:border-[#101B38]/40 hover:bg-[#F3F6FC]/60',
  outline:
    'bg-transparent text-[#101B38] border border-[#DCE2EC] hover:border-[#1557E8] hover:text-[#1557E8]',
  white: 'bg-white text-[#101B38] hover:bg-[#F3F6FC]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-[38px] px-4 text-[13.5px]',
  md: 'h-[44px] px-5 text-[14px]',
  lg: 'h-[48px] px-6 text-[14.5px]',
};

export function Button({
  variant = 'primary',
  size = 'lg',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ease-out active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none';

  const combined = `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ('to' in rest && rest.to !== undefined) {
    const { to, onClick } = rest;
    return (
      <Link to={to} onClick={onClick} className={combined}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={combined} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    keyof BaseProps
  >;
  return (
    <button className={combined} {...buttonProps}>
      {children}
    </button>
  );
}
