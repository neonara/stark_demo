'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import {Badge, Button, Card, DataTable, EmptyState, Modal, Tabs, TextareaField, notify } from '@/components/ui';
import { fmtDate, fmtNum } from '@/lib/format';
import { useQueryParam } from '@/lib/query';
import { useSlice } from '@/mocks/store';
import { addOrgNote, trialLeft, updateOrgInfo } from '@/mocks/sa';
import { SOURCE_SITES } from '@/mocks/saSources';
import { coreSitesOf, siteStatusOf, usersOf } from '@/mocks/saOrgDetail';
import { BASE, OrgStatus, TypeTag, SaField } from './shared';
import { useOrgFlow } from './OrgFlow';

const TONE_DOT = { brand: '#3f65ae', sun: '#f6c344', warn: '#d78a24', ok: '#168760', danger: '#c3454e' };
const KIND_TONE = { create: 'brand', reminder: 'sun', extend: 'brand', trial: 'brand', active: 'ok', 'read-only': 'warn', suspended: 'danger' };
const USER_TONE = { active: 'ok', disabled: 'muted', invited: 'yellow' };
const SITE_TONE = { ok: 'ok', fault: 'danger', offline: 'muted', commissioning: 'yellow' };

function InfoModal({ org, onClose }) {
  const { t } = useTranslation('sa');
  const { t: tc } = useTranslation();
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { taxId: org.taxId || '', address: org.address || '', contactName: org.contactName || org.adminName, phone: org.phone || '' },
  });
  const save = (f) => { updateOrgInfo(org.id, f); notify.success(t('fiche.infoSaved')); onClose(); };
  return (
    <Modal open onClose={onClose} title={t('fiche.editInfo', { name: org.name })}
      footer={<><Button variant="secondary" onClick={onClose}>{t('modal.cancel')}</Button><Button type="submit" form="org-info-form" write>{tc('actions.save')}</Button></>}>
      <form id="org-info-form" noValidate onSubmit={handleSubmit(save)} className="flex flex-col gap-3.5 mt-1">
        <SaField label={t('fiche.taxId')} error={errors.taxId?.message}>
          <input className="field" {...register('taxId', { pattern: { value: /^\d{7}\/[A-Z]\/[A-Z]\/\d{3}$/, message: t('create.taxIdFormat') } })} />
        </SaField>
        <SaField label={t('fiche.address')}><input className="field" {...register('address')} /></SaField>
        <SaField label={t('fiche.contactName')} required error={errors.contactName?.message}><input className="field" {...register('contactName', { required: tc('form.required') })} /></SaField>
        <SaField label={t('create.phone')} required error={errors.phone?.message}>
          <input type="tel" dir="ltr" className="field text-start" {...register('phone', { required: tc('form.required'), pattern: { value: /^\+?[\d\s]{8,}$/, message: tc('form.phone') } })} />
        </SaField>
      </form>
    </Modal>
  );
}

function NotesTab({ org }) {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { text: '' } });
  const add = ({ text }) => { addOrgNote(org.id, text); reset({ text: '' }); notify.success(t('fiche.noteAdded')); };
  const notes = [...(org.notes || [])].reverse();
  return (
    <div className="flex flex-wrap gap-6 items-start">
      <Card className="flex-[1_1_300px] flex flex-col gap-3">
        <h2 className="m-0 text-[16px] font-semibold">{t('fiche.tabs.notes')}</h2>
        <p className="m-0 text-[12px] text-muted">{t('create.noteHint')}</p>
        <form noValidate onSubmit={handleSubmit(add)} className="flex flex-col gap-3">
          <TextareaField label={t('fiche.newNote')} rows={3} error={errors.text?.message} {...register('text', { validate: (v) => v.trim().length > 0 || t('fiche.noteRequired') })} />
          <div><Button type="submit" write>{t('fiche.addNote')}</Button></div>
        </form>
      </Card>
      <Card className="flex-[2_1_360px] flex flex-col gap-4">
        {notes.length ? notes.map((n) => (
          <div key={n.id} className="border-b border-line-2 pb-3 last:border-0 last:pb-0">
            <div className="text-[14px] whitespace-pre-wrap">{n.text}</div>
            <div className="text-[12px] text-muted mt-1">{fmtDate(n.ts, 'DD/MM/YYYY HH:mm', lng)} · {n.by}</div>
          </div>
        )) : <EmptyState icon="log" title={t('fiche.noNotes')} />}
      </Card>
    </div>
  );
}

export default function OrganisationFichePage({ params }) {
  const { t } = useTranslation('sa');
  const { t: tc } = useTranslation();
  const { lng } = useLanguage();
  const [orgs] = useSlice('saOrgs');
  const [logs] = useSlice('orgStatusLog');
  const [etat] = useQueryParam('etat');
  const flow = useOrgFlow();
  const [tab, setTab] = useState('overview');
  const [editing, setEditing] = useState(false);
  const org = orgs.find((o) => o.id === params?.orgId);
  const openedRef = useRef(false);

  // design variant: the « Prolonger l'essai » modal open with its reason error (4 days, « Attente »)
  useEffect(() => {
    if (etat === 'motif' && org && org.status === 'trial' && !openedRef.current) { openedRef.current = true; flow.open(org, 'extend', { days: 4, reason: 'Attente' }); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etat, org?.id]);

  const users = useMemo(() => (org ? usersOf(org) : []), [org]);
  const sites = useMemo(() => {
    if (!org) return [];
    const core = coreSitesOf(org.id);
    if (core.length) return core;
    return SOURCE_SITES.filter((s) => s.orgId === org.id).map((s) => ({ id: s.id, name: s.name, city: org.gov, phase: s.phase, status: siteStatusOf(s.state) }));
  }, [org]);

  if (!org) {
    return (
      <Card><EmptyState icon="org" title={t('fiche.notFound')} action={<Button href={`${BASE}/organisations`} variant="secondary">{t('fiche.backToList')}</Button>} /></Card>
    );
  }

  const left = trialLeft(org);
  const history = [
    ...(org.history || []).map((h) => ({ id: h.id, ts: new Date(h.ts).getTime(), kind: h.key, text: t(`fiche.hist.${h.key}`, { days: h.days, n: h.n }), by: h.by === 'system' ? t('fiche.system') : h.by, tone: h.tone || KIND_TONE[h.key] })),
    ...logs.filter((l) => l.orgId === org.id).map((l) => {
      const key = l.from === 'suspended' && l.to === 'active' ? 'reactivate' : l.kind;
      return { id: l.id, ts: l.ts, kind: key, text: t(`fiche.hist.${key}`, { days: l.days }), by: 'Yassine B. (STARK)', reason: l.reason, tone: KIND_TONE[l.to === 'trial' ? 'extend' : l.to] };
    }),
  ].sort((a, b) => a.ts - b.ts);
  const when = (ts) => fmtDate(new Date(ts), 'DD/MM/YYYY HH:mm', lng);

  const elapsed = org.trialDays ? Math.min(100, Math.round(((org.trialDays - (left ?? 0)) / org.trialDays) * 100)) : 0;
  const hero = (
    <section className="rounded-[26px] p-8 text-white shadow-[0_18px_55px_rgba(22,42,82,.11)] border border-white/[.18] flex flex-wrap gap-8 items-center backdrop-blur-[18px]"
      style={{ background: 'linear-gradient(135deg,rgba(21,38,74,.94),rgba(63,101,174,.82))' }} aria-label={org.name}>
      <div className="flex-[2_1_320px] flex flex-col gap-2.5">
        <div className="flex flex-wrap gap-2.5 items-center">
          <h1 className="m-0 text-[28px] font-bold">{org.name}</h1>
          <TypeTag type={org.type} dark />
          <OrgStatus status={org.status} big />
        </div>
        <div className="text-[13px] text-[#c8d3ea]">{t('fiche.meta', { date: fmtDate(org.createdAt, 'DD/MM/YYYY', lng), city: org.city, admin: org.adminName })}</div>
      </div>
      <div className="flex-[1_1_220px] flex items-center gap-4">
        {org.status === 'trial' ? (
          <>
            <div role="img" aria-label={t('fiche.elapsedAria', { done: org.trialDays - left, total: org.trialDays })} className="w-[84px] h-[84px] rounded-full flex items-center justify-center flex-none"
              style={{ background: `conic-gradient(#d78a24 0% ${elapsed}%, #2b3d63 ${elapsed}% 100%)` }}>
              <div className="w-16 h-16 rounded-full bg-[#15264a] flex flex-col items-center justify-center leading-none"><span className="text-[22px] font-bold">{left}</span><span className="text-[10px] text-[#c8d3ea]">{t('dayUnit', { count: left })}</span></div>
            </div>
            <div className="text-[13px] text-[#c8d3ea] leading-5"><strong className="text-white text-[15px]">{t('fiche.daysLeft', { count: left })}</strong><br />{t('fiche.outOf', { total: org.trialDays, date: fmtDate(org.trialEndsAt, 'DD/MM/YYYY', lng) })}</div>
          </>
        ) : (
          <div className="text-[13px] text-[#c8d3ea] leading-5"><strong className="text-white text-[15px]">{t(`fiche.state.${org.status}`)}</strong><br />
            {org.status === 'read-only' && org.expiredAt ? t('orgs.expiredOn', { date: fmtDate(org.expiredAt, 'DD/MM/YYYY', lng) }) : t(`fiche.stateSub.${org.status}`)}</div>
        )}
      </div>
      <div className="flex-[1_1_260px] flex flex-wrap gap-2.5 justify-end">
        {(org.status === 'trial' || org.status === 'read-only') ? <Button variant="ghost" write onClick={() => flow.open(org, 'extend')} className="!text-white border !border-[#c8d3ea] hover:!bg-white/10">{t('fiche.extend')}</Button> : null}
        {(org.status === 'trial' || org.status === 'read-only') ? <Button write onClick={() => flow.open(org, 'activate')} className="!bg-ok hover:!bg-[#12704f]">{t('fiche.activate')}</Button> : null}
        {org.status === 'active' ? <Button variant="ghost" write onClick={() => flow.open(org, 'readOnly')} className="!text-white border !border-[#c8d3ea] hover:!bg-white/10">{t('orgMenu.readOnly')}</Button> : null}
        {org.status === 'suspended' ? <Button write onClick={() => flow.open(org, 'reactivate')} className="!bg-ok hover:!bg-[#12704f]">{t('orgMenu.reactivate')}</Button> : null}
        {org.status !== 'suspended' ? <Button variant="ghost" write onClick={() => flow.open(org, 'suspend')} className="!text-[#ffb7bd] border !border-[#e88a92] hover:!bg-white/10">{t('fiche.suspend')}</Button> : null}
      </div>
    </section>
  );

  const dl = (label, val) => (<><dt className="text-[12px] text-muted mt-3 first:mt-0">{label}</dt><dd className="m-0 text-[14px] font-medium">{val}</dd></>);
  const lastThree = history.slice(-5);

  const overview = (
    <div className="flex flex-wrap gap-6 items-start">
      <Card className="flex-[1_1_300px] !p-6">
        <div className="flex justify-between mb-4"><h2 className="m-0 text-[16px] font-semibold">{t('fiche.info')}</h2><button type="button" onClick={() => setEditing(true)} className="text-[13px] font-semibold text-brand bg-transparent border-0 cursor-pointer p-0 min-h-[24px]">{t('fiche.modify')}</button></div>
        <dl className="m-0">
          {dl(t('fiche.taxId'), <bdi>{org.taxId || '—'}</bdi>)}
          {dl(t('fiche.address'), org.address || '—')}
          {dl(t('fiche.contact'), <>{org.contactName || org.adminName} · <bdi>{org.phone}</bdi></>)}
          {dl(t('fiche.adminMain'), <><bdi>{org.adminEmail}</bdi> <span className="text-[12px] font-normal" style={{ color: org.adminPending ? '#8a5414' : '#168760' }}>· {org.adminPending ? t('fiche.invited') : t('fiche.activated')}</span></>)}
        </dl>
      </Card>
      <Card className="flex-[1_1_300px] !p-6 flex flex-col gap-4">
        <h2 className="m-0 text-[16px] font-semibold">{t('fiche.usage')}</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/45 rounded-field p-3.5"><div className="text-[12px] text-muted">{t('fiche.sites')}</div><div className="text-[22px] font-semibold">{org.sites}</div><div className="text-[11px] text-muted">{t('fiche.sitesSub', { ok: org.sites - org.offline - (org.commissioning || 0), off: org.offline })}</div></div>
          <div className="bg-white/45 rounded-field p-3.5"><div className="text-[12px] text-muted">{t('fiche.users')}</div><div className="text-[22px] font-semibold">{org.users}</div><div className="text-[11px] text-muted">{t('fiche.usersSub', { techs: org.techs, clients: org.clients })}</div></div>
          <div className="bg-white/45 rounded-field p-3.5"><div className="text-[12px] text-muted">{t('orgs.cols.prod30')}</div><div className="text-[22px] font-semibold">{org.prod30 == null ? '—' : <bdi>{fmtNum(org.prod30, 1, lng)} <span className="text-[12px]">kWh</span></bdi>}</div></div>
          <div className="bg-white/45 rounded-field p-3.5"><div className="text-[12px] text-muted">{t('fiche.aiUsage')}</div><div className="text-[16px] font-semibold pt-1">{org.ai === 'on' ? t('fiche.aiOn') : t('fiche.aiOff')}</div></div>
        </div>
        <Link href={`${BASE}/energie?org=${org.id}`} className="text-[13px] font-semibold no-underline">{t('fiche.seeEnergy')}</Link>
      </Card>
      <Card className="flex-[1_1_300px] !p-6">
        <h2 className="m-0 mb-4 text-[16px] font-semibold">{t('fiche.lastChanges')}</h2>
        <ol className="list-none m-0 p-0 flex flex-col gap-4">
          {lastThree.map((h) => (
            <li key={h.id} className="flex gap-3">
              <span className="w-2.5 h-2.5 rounded-full mt-[5px] flex-none" style={{ background: TONE_DOT[h.tone] || TONE_DOT.brand }} aria-hidden="true" />
              <div><div className="font-semibold">{h.text}</div><div className="text-[12px] text-muted">{when(h.ts)} · {h.by}</div></div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );

  const userCols = [
    { id: 'name', accessorFn: (u) => u.name, header: t('fiche.cols.name'), cell: ({ row: { original: u } }) => <span className="font-semibold">{u.name}</span> },
    { id: 'email', accessorFn: (u) => u.email, header: t('fiche.cols.email'), cell: ({ getValue }) => <bdi>{getValue()}</bdi> },
    { id: 'role', accessorFn: (u) => tc(`roles.${u.role}`), header: t('fiche.cols.role') },
    { id: 'state', accessorFn: (u) => u.state, header: t('fiche.cols.state'), cell: ({ row: { original: u } }) => <Badge tone={USER_TONE[u.state]} dot>{t(`fiche.userState.${u.state}`)}</Badge> },
    { id: 'last', accessorFn: (u) => u.last, header: t('fiche.cols.last') },
  ];
  const siteCols = [
    { id: 'name', accessorFn: (s) => s.name, header: t('fiche.cols.site'), cell: ({ row: { original: s } }) => <span className="font-semibold">{s.name}</span> },
    { id: 'city', accessorFn: (s) => s.city, header: t('fiche.cols.city') },
    { id: 'phase', accessorFn: (s) => t(`fiche.phase.${s.phase}`), header: t('fiche.cols.phase') },
    { id: 'status', accessorFn: (s) => s.status, header: t('fiche.cols.state'), cell: ({ row: { original: s } }) => <Badge tone={SITE_TONE[s.status]} dot>{t(`fiche.siteStatus.${s.status}`)}</Badge> },
  ];

  const tabs = [
    { value: 'overview', label: t('fiche.tabs.overview') },
    { value: 'users', label: t('fiche.tabs.users', { count: org.users }) },
    { value: 'sites', label: t('fiche.tabs.sites', { count: org.sites }) },
    { value: 'history', label: t('fiche.tabs.history') },
    { value: 'notes', label: t('fiche.tabs.notes') },
  ];

  return (
    <>
      {hero}
      <Tabs value={tab} onChange={setTab} tabs={tabs} label={t('fiche.tabsLabel')}>
        {tab === 'overview' ? overview : null}
        {tab === 'users' ? <DataTable columns={userCols} data={users} pageSize={10} getRowId={(u) => u.id} caption={t('fiche.tabs.users', { count: org.users })} /> : null}
        {tab === 'sites' ? <DataTable columns={siteCols} data={sites} pageSize={10} getRowId={(s) => s.id} caption={t('fiche.tabs.sites', { count: org.sites })} /> : null}
        {tab === 'history' ? (
          <Card className="!p-6">
            <h2 className="m-0 mb-4 text-[16px] font-semibold">{t('fiche.tabs.history')}</h2>
            <ol className="list-none m-0 p-0 flex flex-col gap-4">
              {[...history].reverse().map((h) => (
                <li key={h.id} className="flex gap-3">
                  <span className="w-2.5 h-2.5 rounded-full mt-[5px] flex-none" style={{ background: TONE_DOT[h.tone] || TONE_DOT.brand }} aria-hidden="true" />
                  <div>
                    <div className="font-semibold">{h.text}</div>
                    <div className="text-[12px] text-muted">{when(h.ts)} · {h.by}</div>
                    {h.reason ? <div className="text-[13px] text-ink-2 mt-1">{t('fiche.reasonLabel')} {h.reason}</div> : null}
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        ) : null}
        {tab === 'notes' ? <NotesTab org={org} /> : null}
      </Tabs>
      {editing ? <InfoModal org={org} onClose={() => setEditing(false)} /> : null}
      {flow.modal}
    </>
  );
}
