import { update } from './store';
import { fmtDateTime } from '@/lib/format';
import { NOW } from '@/lib/clock';
import type { AuditInput } from '@/types/core';

/** append an entry to the audit trail (every export and every status change is audited) */
export function logAudit({ actor, role, action, target, detail = '' }: AuditInput) {
  update('audit', (list) => [{ id: `aud-${list.length + 1}`, at: fmtDateTime(NOW), ts: Date.now(), actor, role, action, target, detail }, ...list]);
}
