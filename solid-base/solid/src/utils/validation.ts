import { EstimateFormValues } from '@/types';

export type FormErrors = Partial<Record<keyof EstimateFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
const POSTAL_OR_ADDRESS_MIN = 4;

export function validateEstimateForm(values: EstimateFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const normalizedPhone = values.phone.trim();
  if (!normalizedPhone) {
    errors.phone = 'Please provide a phone number so we can follow up.';
  } else if (!PHONE_REGEX.test(normalizedPhone.replace(/\s+/g, ''))) {
    errors.phone = 'Please enter a valid 10-digit Canadian or North American phone number.';
  }

  if (!values.addressOrPostal.trim() || values.addressOrPostal.trim().length < POSTAL_OR_ADDRESS_MIN) {
    errors.addressOrPostal = 'Please enter your property address or Ontario postal code.';
  }

  if (!values.renovationType) {
    errors.renovationType = 'Please select the type of renovation.';
  }

  if (!values.budgetRange) {
    errors.budgetRange = 'Please select an estimated budget range.';
  }

  if (!values.description.trim() || values.description.trim().length < 15) {
    errors.description = 'Please share a brief description of your project (at least 15 characters).';
  }

  return errors;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
