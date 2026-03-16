import { cn } from '@/lib/utils/cn';
import { initials } from '@/lib/utils/format';

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <div
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white',
        className,
      )}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}
