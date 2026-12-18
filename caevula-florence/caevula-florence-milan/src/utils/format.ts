import { BRAND_CONFIG } from '@/src/config';

export function formatPrice(amount: number): string {
  return `${BRAND_CONFIG.currencySymbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function formatOrderDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function generateDemoOrderNumber(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `CV-2026-${suffix}`;
}

export function generateDemoTrackingNumber(): string {
  const code = Math.floor(10000000 + Math.random() * 90000000);
  return `DHL-IT-${code}`;
}
