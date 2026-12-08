export interface ValidationErrors {
  [key: string]: string;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateRegistrationFields(fields: {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  company?: string;
  requireCompany?: boolean;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!fields.firstName.trim()) errors.firstName = 'First name is required';
  if (!fields.lastName.trim()) errors.lastName = 'Last name is required';
  if (!fields.email.trim() || !isValidEmail(fields.email)) {
    errors.email = 'Please enter a valid work email address';
  }
  if (!fields.mobile.trim() || !isValidPhone(fields.mobile)) {
    errors.mobile = 'Please enter a valid 10–15 digit phone number';
  }
  if (fields.requireCompany && !fields.company?.trim()) {
    errors.company = 'Company / Organization name is required';
  }
  return errors;
}
