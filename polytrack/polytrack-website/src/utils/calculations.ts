import type { BagSizeKg, InventoryItem } from '../types/inventory';

/** Format metric tons to exact 3 decimal places per BRD PRD-09 */
export function formatMT(value: number): string {
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  });
}

/** Compact metric tons for executive KPI headlines */
export function formatMTCompact(value: number): string {
  return Math.round(value).toLocaleString('en-IN');
}

/** Convert MT to exact bag count based on configurable bag size */
export function mtToBags(mt: number, bagSizeKg: BagSizeKg): number {
  return Math.round((mt * 1000) / bagSizeKg);
}

/** Convert bag count to MT (3 decimals) */
export function bagsToMT(bags: number, bagSizeKg: BagSizeKg): number {
  return Number(((bags * bagSizeKg) / 1000).toFixed(3));
}

/** Format INR currency value */
export function formatINR(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

/** STK-07: Available-to-Sell = Physical - Reserved - Hold (cannot fall below 0) */
export function getAvailableToSell(item: Pick<InventoryItem, 'physicalMT' | 'reservedMT' | 'holdMT'>): number {
  return Math.max(0, Number((item.physicalMT - item.reservedMT - item.holdMT).toFixed(3)));
}

/** STK-08: Effective Stock Position = Available-to-Sell + Confirmed In-Transit */
export function getEffectivePosition(item: InventoryItem): number {
  return Number((getAvailableToSell(item) + item.inTransitMT).toFixed(3));
}

/** STK-09: Reorder Point = Safety Stock + (Average Daily Run-Rate * Lead Time Days) */
export function getReorderPoint(item: Pick<InventoryItem, 'safetyStockMT' | 'avgDailyRunRateMT' | 'leadTimeDays'>): number {
  return Number((item.safetyStockMT + item.avgDailyRunRateMT * item.leadTimeDays).toFixed(3));
}

/** ANL-07: Days of Cover = Net Available / Avg Daily Dispatch Rate */
export function getDaysOfCover(item: InventoryItem): number {
  if (item.avgDailyRunRateMT <= 0) return 999;
  return Number((getAvailableToSell(item) / item.avgDailyRunRateMT).toFixed(1));
}

/** REP-04, REP-05, REP-06 Replenishment status classification */
export function getReplenishmentStatus(item: InventoryItem): 'Critical' | 'Warning' | 'Overstock' | 'Healthy' {
  const ats = getAvailableToSell(item);
  const effective = getEffectivePosition(item);
  const rop = getReorderPoint(item);

  if (ats < item.safetyStockMT || ats === 0) return 'Critical';
  if (effective > item.maxCapacityMT) return 'Overstock';
  if (effective <= rop) return 'Warning';
  return 'Healthy';
}

/** REP-07: Suggested Order Quantity = Max Capacity Cap - Effective Stock Position */
export function getSuggestedOrderQty(item: InventoryItem): number {
  const effective = getEffectivePosition(item);
  return Math.max(0, Number((item.maxCapacityMT - effective).toFixed(3)));
}

/** Download text/CSV/JSON content safely as a file */
export function downloadFile(filename: string, content: string, mimeType = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
