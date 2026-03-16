import Link from 'next/link';
import type { ReactNode } from 'react';

import { LayoutDashboard, LibraryBig, Newspaper, PackageSearch, Trophy } from 'lucide-react';

import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { getSession } from '@/lib/auth/session';
import type { SessionUser } from '@/types/auth';

const dashboardLinks = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Categories', href: '/dashboard#categories', icon: LibraryBig },
  { label: 'Products', href: '/dashboard#products', icon: PackageSearch },
  { label: 'Editorial', href: '/dashboard#editorial', icon: Newspaper },
  { label: 'Awards', href: '/dashboard#awards', icon: Trophy },
];

export async function DashboardShell({
  session,
  children,
}: {
  session?: SessionUser | null;
  children: ReactNode;
}) {
  const resolvedSession = session ?? (await getSession());

  if (!resolvedSession) {
    return <>{children}</>;
  }

  return (
    <div className="container-page section-space">
      <div className="grid gap-8 lg:grid-cols-[19rem_1fr]">
        <aside className="surface h-fit rounded-[1.75rem] p-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-4 rounded-[1.5rem] bg-slate-950 p-4 text-white">
            <Avatar name={resolvedSession.name} className="h-12 w-12" />
            <div>
              <p className="font-semibold">{resolvedSession.name}</p>
              <p className="text-sm text-slate-300">{resolvedSession.email}</p>
              <Badge variant="outline" className="mt-3 border-white/15 bg-white/10 text-white capitalize">
                {resolvedSession.role}
              </Badge>
            </div>
          </div>
          <nav className="mt-6 space-y-2">
            {dashboardLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-slate-950"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 rounded-[1.5rem] bg-blue-50 p-4">
            <p className="text-sm font-semibold text-blue-900">Demo admin note</p>
            <p className="mt-2 text-sm leading-6 text-blue-800">
              Add, edit, and delete controls are scaffolded for future API or CMS persistence.
            </p>
          </div>
        </aside>
        <div className="space-y-8">{children}</div>
      </div>
    </div>
  );
}
