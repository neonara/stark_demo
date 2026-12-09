import { update } from './store';
import { fmtDateTime } from '@/lib/format';
import { NOW } from '@/lib/clock';

/** append an entry to the audit trail (every export and every status change is audited) */
export function logAudit({ actor, role, action, target, detail = '' }) {
  update('audit', (list) => [{ id: `aud-${list.length + 1}`, at: fmtDateTime(NOW), ts: Date.now(), actor, role, action, target, detail }, ...list]);
}
