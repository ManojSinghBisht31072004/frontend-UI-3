import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface DirectionalArrowProps {
  direction?: 'forward' | 'back';
  className?: string;
}

/**
 * Mirrors directional arrows automatically when Arabic (RTL) is active.
 * Non-directional icons (phone, mail, map pin, social) should NOT use this wrapper.
 */
export function DirectionalArrow({ direction = 'forward', className = 'h-4 w-4 shrink-0' }: DirectionalArrowProps) {
  const { isRtl } = useLanguage();

  if (direction === 'back') {
    return isRtl ? (
      <ArrowRight className={className} aria-hidden="true" />
    ) : (
      <ArrowLeft className={className} aria-hidden="true" />
    );
  }

  return isRtl ? (
    <ArrowLeft className={className} aria-hidden="true" />
  ) : (
    <ArrowRight className={className} aria-hidden="true" />
  );
}
