// Roles, shells and menus (config/roles.ts).
import type { IconName } from '@/config/icons';

/** The six roles of the platform, also the first URL segment after /v2/. */
export type RoleId = 'super-admin' | 'admin' | 'exploitant' | 'installateur' | 'technicien' | 'client';
/** Layout used by a role: sidebar + header, or the phone app. */
export type Shell = 'desktop' | 'phone';
/** Colour theme forced on a phone shell. */
export type Theme = 'light' | 'dark';

/** One entry of a role menu or tab bar; the label is the i18n key `nav.<role>.<key>`. */
export interface MenuItem {
  key: string;
  /** URL segment after the role base ('' = the role home). */
  slug: string;
  icon: IconName;
  /** Delivery phase tag shown next to the label ('P2', 'W7', 'β' or ''). */
  phase: string;
}

/** The fictitious demo user attached to a role in the design. */
export interface RoleUser {
  name: string;
  initials: string;
  email: string;
  /** i18n key of the role label (`roles.<role>`). */
  roleKey: string;
}

/** Static configuration of a role: shell, base URL, demo user and menu (desktop) or tabs (phone). */
export interface RoleConfig {
  id: RoleId;
  shell: Shell;
  base: string;
  user: RoleUser;
  theme?: Theme;
  /** Super Admin only: the header shows « Toutes les organisations ». */
  scope?: string;
  menu?: MenuItem[];
  expertMenu?: MenuItem[];
  tabs?: MenuItem[];
}
