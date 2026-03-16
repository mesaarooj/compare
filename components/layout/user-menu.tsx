import Link from 'next/link';

import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import type { SessionUser } from '@/types/auth';

export function UserMenu({ session }: { session: SessionUser | null }) {
  if (!session) {
    return (
      <div className="hidden items-center gap-2 lg:flex">
        <Link href="/auth/login" className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>
          Login
        </Link>
        <Link href="/auth/register" className={cn(buttonVariants({ size: 'sm' }))}>
          Register
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-3 lg:flex">
      <div className="surface flex items-center gap-3 rounded-full px-3 py-2">
        <Avatar name={session.name} className="h-9 w-9" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">{session.name}</p>
          <div className="mt-1 flex items-center gap-2">
            <Badge variant="outline" className="capitalize">
              {session.role}
            </Badge>
          </div>
        </div>
      </div>
      <Link href="/dashboard" className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>
        Dashboard
      </Link>
      <form action="/api/auth/logout" method="POST">
        <button className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}>
          Logout
        </button>
      </form>
    </div>
  );
}
