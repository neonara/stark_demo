// Mock authentication — demo only. All accounts are fictitious (@exemple.tn) and share one
// obviously-fake password. There is no backend, no token and no secret in this app.
import { PEOPLE } from './data';
import type { AuthResult } from '@/types/core';
import type { RoleId } from '@/types/roles';

export const DEMO_PASSWORD = 'stark-demo';
export const SUSPENDED_EMAIL = 'suspendu@exemple.tn';
export const homeOf = (role: RoleId) => `/v2/${role}`;

/** → { ok:true, person } | { ok:false, reason:'invalid'|'suspended' } */
export function authenticate(email: string | null | undefined, password: string): AuthResult {
  const e = String(email || '').trim().toLowerCase();
  if (e === SUSPENDED_EMAIL) return { ok: false, reason: 'suspended' };
  const person = PEOPLE.find((p) => p.email.toLowerCase() === e && p.active !== false);
  if (!person || password !== DEMO_PASSWORD) return { ok: false, reason: 'invalid' };
  return { ok: true, person };
}
