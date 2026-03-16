import Link from 'next/link';

import { FooterData } from '@/types/navigation';

export function Footer({ footer }: { footer: FooterData }) {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-950 text-white">
      <div className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-200">
              FinCompare Pro
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">
              A scalable finance comparison platform foundation.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">{footer.tagline}</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footer.linkGroups.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold text-white">{group.title}</p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-300 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-4">
            {footer.legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-300 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {footer.socialLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-slate-300 hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="fine-print mt-6 max-w-4xl text-slate-400">{footer.disclaimer}</p>
      </div>
    </footer>
  );
}
