import { ActivityRecord, ActivityStatus } from '../types/care';

export function getStatusTone(status: ActivityStatus): string {
  switch (status) {
    case 'Completed':
      return 'text-[#166534] bg-[#EAF5EE]';
    case 'In Progress':
      return 'text-[#0F5D6B] bg-[#E8F3F5]';
    case 'Requires Attention':
      return 'text-[#9A4B08] bg-[#FDF2E2]';
  }
}

export function getResidentStatusTone(status: 'Stable' | 'Monitoring' | 'Recovery'): string {
  switch (status) {
    case 'Stable':
      return 'text-[#166534]';
    case 'Recovery':
      return 'text-[#0F5D6B]';
    case 'Monitoring':
      return 'text-[#9A4B08]';
  }
}

export function formatTimeNow(): string {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function exportActivitiesToCsv(activities: ActivityRecord[]): void {
  const headers = ['Time', 'Resident', 'Room', 'Category', 'Status', 'Caregiver', 'Summary'];
  const rows = activities.map((a) => [
    a.timestamp,
    a.residentName,
    a.room,
    a.category,
    a.status,
    a.caregiverName,
    `"${a.summary.replace(/"/g, '""')}"`,
  ]);
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'caretrack-activity-log.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
