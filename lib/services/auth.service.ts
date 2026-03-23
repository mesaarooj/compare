import { adminApi } from '@/lib/admin-api/client';
import { usersRepository } from '@/lib/repositories/users.repository';
import { verifyPassword } from '@/lib/auth/password';
import type {
  ForgotPasswordPayload,
  LoginPayload,
  RegisterPayload,
  SessionUser,
} from '@/types/auth';

const DATA_SOURCE = process.env.DATA_SOURCE ?? 'json';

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
  async login(payload: LoginPayload): Promise<
    | { success: true; message: string; user: SessionUser; tokens?: { access: string; refresh: string } }
    | { success: false; message: string }
  > {
    if (DATA_SOURCE === 'api') {
      return this.loginWithApi(payload);
    }
    return this.loginWithJson(payload);
  },

  async loginWithApi(payload: LoginPayload): Promise<
    | { success: true; message: string; user: SessionUser; tokens: { access: string; refresh: string } }
    | { success: false; message: string }
  > {
    const result = await adminApi.login(payload.email, payload.password);

    if (!result.ok || !result.data.access || !result.data.user) {
      return {
        success: false,
        message: result.data.detail ?? 'Invalid email or password.',
      };
    }

    const djangoUser = result.data.user;
    const fullName = [djangoUser.first_name, djangoUser.last_name].filter(Boolean).join(' ') || djangoUser.email;

    return {
      success: true,
      message: 'Signed in successfully.',
      user: {
        id: String(djangoUser.id),
        name: fullName,
        email: djangoUser.email,
        role: djangoUser.is_staff ? 'admin' : 'editor',
      },
      tokens: {
        access: result.data.access!,
        refresh: result.data.refresh!,
      },
    };
  },

  async loginWithJson(payload: LoginPayload): Promise<
    | { success: true; message: string; user: SessionUser }
    | { success: false; message: string }
  > {
    const user = await usersRepository.getByEmail(payload.email);

    if (!user || !verifyPassword(payload.password, user.passwordHash)) {
      return {
        success: false,
        message: 'Invalid email or password.',
      };
    }

    return {
      success: true,
      message: 'Signed in successfully.',
      user: toSessionUser(user),
    };
  },

  async register(payload: RegisterPayload) {
    const sessionUser: SessionUser = {
      id: `demo-${payload.email.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: payload.name.trim(),
      email: payload.email.toLowerCase(),
      role: 'editor',
    };

    return {
      success: true as const,
      message: 'Account created for this session.',
      user: sessionUser,
    };
  },

  async forgotPassword(_payload: ForgotPasswordPayload) {
    return {
      success: true as const,
      message:
        'If this email exists in your system, a password reset link would be sent.',
    };
  },
};
