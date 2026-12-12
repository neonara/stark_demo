// Manufacturer alarm codes owned by an organisation.
import type { IsoDay } from './common';
import type { RoleId } from './roles';
import type { Severity } from './tickets';

/** An alarm code of the `alarmCodes` slice. */
export interface AlarmCode {
  id: string;
  orgId: string;
  brand: string;
  alarmType: string;
  manufacturerCode: string;
  severity: Severity;
  description: string;
  createdAt: IsoDay;
}
/** Editable fields of an alarm code. */
export type AlarmCodeValues = Pick<AlarmCode, 'brand' | 'alarmType' | 'manufacturerCode' | 'severity' | 'description'>;
/** Context of an alarm code action (who, where, when). */
export interface AlarmCodeCtx {
  actor: string;
  role: RoleId;
  orgId: string;
  today: IsoDay;
}
