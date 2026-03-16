export type UserRole = 'admin' | 'editor' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface SessionPayload extends SessionUser {
  exp: number;
}

export interface LoginPayload {
  email: string;
  password: string;
  redirectTo?: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  redirectTo?: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface AuthApiResponse {
  success: boolean;
  message: string;
  redirectTo?: string;
  errors?: Record<string, string>;
}
