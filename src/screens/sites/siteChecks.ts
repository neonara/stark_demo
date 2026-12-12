// « Vérifier les sources »: pure builder of the check result (the check only READS the measurements received —
// it never changes a datum and never acts on the equipment). Mirrors the design's rules: a gap is reported, never counted as zero.
import type { TFunction } from 'i18next';
import { fmtNum } from '@/lib/format';
import type { SiteDevice, SiteGap } from '@/types/sites';
import type { CheckTarget } from './VerifyDrawer';
import type { SiteRow } from './siteModel';

/** tone of a check line */
export type CheckTone = 'ok' | 'warn' | 'ko';
/** one line of the check result */
export type CheckItem = { key: string; icon: string; bg: string; fg: string; label: string; detail: string };
/** result of buildCheck() */
export type CheckResult = { title: string; sub: string; items: CheckItem[]; hasIssue: boolean; summary: string; tone: CheckTone; time: string };

const ICON: Record<CheckTone, string[]> = { ok: ['✓', '#e9f8f2', '#168760'], warn: ['!', '#fff5e6', '#a8661a'], ko: ['✕', '#fff0f1', '#c3454e'] };

export const whatLabel = (t: TFunction<'sites'>, d: Pick<SiteDevice, 'role' | 'phase'>) => (d.role === 'inverter' ? t('file.what.production') : d.phase ? t('file.what.consumptionPhase', { n: d.phase }) : t('file.what.consumption'));

/** a list of typed gaps → « depuis 11:35 aujourd’hui, et la phase 3 le 03/12 » */
function gapsText(t: TFunction<'sites'>, gaps: SiteGap[]) {
  const parts = gaps.map((g) => t(`check.gap.${g.k}`, g));
  return parts.length > 1 ? t('check.gapJoin', { a: parts.slice(0, -1).join(', '), b: parts[parts.length - 1] }) : parts[0] || '';
}

/**
 * target: { kind: 'all' } | { kind: 'source', i }
 * returns { title, sub, items:[{icon,bg,fg,label,detail}], hasIssue, summary, tone, time }
 */
type BuildCheckArgs = { t: TFunction<'sites'>; lng: string; site: SiteRow; target: CheckTarget; run: number };
export function buildCheck({ t, lng, site, target, run }: BuildCheckArgs): CheckResult {
  const ext = site.ext;
  const states = ext.srcState;
  const isAll = target.kind === 'all';
  const dev = isAll ? null : ext.devices[target.i];
  const st = isAll ? null : states[target.i];

  // reception
  let rx: [CheckTone, string];
  const offline = states.find((s) => s[0] === 'offline');
  const late = states.find((s) => s[0] === 'late');
  const pending = states.length > 0 && states.every((s) => s[0] === 'pending');
  if (isAll) {
    if (offline) rx = ['ko', t('check.rx.off', { since: offline[2] })];
    else if (late) rx = ['warn', t('check.rx.late', { since: late[2]!.slice(-5) })];
    else if (pending || !states.length) rx = ['warn', t('check.rx.none')];
    else rx = ['ok', t('check.rx.ok')];
  } else if (st![0] === 'offline') rx = ['ko', t('check.rx.off', { since: st![2] })];
  else if (st![0] === 'late') rx = ['warn', t('check.rx.late', { since: st![2]!.slice(-5) })];
  else if (st![0] === 'pending') rx = ['warn', t('check.rx.none')];
  else rx = ['ok', t('check.rx.ok')];

  // completeness
  let cp: [CheckTone, string];
  if (isAll) {
    if (ext.gaps.some((g) => g.k === 'none')) cp = ['warn', t('check.cp.none')];
    else if (ext.gaps.length) cp = ['warn', `${t('check.cp.count', { count: ext.gaps.length, list: gapsText(t, ext.gaps) })} ${t(ext.gapsEstimated ? 'check.cp.estimated' : 'check.cp.missing')}`];
    else cp = ['ok', t('check.cp.ok')];
  } else if (st![1] === null) cp = ['warn', t('check.cp.none')];
  else if (st![1] < 100) cp = ['warn', `${t('check.cp.source', { pct: `${st![1]}%` })} ${t('check.cp.missing')}`];
  else cp = ['ok', t('check.cp.ok')];

  const max = isAll || dev!.role === 'inverter' ? `${fmtNum(site.kwc * 1.04, 1, lng)} kW` : `${fmtNum(3.6, 1, lng)} kW`;
  const list: [string, CheckTone, string][] = [
    ['rx', ...rx],
    ['ts', 'ok', t('check.ts')],
    ['counter', 'ok', t('check.counter')],
    ['plausible', 'ok', t('check.plausible', { max })],
    ['cp', ...cp],
  ];
  if (isAll && site.phase === 'Triphasé') list.push(['phases', 'ok', t('check.phases')]);
  if (site.status === 'fault' && (isAll || dev!.role === 'inverter')) list.push(['inverter', 'ko', t('check.inverterFault')]);

  const items = list.map(([k, tone, detail]) => ({ key: k, icon: ICON[tone][0], bg: ICON[tone][1], fg: ICON[tone][2], label: t(`check.labels.${k}`), detail }));
  const n = list.filter((x) => x[1] !== 'ok').length;
  const ko = list.some((x) => x[1] === 'ko');
  return {
    title: isAll ? site.name : `${dev!.name} · ${dev!.sn}`,
    sub: isAll ? t('check.subAll', { count: ext.devices.length, kwc: fmtNum(site.kwc, 0, lng), phase: t(`phase.${site.phase === 'Triphasé' ? 'three' : 'single'}`) }) : `${site.name} · ${whatLabel(t, dev!)}`,
    items, hasIssue: n > 0,
    summary: n === 0 ? t('check.none') : t('check.points', { count: n }),
    tone: n === 0 ? 'ok' : ko ? 'ko' : 'warn',
    time: run === 0 ? '14:47' : `14:5${Math.min(9, run)}`,
  };
}
