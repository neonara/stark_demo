// Header bell content per role.
import type { RoleId } from './roles';

/** One notification of the header bell; the texts are i18n keys of `common:notif.*`. */
export interface Notification {
  id: string;
  glyph: string;
  tone: 'danger' | 'muted' | 'info' | 'ok' | 'violet' | 'warn' | string;
  title: string;
  text: string;
  when: string;
  /** Route slug relative to the role base. */
  to: string;
  unread: boolean;
}
/** The `notifications` slice: the notifications of each role. */
export type NotificationsState = Record<RoleId, Notification[]>;
