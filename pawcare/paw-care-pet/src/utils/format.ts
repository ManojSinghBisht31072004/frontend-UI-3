import type { AppointmentRequest, AppointmentStatus } from '@/types';

export function formatDateLabel(isoDate: string): string {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeTime(isoTimestamp: string): string {
  const diffMs = Date.now() - new Date(isoTimestamp).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

export function generateRequestId(existing: AppointmentRequest[]): string {
  const maxNum = existing.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    const num = match ? parseInt(match[1], 10) : 1000;
    return Math.max(max, num);
  }, 1048);
  return `PC-${maxNum + 1}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const STATUS_ORDER: AppointmentStatus[] = [
  'Pending',
  'Confirmed',
  'Completed',
  'Cancelled',
  'Rejected',
];

export function exportAppointmentsCsv(appointments: AppointmentRequest[]): void {
  const headers = [
    'Request ID',
    'Status',
    'Owner Name',
    'Email',
    'Phone',
    'Pet Name',
    'Pet Type',
    'Breed',
    'Age',
    'Service',
    'Preferred Vet',
    'Preferred Date',
    'Preferred Time',
    'Notes',
  ];

  const escapeCell = (val: string | undefined) =>
    `"${String(val ?? '').replace(/"/g, '""')}"`;

  const rows = appointments.map((a) =>
    [
      a.id,
      a.status,
      a.ownerName,
      a.email,
      a.phone,
      a.petName,
      a.petType,
      a.breed,
      a.age,
      a.serviceName,
      a.preferredVetName ?? 'Any available',
      a.preferredDate,
      a.preferredTime,
      a.notes,
    ]
      .map(escapeCell)
      .join(','),
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `pawcare-appointments-${getTodayIso()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
