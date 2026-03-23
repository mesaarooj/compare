'use client';

import { useState, useTransition } from 'react';

import { Save } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { updateSiteSetting, updateNavigation } from '@/lib/admin-api/actions';

interface SiteSetting {
  id: number;
  key: string;
  value: unknown;
}

interface NavigationMenu {
  id: number;
  key: string;
  label: string;
  items: unknown;
}

interface SiteContentEditorProps {
  settings: SiteSetting[];
  navigation: NavigationMenu[];
}

function JsonEditor({
  label,
  value,
  onSave,
}: {
  label: string;
  value: unknown;
  onSave: (parsed: unknown) => Promise<{ ok: boolean; error?: string }>;
}) {
  const [text, setText] = useState(JSON.stringify(value, null, 2));
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <Button
          size="sm"
          className="gap-2"
          disabled={isPending}
          onClick={() => {
            setError('');
            setSuccess('');
            let parsed: unknown;
            try {
              parsed = JSON.parse(text);
            } catch {
              setError('Invalid JSON');
              return;
            }
            startTransition(async () => {
              const result = await onSave(parsed);
              if (result.ok) {
                setSuccess('Saved');
                setTimeout(() => setSuccess(''), 2000);
              } else {
                setError(result.error ?? 'Failed to save');
              }
            });
          }}
        >
          <Save className="h-3.5 w-3.5" />
          {isPending ? 'Saving...' : 'Save'}
        </Button>
      </div>
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="font-mono text-xs"
        rows={18}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-emerald-600">{success}</p>}
    </div>
  );
}

export function SiteContentEditor({ settings, navigation }: SiteContentEditorProps) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">Site Content</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage global site settings, navigation menus, and footer content.
        </p>
      </div>

      <Card className="rounded-[1.75rem]">
        <CardContent className="space-y-8 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-slate-950">Site Settings</h2>
          {settings.length === 0 && (
            <p className="text-sm text-slate-500">No site settings found.</p>
          )}
          {settings.map((setting) => (
            <JsonEditor
              key={setting.key}
              label={setting.key}
              value={setting.value}
              onSave={async (parsed) =>
                updateSiteSetting(setting.key, { value: parsed })
              }
            />
          ))}
        </CardContent>
      </Card>

      <Card className="rounded-[1.75rem]">
        <CardContent className="space-y-8 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-slate-950">Navigation Menus</h2>
          {navigation.length === 0 && (
            <p className="text-sm text-slate-500">No navigation menus found.</p>
          )}
          {navigation.map((menu) => (
            <JsonEditor
              key={menu.key}
              label={`${menu.label} (${menu.key})`}
              value={menu.items}
              onSave={async (parsed) =>
                updateNavigation(menu.key, { items: parsed })
              }
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
