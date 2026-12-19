import type { ReactNode } from 'react';
import { useReveal } from '@/src/hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, isVisible } = useReveal();
  const delayClass =
    delay === 1
      ? 'reveal-delay-1'
      : delay === 2
      ? 'reveal-delay-2'
      : delay === 3
      ? 'reveal-delay-3'
      : '';

  return (
    <div
      ref={ref}
      className={`reveal ${delayClass} ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
