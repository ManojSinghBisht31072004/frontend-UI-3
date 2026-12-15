import type { BookingFormValues } from '@/types';

export interface BookingValidationErrors {
  packageId?: string;
  vehicleType?: string;
  vehicleMakeModel?: string;
  preferredDate?: string;
  preferredTime?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  serviceAddress?: string;
}

export const TIME_SLOTS = [
  '8:00 AM – 8:30 AM Arrival',
  '10:30 AM – 11:00 AM Arrival',
  '1:00 PM – 1:30 PM Arrival',
  '3:00 PM – 3:30 PM Arrival',
];

export function getTomorrowDateString(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `VLC-${randomDigits}`;
}

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!values.packageId) {
    errors.packageId = 'Please choose a detailing package.';
  }
  if (!values.vehicleType) {
    errors.vehicleType = 'Please select your vehicle size.';
  }
  if (!values.vehicleMakeModel.trim() || values.vehicleMakeModel.trim().length < 3) {
    errors.vehicleMakeModel = 'Enter your vehicle year, make, and model (e.g., 2024 BMW M4).';
  }
  if (!values.preferredDate) {
    errors.preferredDate = 'Select a preferred appointment date.';
  } else {
    const selected = new Date(`${values.preferredDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.preferredDate = 'Please select today or a future date.';
    }
  }
  if (!values.preferredTime) {
    errors.preferredTime = 'Choose a preferred arrival window.';
  }
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone number so we can confirm arrival.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address for your booking summary.';
  }

  if (!values.serviceAddress.trim() || values.serviceAddress.trim().length < 8) {
    errors.serviceAddress = 'Provide the street address and city where the vehicle will be parked.';
  }

  return errors;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
