import type { Metadata } from 'next';
import Link from 'next/link';

import { AuthForm } from '@/components/auth/auth-form';
import { Card, CardContent } from '@/components/ui/card';
import { buildMetadata } from '@/lib/utils/seo';

export const metadata: Metadata = buildMetadata(
  {
    title: 'Register',
    description: 'Create a demo session account for the finance comparison dashboard.',
  },
  '/auth/register',
);

export default function RegisterPage() {
  return (
    <div className="space-y-5">
      <AuthForm mode="register" />
      <Card className="rounded-[1.5rem]">
        <CardContent className="p-6 text-sm leading-6 text-slate-600">
          Registrations are session-only in this demo. The user experience is real, but account persistence is intentionally left for the future API or backend integration step.
          <div className="mt-4">
            <Link href="/auth/login" className="font-semibold text-blue-700">
              Already have access? Sign in.
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
