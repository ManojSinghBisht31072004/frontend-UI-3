import type { TranslationDictionary } from '@/types/language';

export interface ContactFormValues {
  fullName: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
  messages: TranslationDictionary['contact']['form']['errors']
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = messages.fullNameRequired;
  }

  if (!values.email.trim()) {
    errors.email = messages.emailRequired;
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = messages.emailInvalid;
  }

  if (!values.service.trim()) {
    errors.service = messages.serviceRequired;
  }

  if (!values.message.trim()) {
    errors.message = messages.messageRequired;
  } else if (values.message.trim().length < 12) {
    errors.message = messages.messageShort;
  }

  return errors;
}
