import type { Metadata } from 'next';
import Link from 'next/link';

import { AuthForm } from '@/components/auth/auth-form';
import { Card, CardContent } from '@/components/ui/card';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Forgot password',
    description: 'Demo password reset UI for the protected dashboard.',
  },
  '/auth/forgot-password',
);

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-5">
      <AuthForm mode="forgot" />
      <Card className="rounded-[1.5rem]">
        <CardContent className="p-6 text-sm leading-6 text-slate-600">
          This flow is mocked intentionally. Use the success response as the seam where you would later trigger your email provider, reset token storage, and audit logging.
          <div className="mt-4">
            <Link href="/auth/login" className="font-semibold text-blue-700">
              Back to login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
