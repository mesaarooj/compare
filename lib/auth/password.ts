import { createHash } from 'node:crypto';

import { AUTH_PASSWORD_SALT } from '@/lib/auth/constants';

export function hashPassword(password: string) {
  return createHash('sha256')
    .update(`${AUTH_PASSWORD_SALT}:${password}`)
    .digest('hex');
}

export function verifyPassword(password: string, passwordHash: string) {
  return hashPassword(password) === passwordHash;
}
