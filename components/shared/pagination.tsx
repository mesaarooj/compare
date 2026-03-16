import Link from 'next/link';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';

function makeHref(basePath: string, query: Record<string, string | undefined>, page: number) {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value) {
      params.set(key, value);
    }
  });

  if (page > 1) {
    params.set('page', String(page));
  }

  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

interface PaginationProps {
  basePath: string;
  page: number;
  totalPages: number;
  query?: Record<string, string | undefined>;
}

export function Pagination({ basePath, page, totalPages, query = {} }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center gap-2">
      <Link
        href={makeHref(basePath, query, Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={cn(
          buttonVariants({ variant: 'outline', size: 'sm' }),
          page === 1 && 'pointer-events-none opacity-50',
        )}
      >
        <ChevronLeft className="h-4 w-4" />
        Previous
      </Link>

      {pages.map((pageNumber) => (
        <Link
          key={pageNumber}
          href={makeHref(basePath, query, pageNumber)}
          className={cn(
            buttonVariants({ variant: pageNumber === page ? 'default' : 'outline', size: 'sm' }),
            'min-w-10',
          )}
        >
          {pageNumber}
        </Link>
      ))}

      <Link
        href={makeHref(basePath, query, Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={cn(
          buttonVariants({ variant: 'outline', size: 'sm' }),
          page === totalPages && 'pointer-events-none opacity-50',
        )}
      >
        Next
        <ChevronRight className="h-4 w-4" />
      </Link>
    </nav>
  );
}
