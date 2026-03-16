import type {
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
} from '@/types/auth';

interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateLoginPayload(
  payload: Partial<LoginPayload>,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.email) {
    errors.email = 'Email is required.';
  } else if (!isEmail(payload.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!payload.password) {
    errors.password = 'Password is required.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegisterPayload(
  payload: Partial<RegisterPayload>,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.name?.trim()) {
    errors.name = 'Name is required.';
  }

  if (!payload.email) {
    errors.email = 'Email is required.';
  } else if (!isEmail(payload.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!payload.password) {
    errors.password = 'Password is required.';
  } else if (payload.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  if (!payload.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (payload.password !== payload.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateForgotPasswordPayload(
  payload: Partial<ForgotPasswordPayload>,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.email) {
    errors.email = 'Email is required.';
  } else if (!isEmail(payload.email)) {
    errors.email = 'Enter a valid email address.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
