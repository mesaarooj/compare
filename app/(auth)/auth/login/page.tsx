import type { Metadata } from 'next';
import Link from 'next/link';

import { AuthForm } from '@/components/auth/auth-form';
import { Card, CardContent } from '@/components/ui/card';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Login',
    description: 'Sign in to the protected FinCompare Pro dashboard.',
  },
  '/auth/login',
);

export default function LoginPage() {
  return (
    <div className="space-y-5">
      <AuthForm mode="login" />
      <Card className="rounded-[1.5rem]">
        <CardContent className="p-6">
          <p className="text-sm font-semibold text-slate-900">Demo credentials</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>
              <span className="font-medium text-slate-900">Admin:</span> admin@fincompare.pro / Demo12345!
            </p>
            <p>
              <span className="font-medium text-slate-900">Editor:</span> editor@fincompare.pro / Demo12345!
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            <Link href="/auth/forgot-password" className="font-semibold text-blue-700">
              Forgot password?
            </Link>
            <Link href="/auth/register" className="font-semibold text-blue-700">
              Create an account
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
