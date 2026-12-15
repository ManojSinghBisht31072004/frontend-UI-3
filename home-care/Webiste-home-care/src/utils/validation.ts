import { FormValidationErrors } from '@/types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export interface AssessmentFormValues {
  fullName: string;
  email: string;
  phone: string;
  relationship: string;
  careCity: string;
  selectedServices: string[];
  preferredTimeline: string;
  notes: string;
  consent: boolean;
}

export function validateAssessmentForm(
  values: AssessmentFormValues
): FormValidationErrors {
  const errors: FormValidationErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number where our team can reach you.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!values.relationship.trim()) {
    errors.relationship = 'Please select your relationship to the person needing care.';
  }
  if (values.selectedServices.length === 0) {
    errors.selectedServices = 'Please choose at least one area of care to discuss.';
  }
  if (!values.consent) {
    errors.consent = 'Please confirm that GraceWell may contact you regarding this request.';
  }

  return errors;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  consent: boolean;
}

export function validateContactForm(values: ContactFormValues): FormValidationErrors {
  const errors: FormValidationErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.phone.trim() && !isValidPhone(values.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number or leave blank.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters) about how we can help.';
  }
  if (!values.consent) {
    errors.consent = 'Please confirm permission for our team to reply to your inquiry.';
  }

  return errors;
}
