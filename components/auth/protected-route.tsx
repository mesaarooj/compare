import type { ReactNode } from 'react';

import { requireSession } from '@/lib/auth/session';

export async function ProtectedRoute({
  children,
  redirectTo,
}: {
  children: ReactNode;
  redirectTo?: string;
}) {
  await requireSession(redirectTo);
  return <>{children}</>;
}
