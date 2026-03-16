import Image from 'next/image';
import Link from 'next/link';

export function SiteBrand() {
  return (
    <Link href="/" className="inline-flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 shadow-sm">
        <Image src="/logo-mark.svg" alt="FinCompare Pro" width={26} height={26} priority />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
          FinCompare
        </span>
        <span className="text-xl font-bold tracking-tight text-slate-950">Pro</span>
      </span>
    </Link>
  );
}
