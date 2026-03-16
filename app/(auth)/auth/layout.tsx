import type { ReactNode } from 'react';

import { ShieldCheck, Sparkles } from 'lucide-react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="container-page section-space">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1fr] lg:items-center">
        <div className="hero-grid px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" /> Demo auth layer
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 lg:text-5xl">
            Protected routes with a future-backend-ready structure.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
            This auth flow uses local JSON users plus signed cookies for demo sessions. It is intentionally structured so you can swap in Auth.js, JWT endpoints, or your own auth backend later.
          </p>
          <div className="mt-8 rounded-[1.75rem] bg-slate-950 p-6 text-white">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">What ships in this scaffold</h3>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                  <li>Signed session cookie helpers</li>
                  <li>Protected dashboard route via proxy.ts</li>
                  <li>Client-side validation and error handling</li>
                  <li>TODO boundaries for real persistence and reset emails</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div>{children}</div>
      </div>
    </main>
  );
}
