'use client';
import { SaField } from './shared';
import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/components/I18nProvider';
import {Badge, Button, Card, Notice, cx, notify } from '@/components/ui';
import { fmtDT, fmtDate, fmtKwh } from '@/lib/format';
import { estimateBill, r3 } from '@/lib/bill';
import { useSlice } from '@/mocks/store';
import { duplicateTariff, saveTariff } from '@/mocks/saRef';
import type { SaTariff, TariffStatus } from '@/types/sa';

type GridFormValues = Pick<SaTariff, 'tranches' | 'fixed' | 'contributions' | 'vat' | 'injection'>;
type SimKey = 'cons' | 'imp' | 'inj';

const ST_TONE: Record<TariffStatus, string> = { upcoming: 'info', active: 'ok', archived: 'muted' };
const num = (s: unknown): number | null => { const t = String(s ?? '').trim().replace(',', '.'); const n = Number(t); return t !== '' && Number.isFinite(n) ? n : null; };
const isToken = (s: unknown) => /^\[.*\]$/.test(String(s).trim());

function GridForm({ grid, setGridId }: { grid: SaTariff; setGridId: (id: string) => void }) {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const editable = grid.status === 'upcoming';
  const { register, control, handleSubmit, formState: { errors } } = useForm<GridFormValues>({
    defaultValues: { tranches: grid.tranches.map((x) => ({ ...x })), fixed: grid.fixed, contributions: grid.contributions, vat: grid.vat, injection: grid.injection },
  });
  const w = useWatch({ control });
  const [sim, setSim] = useState<Record<SimKey, string>>({ cons: '690', imp: '318', inj: '815' });

  const numRule = { validate: (v: unknown) => num(v) !== null || t('ref.tariffs.numberExpected') };
  const submit = (f: GridFormValues) => {
    saveTariff({ ...grid, ...f, tranches: grid.tranches.map((tr, i) => ({ ...tr, price: f.tranches[i].price })) });
    notify.success(t('ref.tariffs.saved'));
  };
  const duplicate = () => { const g = duplicateTariff(grid.id); if (g) { setGridId(g.id); notify.success(t('ref.tariffs.duplicated')); } };

  // simulation: same rule as the clients' estimated bills (estimateBill) — credit first, then the tranches
  const calc = useMemo(() => {
    const imp = num(sim.imp), inj = num(sim.inj), cons = num(sim.cons);
    if (imp === null || inj === null || cons === null) return null;
    const bill = estimateBill({ importValue: imp, injection: inj, reportValidated: 0 });
    const tr = w.tranches || grid.tranches;
    const prices = tr.map((x) => num(x?.price));
    const ready = prices.length === grid.tranches.length && prices.every((p) => p !== null) && [w.fixed, w.contributions, w.vat].every((x) => num(x) !== null);
    const self = Math.max(cons - imp, 0);
    if (!ready) return { bill, lines: null, self };
    let left = bill.net!; let energy = 0;
    const lines = grid.tranches.map((x, i) => {
      const size = x.to == null ? Infinity : x.from === 0 ? x.to : x.to - x.from + 1;
      const take = Math.min(left, size); left -= take;
      const amount = r3((take * prices[i]) / 1000); energy += amount;
      return { n: i + 1, kwh: take, amount };
    });
    const fixed = num(w.fixed)!, contrib = num(w.contributions)!;
    const base = r3(energy + fixed + contrib);
    const vat = r3((base * num(w.vat)!) / 100);
    return { bill, lines, fixed, contrib, vat, total: r3(base + vat), self };
  }, [sim, w, grid]);
  const name = t(`ref.tariffs.names.${grid.name}`);
  const dis = !editable;

  return (
    <div className="flex-[2_1_520px] min-w-0 flex flex-col gap-5">
      <Card as="section" aria-labelledby="grid-h">
        <form noValidate onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <h2 id="grid-h" className="m-0 text-[18px] font-bold">{t('ref.tariffs.gridTitle', { name, date: fmtDate(grid.effect, 'DD/MM/YYYY', lng) })}</h2>
            <Badge tone={ST_TONE[grid.status]} dot>{t(`ref.tariffs.status.${grid.status}`)}</Badge>
          </div>
          <Notice tone="warn" className="!text-[12px]">{t('ref.tariffs.example')}</Notice>
          <div className="overflow-x-auto">
            <table className="tbl">
              <thead><tr>{['tranche', 'from', 'to', 'price'].map((k) => <th key={k} scope="col">{t(`ref.tariffs.cols.${k}`)}</th>)}</tr></thead>
              <tbody>
                {grid.tranches.map((x, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td><td>{x.from}</td><td>{x.to ?? '—'}</td>
                    <td>{editable ? (
                      <input aria-label={t('ref.tariffs.priceOf', { n: i + 1 })} aria-invalid={errors.tranches?.[i]?.price ? true : undefined} className="field !h-9 !w-[150px]" {...register(`tranches.${i}.price`, numRule)} />
                    ) : x.price}
                    {errors.tranches?.[i]?.price ? <div role="alert" className="text-[12px] font-semibold text-danger">{errors.tranches[i].price.message}</div> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap gap-3">
            <SaField label={t('ref.tariffs.f.fixed')} required error={errors.fixed?.message} className="flex-[1_1_180px]"><input className="field" disabled={dis} {...register('fixed', numRule)} /></SaField>
            <SaField label={t('ref.tariffs.f.contributions')} required error={errors.contributions?.message} className="flex-[1_1_180px]"><input className="field" disabled={dis} {...register('contributions', numRule)} /></SaField>
            <SaField label={t('ref.tariffs.f.vat')} required error={errors.vat?.message} className="flex-[1_1_180px]"><input className="field" disabled={dis} {...register('vat', numRule)} /></SaField>
            <SaField label={t('ref.tariffs.f.injection')} required error={errors.injection?.message} className="flex-[1_1_180px]">
              <input className="field" disabled={dis} {...register('injection', { validate: (v) => (String(v).trim() && !isToken(v)) || t('ref.tariffs.replaceToken') })} />
            </SaField>
          </div>
          <div className="flex flex-wrap justify-end gap-2.5">
            <Button variant="secondary" write onClick={duplicate}>{t('ref.tariffs.duplicate')}</Button>
            <Button type="submit" write disabled={dis} title={dis ? t('ref.tariffs.readOnlyGrid') : undefined}>{t('ref.tariffs.save')}</Button>
          </div>
        </form>
      </Card>

      <Card as="section" aria-labelledby="sim-h" className="flex flex-col gap-3.5">
        <h2 id="sim-h" className="m-0 text-[18px] font-bold">{t('ref.tariffs.simulate')}</h2>
        <div className="flex flex-wrap gap-3">
          {([['cons', 'consumption'], ['imp', 'import'], ['inj', 'injection']] as [SimKey, string][]).map(([k, l]) => (
            <SaField key={k} label={t(`ref.tariffs.sim.${l}`)} required error={num(sim[k]) === null ? t('ref.tariffs.numberExpected') : undefined} className="flex-[1_1_180px]">
              <input inputMode="decimal" className="field" value={sim[k]} onChange={(e) => setSim({ ...sim, [k]: e.target.value })} />
            </SaField>
          ))}
        </div>
        <div role="status" className="rounded-field bg-white/60 px-4 py-3 text-[13px] text-ink-2 flex flex-col gap-2">
          {calc ? (
            <>
              <div>{t('ref.tariffs.sim.credit', { imp: fmtKwh(num(sim.imp), 0, lng), inj: fmtKwh(num(sim.inj), 0, lng), net: fmtKwh(calc.bill.net, 0, lng), report: fmtKwh(calc.bill.report, 0, lng), self: fmtKwh(calc.self, 0, lng) })}</div>
              {calc.lines ? (
                <table className="tbl !text-[12px]"><tbody>
                  {calc.lines.map((l) => <tr key={l.n}><td>{t('ref.tariffs.sim.tranche', { n: l.n })}</td><td><bdi>{fmtKwh(l.kwh, 0, lng)}</bdi></td><td className="num"><bdi>{fmtDT(l.amount, lng)}</bdi></td></tr>)}
                  <tr><td colSpan={2}>{t('ref.tariffs.f.fixed')} + {t('ref.tariffs.f.contributions')}</td><td className="num"><bdi>{fmtDT(r3(calc.fixed + calc.contrib), lng)}</bdi></td></tr>
                  <tr><td colSpan={2}>{t('ref.tariffs.sim.vat')}</td><td className="num"><bdi>{fmtDT(calc.vat, lng)}</bdi></td></tr>
                  <tr className="font-bold"><td colSpan={2}>{t('ref.tariffs.sim.total')}</td><td className="num"><bdi>{fmtDT(calc.total, lng)}</bdi></td></tr>
                </tbody></table>
              ) : null}
            </>
          ) : null}
          <div>{t('ref.tariffs.sim.note')}</div>
        </div>
      </Card>
    </div>
  );
}

export default function TariffsTab({ gridId, setGridId }: { gridId: string; setGridId: (id: string) => void }) {
  const { t } = useTranslation('sa');
  const { lng } = useLanguage();
  const [grids] = useSlice('saTariffs');
  const grid = grids.find((g) => g.id === gridId) || grids[0];
  useEffect(() => { if (grid && grid.id !== gridId) setGridId(grid.id); }, [grid, gridId, setGridId]);
  if (!grid) return null;
  return (
    <div className="flex flex-wrap gap-5 items-start">
      <div className="flex-[1_1_300px] max-w-full flex flex-col gap-2.5" role="list" aria-label={t('ref.tabTariffs')}>
        {grids.map((g) => {
          const on = g.id === grid.id;
          return (
            <button key={g.id} role="listitem" type="button" aria-current={on ? 'true' : undefined} onClick={() => setGridId(g.id)}
              className={cx('text-start rounded-field p-3.5 bg-white cursor-pointer', on ? 'border-2 border-brand' : 'border border-line hover:bg-[#f6f8fc]')}>
              <span className="flex justify-between items-center gap-2"><strong className="text-[14px]">{t(`ref.tariffs.names.${g.name}`)}</strong><Badge tone={ST_TONE[g.status]} dot>{t(`ref.tariffs.status.${g.status}`)}</Badge></span>
              <span className="block text-[12px] text-muted mt-1">{t('ref.tariffs.effect', { date: fmtDate(g.effect, 'DD/MM/YYYY', lng) })}</span>
            </button>
          );
        })}
      </div>
      <GridForm key={grid.id} grid={grid} setGridId={setGridId} />
    </div>
  );
}
