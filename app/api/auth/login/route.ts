import { NextResponse } from 'next/server';

import { ACCESS_COOKIE, REFRESH_COOKIE } from '@/lib/admin-api/client';
import { attachSessionCookie } from '@/lib/auth/session';
import { SESSION_MAX_AGE } from '@/lib/auth/constants';
import { authService } from '@/lib/services/auth.service';
import { validateLoginPayload } from '@/lib/auth/validation';
import type { LoginPayload } from '@/types/auth';

function getRedirectTarget(value: unknown) {
  if (typeof value === 'string' && value.startsWith('/')) {
    return value;
  }

  return '/dashboard';
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<LoginPayload>;
  const validation = validateLoginPayload(payload);

  if (!validation.valid) {
    return NextResponse.json(
      {
        success: false,
        message: 'Please fix the highlighted fields.',
        errors: validation.errors,
      },
      { status: 400 },
    );
  }

  const result = await authService.login({
    email: payload.email!,
    password: payload.password!,
    redirectTo: getRedirectTarget(payload.redirectTo),
  });

  if (!result.success) {
    return NextResponse.json(
      {
        success: false,
        message: result.message,
      },
      { status: 401 },
    );
  }

  const redirectTo = getRedirectTarget(payload.redirectTo);
  const response = NextResponse.json({
    success: true,
    message: result.message,
    redirectTo,
  });

  if ('tokens' in result && result.tokens) {
    const secure = process.env.NODE_ENV === 'production';
    response.cookies.set({
      name: ACCESS_COOKIE,
      value: result.tokens.access,
      httpOnly: true,
      sameSite: 'lax',
      secure,
      path: '/',
      maxAge: 60 * 14,
    });
    response.cookies.set({
      name: REFRESH_COOKIE,
      value: result.tokens.refresh,
      httpOnly: true,
      sameSite: 'lax',
      secure,
      path: '/',
      maxAge: SESSION_MAX_AGE,
    });
  }

  return attachSessionCookie(response, result.user, redirectTo);
}
