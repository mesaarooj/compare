import { usersRepository } from '@/lib/repositories/users.repository';
import { verifyPassword } from '@/lib/auth/password';
import type {
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  SessionUser,
} from '@/types/auth';

function toSessionUser(user: {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export const authService = {
  async login(payload: LoginPayload) {
    const user = await usersRepository.getByEmail(payload.email);

    if (!user || !verifyPassword(payload.password, user.passwordHash)) {
      return {
        success: false as const,
        message: 'Invalid email or password.',
      };
    }

    return {
      success: true as const,
      message: 'Signed in successfully.',
      user: toSessionUser(user),
    };
  },

  async register(payload: RegisterPayload) {
    const existingUser = await usersRepository.getByEmail(payload.email);

    if (existingUser) {
      return {
        success: false as const,
        message: 'An account with that email already exists.',
      };
    }

    /**
     * TODO:
     * Replace this session-only registration with a POST request to your backend.
     * For the demo we only create an in-memory session identity.
     */
    const sessionUser: SessionUser = {
      id: `demo-${payload.email.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: payload.name.trim(),
      email: payload.email.toLowerCase(),
      role: 'editor',
    };

    return {
      success: true as const,
      message:
        'Demo account created for this session. Persist new users with a backend later.',
      user: sessionUser,
    };
  },

  async forgotPassword(_payload: ForgotPasswordPayload) {
    /**
     * TODO:
     * Connect this to a real password-reset email flow.
     */
    return {
      success: true as const,
      message:
        'If this email exists in your system, a password reset link would be sent.',
    };
  },
};
