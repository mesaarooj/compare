import Link from 'next/link';

import { ChevronRight } from 'lucide-react';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
  };
}

export function SectionHeading({
  label,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        {label ? <span className="eyebrow">{label}</span> : null}
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 lg:text-4xl">
          {title}
        </h2>
        {description ? <p className="mt-3 max-w-2xl text-base leading-7">{description}</p> : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
        >
          {action.label}
          <ChevronRight className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}
