import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 text-xs tracking-[0.14em] uppercase font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202020] whitespace-nowrap shrink-0 min-h-[42px] px-6 py-2.5 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary: 'bg-[#202020] text-[#F7F5F0] hover:bg-[#353330]',
    secondary:
      'bg-transparent text-[#202020] border border-[#202020] hover:bg-[#202020] hover:text-[#F7F5F0]',
    ghost:
      'bg-transparent text-[#202020] border border-[#E8E1D7] hover:border-[#202020]',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
