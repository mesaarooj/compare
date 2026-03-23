import Link from 'next/link';
import type { ReactNode } from 'react';

import {
  FileText,
  LayoutDashboard,
  LibraryBig,
  Newspaper,
  PackageSearch,
  Settings,
  Trophy,
  Wrench,
} from 'lucide-react';

import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getSession } from '@/lib/auth/session';
import type { SessionUser } from '@/types/auth';

const overviewLinks = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
];

const cmsLinks = [
  { label: 'Categories', href: '/dashboard/categories', icon: LibraryBig },
  { label: 'Products', href: '/dashboard/products', icon: PackageSearch },
  { label: 'Guides', href: '/dashboard/guides', icon: FileText },
  { label: 'News', href: '/dashboard/news', icon: Newspaper },
  { label: 'Reports', href: '/dashboard/reports', icon: FileText },
  { label: 'Awards', href: '/dashboard/awards', icon: Trophy },
  { label: 'Tools', href: '/dashboard/tools', icon: Wrench },
  { label: 'Site Content', href: '/dashboard/site-content', icon: Settings },
];

function NavSection({ label, links }: { label: string; links: typeof overviewLinks }) {
  return (
    <div>
      <p className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>
      {links.map((item) => {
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
    </div>
  );
}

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
          <nav className="mt-6 space-y-1">
            <NavSection label="Dashboard" links={overviewLinks} />
            <Separator className="my-4" />
            <NavSection label="Content Management" links={cmsLinks} />
          </nav>
        </aside>
        <div className="space-y-8">{children}</div>
      </div>
    </div>
  );
}
