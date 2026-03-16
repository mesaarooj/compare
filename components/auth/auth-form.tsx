'use client';

import { useMemo, useState } from 'react';

import { useRouter, useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils/cn';
import type { AuthApiResponse } from '@/types/auth';

type Mode = 'login' | 'register' | 'forgot';

const endpointByMode: Record<Mode, string> = {
  login: '/api/auth/login',
  register: '/api/auth/register',
  forgot: '/api/auth/forgot-password',
};

const submitLabelByMode: Record<Mode, string> = {
  login: 'Sign in',
  register: 'Create account',
  forgot: 'Send reset instructions',
};

export function AuthForm({
  mode,
  className,
}: {
  mode: Mode;
  className?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get('redirect') ?? '/dashboard';

  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const heading = useMemo(() => {
    if (mode === 'login') return 'Welcome back';
    if (mode === 'register') return 'Create your account';
    return 'Reset your password';
  }, [mode]);

  const description = useMemo(() => {
    if (mode === 'login') {
      return 'Sign in to access the protected dashboard and content management scaffold.';
    }
    if (mode === 'register') {
      return 'Create a demo session account now and replace persistence with your real backend later.';
    }
    return 'This mock flow returns a success message and marks where a real email workflow should be added.';
  }, [mode]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setMessage('');
    setStatus('idle');

    try {
      const payload = {
        ...values,
        redirectTo: redirectParam,
      };

      const response = await fetch(endpointByMode[mode], {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as AuthApiResponse;

      if (!response.ok || !data.success) {
        setErrors(data.errors ?? {});
        setMessage(data.message);
        setStatus('error');
        return;
      }

      setMessage(data.message);
      setStatus('success');

      if (mode === 'forgot') {
        return;
      }

      router.push(data.redirectTo ?? redirectParam);
      router.refresh();
    } catch (_error) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function onChange(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  return (
    <Card className={cn('rounded-[1.75rem]', className)}>
      <CardContent className="p-6 sm:p-8">
        <div>
          <span className="eyebrow">Auth</span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950">{heading}</h1>
          <p className="mt-3 text-base leading-7 text-slate-600">{description}</p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {mode === 'register' ? (
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                value={values.name}
                onChange={(event) => onChange('name', event.target.value)}
                placeholder="Alex Morgan"
                autoComplete="name"
              />
              {errors.name ? <p className="mt-2 text-sm text-red-600">{errors.name}</p> : null}
            </div>
          ) : null}

          <div>
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              value={values.email}
              onChange={(event) => onChange('email', event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email ? <p className="mt-2 text-sm text-red-600">{errors.email}</p> : null}
          </div>

          {mode !== 'forgot' ? (
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={values.password}
                onChange={(event) => onChange('password', event.target.value)}
                placeholder="••••••••"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
              {errors.password ? <p className="mt-2 text-sm text-red-600">{errors.password}</p> : null}
            </div>
          ) : null}

          {mode === 'register' ? (
            <div>
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={values.confirmPassword}
                onChange={(event) => onChange('confirmPassword', event.target.value)}
                placeholder="••••••••"
                autoComplete="new-password"
              />
              {errors.confirmPassword ? (
                <p className="mt-2 text-sm text-red-600">{errors.confirmPassword}</p>
              ) : null}
            </div>
          ) : null}

          {message ? (
            <div
              className={cn(
                'rounded-2xl px-4 py-3 text-sm',
                status === 'success'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-red-50 text-red-700',
              )}
            >
              {message}
            </div>
          ) : null}

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? 'Please wait...' : submitLabelByMode[mode]}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
