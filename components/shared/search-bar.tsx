import { Search } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface SearchBarProps {
  action: string;
  name?: string;
  placeholder: string;
  defaultValue?: string;
  hiddenFields?: Record<string, string | undefined>;
}

export function SearchBar({
  action,
  name = 'search',
  placeholder,
  defaultValue,
  hiddenFields,
}: SearchBarProps) {
  return (
    <form action={action} className="surface flex flex-col gap-3 rounded-[1.5rem] p-4 sm:flex-row">
      {Object.entries(hiddenFields ?? {}).map(([key, value]) =>
        value ? <input key={key} type="hidden" name={key} value={value} /> : null,
      )}
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="pl-10"
        />
      </div>
      <Button type="submit" className="sm:min-w-[8rem]">
        Search
      </Button>
    </form>
  );
}
