import Link from 'next/link';

import { buttonVariants, Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { cn } from '@/lib/utils/cn';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterGroup {
  name: string;
  label: string;
  placeholder: string;
  options: FilterOption[];
}

interface FilterSidebarProps {
  action: string;
  searchPlaceholder?: string;
  values: Record<string, string | undefined>;
  hiddenValues?: Record<string, string | undefined>;
  groups?: FilterGroup[];
  showFeaturedToggle?: boolean;
  title?: string;
}

export function FilterSidebar({
  action,
  searchPlaceholder,
  values,
  hiddenValues,
  groups = [],
  showFeaturedToggle = false,
  title = 'Refine results',
}: FilterSidebarProps) {
  return (
    <aside className="surface rounded-[1.5rem] p-5">
      <h2 className="text-base font-semibold text-slate-950">{title}</h2>
      <form action={action} className="mt-5 space-y-5">
        {Object.entries(hiddenValues ?? {}).map(([key, value]) =>
          value ? <input key={key} type="hidden" name={key} value={value} /> : null,
        )}

        {searchPlaceholder ? (
          <div>
            <Label htmlFor="sidebar-search">Search</Label>
            <Input
              id="sidebar-search"
              name="search"
              defaultValue={values.search}
              placeholder={searchPlaceholder}
            />
          </div>
        ) : null}

        {groups.map((group) => (
          <div key={group.name}>
            <Label htmlFor={group.name}>{group.label}</Label>
            <Select id={group.name} name={group.name} defaultValue={values[group.name] ?? ''}>
              <option value="">{group.placeholder}</option>
              {group.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        ))}

        {showFeaturedToggle ? (
          <label className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <input
              type="checkbox"
              name="featured"
              value="true"
              defaultChecked={values.featured === 'true'}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            <span>
              <span className="block font-medium text-slate-900">Featured only</span>
              <span className="block text-xs text-slate-500">
                Show the highest-priority demo content first.
              </span>
            </span>
          </label>
        ) : null}

        <div className="flex gap-3">
          <Button type="submit" className="flex-1">
            Apply filters
          </Button>
          <Link href={action} className={cn(buttonVariants({ variant: 'outline' }), 'flex-1')}>
            Reset
          </Link>
        </div>
      </form>
    </aside>
  );
}
