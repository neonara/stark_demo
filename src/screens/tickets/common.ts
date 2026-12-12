'use client';
// Shared helpers of the « tickets » screens (tickets, interventions, technician alarms / job sheet).
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { fmtDate } from '@/lib/format';
import { NOW } from '@/lib/clock';
import { useRoleCtx } from '@/lib/session';
import { useSlice } from '@/mocks/store';
import { nameOf } from '@/mocks/tickets';
import '@/mocks/tickets';
import type { TFunction } from 'i18next';
import type { ConfigType } from 'dayjs';
import type { Site } from '@/types/core';
import type { Severity, Ticket, TicketStatus } from '@/types/tickets';

/** « @fx.title » → translated fixture text (namespace `ns`); anything else is free text typed by a user */
export const L = <V>(t: TFunction, v: V, ns = 'tickets'): V | string => {
  if (typeof v !== 'string' || !v.startsWith('@')) return v;
  const [key, time] = v.slice(1).split('|');
  return t(key, { ns, time });
};

export const SEVERITIES: Severity[] = ['critical', 'major', 'minor', 'info'];
export const SEV_RANK: Record<Severity, number> = { critical: 0, major: 1, minor: 2, info: 3 };
export const SEV_TONE: Record<Severity, string> = { critical: 'danger', major: 'warn', minor: 'yellow', info: 'info' };
/** status → tone of the badge (office view) */
export const STATUS_TONE: Record<TicketStatus, string> = { new: 'danger', assigned: 'yellow', in_progress: 'info', waiting: 'warn', planned: 'violet', closed: 'ok' };
export const OPEN_STATUSES: TicketStatus[] = ['new', 'assigned', 'in_progress', 'waiting', 'planned'];
export const isOpen = (tk: Ticket) => tk.status !== 'closed';

export const minutesSince = (iso: string) => Math.max(0, Math.floor((NOW.getTime() - new Date(iso).getTime()) / 60000));
export const hoursBetween = (a: string, b: string) => (new Date(b).getTime() - new Date(a).getTime()) / 3600000;

/** « 2 h 14 » · « 1 j 2 h » · « 3 j » · « 12 min » — language-aware through i18n */
export function useAge() {
  const { t } = useTranslation('tickets');
  return (minutes: number) => {
    const d = Math.floor(minutes / 1440);
    const h = Math.floor((minutes % 1440) / 60);
    const m = minutes % 60;
    if (d > 0) return h > 0 ? t('age.dh', { d, h }) : t('age.d', { d });
    if (h > 0) return t('age.hm', { h, m: String(m).padStart(2, '0') });
    return t('age.m', { m });
  };
}
/** « 1 j 6 h » from a number of hours */
export function useDuration() {
  const age = useAge();
  return (hours: number) => age(Math.round(hours * 60));
}

export function useLng() {
  const { i18n } = useTranslation();
  return (i18n.resolvedLanguage || i18n.language || 'fr').slice(0, 2);
}
export const fmtDM = (iso: ConfigType, lng: string) => fmtDate(iso, 'DD/MM', lng);
export const fmtDMHM = (iso: ConfigType, lng: string) => fmtDate(iso, 'DD/MM HH:mm', lng);
export const fmtHM = (iso: ConfigType, lng: string) => fmtDate(iso, 'HH:mm', lng);

/** name of an assignee id (team) or a free technician name */
export const who = (id: string | null | undefined, fallback: string | null = null) => (id ? nameOf(id) || fallback : fallback);

/**
 * tickets visible to the current session — ALWAYS filtered by the role's perimeter
 * (admin: organisation · exploitant: assigned sites · installateur: installed sites · technicien: his sites + his assignments)
 */
export function useScopedTickets() {
  const ctx = useRoleCtx();
  const [tickets] = useSlice('tickets');
  return useMemo(() => {
    const ids = new Set((ctx.perimeter || []).map((s) => s.id));
    if (ctx.role === 'technicien') {
      const me = ctx.user?.id;
      return tickets.filter((tk) => ids.has(tk.siteId) || tk.assignee === me);
    }
    return tickets.filter((tk) => ids.has(tk.siteId));
  }, [tickets, ctx.perimeter, ctx.role, ctx.user?.id]);
}
export function useScopedInterventions() {
  const ctx = useRoleCtx();
  const [list] = useSlice('interventions');
  return useMemo(() => {
    const ids = new Set((ctx.perimeter || []).map((s) => s.id));
    return list.filter((x) => ids.has(x.siteId));
  }, [list, ctx.perimeter]);
}
export const siteOf = (perimeterOrSites: Site[], id: string) => perimeterOrSites.find((s) => s.id === id);

/** next ticket reference (TK-2026-NNNN) */
export const nextRef = (list: Ticket[]) => {
  const max = list.reduce((m, tk) => Math.max(m, Number(tk.ref.slice(-4)) || 0), 1043);
  return `TK-2026-${max + 1}`;
};
