import Link from 'next/link';

import { MegaMenu } from '@/components/layout/mega-menu';
import { MobileNav } from '@/components/layout/mobile-nav';
import { SiteBrand } from '@/components/layout/site-brand';
import { UserMenu } from '@/components/layout/user-menu';
import { NavigationData } from '@/types/navigation';
import type { SessionUser } from '@/types/auth';

export function Header({
  navigation,
  session,
}: {
  navigation: NavigationData;
  session: SessionUser | null;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/85 backdrop-blur-xl">
      <div className="border-b border-slate-200/80 bg-slate-950 text-white">
        <div className="container-page hidden items-center justify-between gap-4 py-2 text-xs font-medium lg:flex">
          <div className="flex items-center gap-5">
            {navigation.topLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-white/85 transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            {navigation.utilityLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-white/75 transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="container-page flex items-center justify-between gap-6 py-4">
        <div className="flex items-center gap-8">
          <SiteBrand />
          <MegaMenu navigation={navigation} />
        </div>
        <UserMenu session={session} />
        <MobileNav navigation={navigation} session={session} />
      </div>
    </header>
  );
}
