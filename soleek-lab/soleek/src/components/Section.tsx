import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  spacing?: 'default' | 'compact' | 'hero';
}

export function Section({
  children,
  id,
  className = '',
  spacing = 'default',
}: SectionProps) {
  const spacingClasses = {
    default: 'py-16 md:py-24',
    compact: 'py-12 md:py-16',
    hero: 'pt-24 pb-14 md:pt-28 md:pb-20',
  }[spacing];

  return (
    <section id={id} className={`${spacingClasses} ${className}`}>
      {children}
    </section>
  );
}
