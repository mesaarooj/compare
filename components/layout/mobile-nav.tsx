'use client';

import { useState } from 'react';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';

import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import type { SessionUser } from '@/types/auth';
import type { NavigationData } from '@/types/navigation';

export function MobileNav({
  navigation,
  session,
}: {
  navigation: NavigationData;
  session: SessionUser | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <Button variant="outline" size="icon" aria-label="Open menu" onClick={() => setOpen(true)}>
        <Menu className="h-5 w-5" />
      </Button>

      {open ? (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm">
          <div className="ml-auto flex h-full w-full max-w-sm flex-col bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="text-lg font-semibold text-slate-950">Menu</p>
              <Button variant="ghost" size="icon" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="mt-6 space-y-4 overflow-y-auto pb-8">
              <div className="space-y-2">
                {navigation.topLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-3">
                {navigation.megaMenuGroups.map((group) => (
                  <details key={group.title} className="surface rounded-3xl p-4">
                    <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                      {group.title}
                    </summary>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{group.blurb}</p>
                    <div className="mt-4 space-y-4">
                      {group.sections.map((section) => (
                        <div key={section.title}>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                            {section.title}
                          </p>
                          <div className="mt-2 space-y-2">
                            {section.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="block rounded-2xl px-3 py-2 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-slate-950"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                ))}
              </div>

              <div className="space-y-2">
                {navigation.utilityLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-4">
                {session ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className={cn(buttonVariants({ variant: 'default' }), 'w-full')}
                    >
                      Dashboard
                    </Link>
                    <form action="/api/auth/logout" method="POST">
                      <button className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}>
                        Logout
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <Link
                      href="/auth/login"
                      onClick={() => setOpen(false)}
                      className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
                    >
                      Login
                    </Link>
                    <Link
                      href="/auth/register"
                      onClick={() => setOpen(false)}
                      className={cn(buttonVariants({ variant: 'default' }), 'w-full')}
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
