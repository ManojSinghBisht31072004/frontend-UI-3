import type { PaymentStatus, SubmissionStatus } from '../types';

export function formatEur(amount: number): string {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getSubmissionStatusMeta(status: SubmissionStatus): {
  label: string;
  description: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
} {
  switch (status) {
    case 'submitted':
      return {
        label: 'Submitted',
        description: 'Accepted by the mock partner endpoint and assigned a confirmation record.',
        textClass: 'text-[#276749]',
        bgClass: 'bg-[#EDF6F1]',
        borderClass: 'border-[#C6E1D2]',
      };
    case 'processing':
      return {
        label: 'In Progress',
        description: 'Queued in verification preview while attachment metadata is checked.',
        textClass: 'text-[#A85426]',
        bgClass: 'bg-[#FBF0E8]',
        borderClass: 'border-[#EBC8B1]',
      };
    case 'ready_to_submit':
      return {
        label: 'Ready to Submit',
        description: 'All required fields passed local validation and await dispatch.',
        textClass: 'text-[#1F1A17]',
        bgClass: 'bg-[#F6ECE4]',
        borderClass: 'border-[#E5D3C5]',
      };
    case 'draft':
      return {
        label: 'Draft',
        description: 'Saved in progress. Complete required sections and review to submit.',
        textClass: 'text-[#5F534A]',
        bgClass: 'bg-[#F4F0EC]',
        borderClass: 'border-[#E3DBD4]',
      };
    case 'requires_attention':
      return {
        label: 'Requires Attention',
        description: 'Action needed before the application can proceed to dispatch.',
        textClass: 'text-[#9A5016]',
        bgClass: 'bg-[#FDF4E7]',
        borderClass: 'border-[#EED2AF]',
      };
    case 'failed':
      return {
        label: 'Failed',
        description: 'Mock integration delivery encountered an error. Retry is available.',
        textClass: 'text-[#B42318]',
        bgClass: 'bg-[#FEF3F2]',
        borderClass: 'border-[#F6CDC9]',
      };
  }
}

export function getPaymentStatusMeta(status: PaymentStatus): {
  label: string;
  textClass: string;
  bgClass: string;
  borderClass: string;
} {
  switch (status) {
    case 'successful':
      return {
        label: 'Paid (Demo)',
        textClass: 'text-[#276749]',
        bgClass: 'bg-[#EDF6F1]',
        borderClass: 'border-[#C6E1D2]',
      };
    case 'pending':
      return {
        label: 'Pending',
        textClass: 'text-[#A85426]',
        bgClass: 'bg-[#FBF0E8]',
        borderClass: 'border-[#EBC8B1]',
      };
    case 'failed':
      return {
        label: 'Failed',
        textClass: 'text-[#B42318]',
        bgClass: 'bg-[#FEF3F2]',
        borderClass: 'border-[#F6CDC9]',
      };
    case 'unpaid':
      return {
        label: 'Unpaid',
        textClass: 'text-[#66584F]',
        bgClass: 'bg-[#F4F0EC]',
        borderClass: 'border-[#E3DBD4]',
      };
  }
}

export function generateReferenceNumber(): string {
  const num = Math.floor(8950 + Math.random() * 900);
  return `FB-2026-${num}`;
}

export function generateTransactionRef(method: 'Wise' | 'PayPal'): string {
  const prefix = method === 'Wise' ? 'WSE' : 'PPL';
  const num = Math.floor(100000 + Math.random() * 899999);
  return `${prefix}-${num}-EU`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 16;
}
