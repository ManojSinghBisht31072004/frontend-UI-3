import { ContactFormData, ContactFormErrors } from '@/types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactField(
  name: keyof ContactFormData,
  value: string
): string | undefined {
  const trimmed = value.trim();

  switch (name) {
    case 'fullName':
      if (!trimmed) {
        return 'Please enter your name.';
      }
      if (trimmed.length < 2) {
        return 'Name must be at least 2 characters.';
      }
      return undefined;

    case 'email':
      if (!trimmed) {
        return 'Please enter your work email.';
      }
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Please enter a valid work email address.';
      }
      return undefined;

    case 'company':
      if (!trimmed) {
        return 'Please enter your company or organization name.';
      }
      return undefined;

    case 'projectType':
      if (!trimmed) {
        return 'Please select a project type.';
      }
      return undefined;

    case 'budgetRange':
      if (!trimmed) {
        return 'Please select an estimated budget.';
      }
      return undefined;

    case 'description':
      if (!trimmed) {
        return 'Please share a brief overview of your project details.';
      }
      if (trimmed.length < 15) {
        return 'Please enter at least 15 characters describing your project.';
      }
      return undefined;

    default:
      return undefined;
  }
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  (Object.keys(data) as Array<keyof ContactFormData>).forEach((field) => {
    const error = validateContactField(field, data[field]);
    if (error) {
      errors[field] = error;
    }
  });
  return errors;
}
