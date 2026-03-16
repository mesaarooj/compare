import { NextResponse } from 'next/server';

import { validateForgotPasswordPayload } from '@/lib/auth/validation';
import { authService } from '@/lib/services/auth.service';
import type { ForgotPasswordPayload } from '@/types/auth';

export async function POST(request: Request) {
  const payload = (await request.json()) as Partial<ForgotPasswordPayload>;
  const validation = validateForgotPasswordPayload(payload);

  if (!validation.valid) {
    return NextResponse.json(
      {
        success: false,
        message: 'Please enter a valid email address.',
        errors: validation.errors,
      },
      { status: 400 },
    );
  }

  const result = await authService.forgotPassword({ email: payload.email! });

  return NextResponse.json({
    success: result.success,
    message: result.message,
  });
}
