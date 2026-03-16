import { NextResponse } from 'next/server';

import { attachSessionCookie } from '@/lib/auth/session';
import { validateRegisterPayload } from '@/lib/auth/validation';
import { authService } from '@/lib/services/auth.service';
import type { RegisterPayload } from '@/types/auth';

function getRedirectTarget(value: unknown) {
  if (typeof value === 'string' && value.startsWith('/')) {
    return value;
  }

  return '/dashboard';
}

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<RegisterPayload>;
  const validation = validateRegisterPayload(payload);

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

  const result = await authService.register({
    name: payload.name!,
    email: payload.email!,
    password: payload.password!,
    confirmPassword: payload.confirmPassword!,
    redirectTo: getRedirectTarget(payload.redirectTo),
  });

  if (!result.success) {
    return NextResponse.json(
      {
        success: false,
        message: result.message,
      },
      { status: 409 },
    );
  }

  const redirectTo = getRedirectTarget(payload.redirectTo);
  const response = NextResponse.json({
    success: true,
    message: result.message,
    redirectTo,
  });

  return attachSessionCookie(response, result.user, redirectTo);
}
