import Link from 'next/link';

import { ChevronDown, Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { NavigationData } from '@/types/navigation';

export function MegaMenu({ navigation }: { navigation: NavigationData }) {
  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
      {navigation.megaMenuGroups.map((group) => (
        <div key={group.title} className="group/menu relative">
          <Link
            href={group.href}
            className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-slate-950"
          >
            {group.title}
            <ChevronDown className="h-4 w-4 text-slate-400 transition group-hover/menu:rotate-180" />
          </Link>
          <div className="pointer-events-none invisible absolute left-0 top-full z-40 mt-3 w-[54rem] max-w-[calc(100vw-3rem)] opacity-0 transition duration-150 group-hover/menu:visible group-hover/menu:pointer-events-auto group-hover/menu:opacity-100">
            <div className="surface rounded-[1.75rem] p-6">
              <div className="grid gap-6 lg:grid-cols-[1.2fr_2fr]">
                <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
                  <Badge variant="outline" className="border-white/15 bg-white/10 text-white">
                    Category hub
                  </Badge>
                  <h3 className="mt-4 text-2xl font-bold tracking-tight">{group.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{group.blurb}</p>
                  {group.cta ? (
                    <Link
                      href={group.cta.href}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white"
                    >
                      <Sparkles className="h-4 w-4" />
                      {group.cta.label}
                    </Link>
                  ) : null}
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.sections.map((section) => (
                    <div key={section.title}>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                        {section.title}
                      </p>
                      <div className="mt-3 space-y-2">
                        {section.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="block rounded-2xl px-3 py-2 transition hover:bg-blue-50"
                          >
                            <span className="block text-sm font-semibold text-slate-900">
                              {link.label}
                            </span>
                            {link.description ? (
                              <span className="mt-1 block text-xs leading-5 text-slate-500">
                                {link.description}
                              </span>
                            ) : null}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </nav>
  );
}
