// Typed registry of the client mock store (mocks/store.ts): slice name → value type.
import type { AuditEntry, Org, OrgStatusLogEntry, Person, Prefs, Site } from './core';
import type { Ticket, Intervention, Job } from './tickets';
import type { PlanEvent, PlanRequest, AgendaItem, GeneratedReport, AutoReport } from './planning';
import type { BillsState } from './bills';
import type { OrgUser, AiSettings } from './admin';
import type { AlarmCode } from './alarm';
import type { SaOrg, SaAiState, SaSub, SaTariff } from './sa';
import type { SupportRequest, L2Request, L2Stats } from './support';
import type { ExTeam, MesRecord, MesStats } from './exploitant';
import type { InstClient, MesCard } from './installateur';
import type { TechnicienState } from './technicien';
import type { ClientState } from './client';
import type { EnergyView } from './energy';
import type { NotificationsState } from './notifications';
import type { SiteOps, AssistantState, SiteEquipment } from './sites';

/** Every slice of the store with its value type; add a line here when a module calls defineSlice(). */
export interface SliceRegistry {
  orgs: Org[];
  people: Person[];
  sites: Site[];
  orgStatusLog: OrgStatusLogEntry[];
  audit: AuditEntry[];
  prefs: Prefs;
  notifications: NotificationsState;
  tickets: Ticket[];
  interventions: Intervention[];
  jobs: Job[];
  planEvents: PlanEvent[];
  planRequests: PlanRequest[];
  techAgenda: AgendaItem[];
  reportsGenerated: GeneratedReport[];
  reportsAuto: AutoReport[];
  bills: BillsState;
  orgUsers: OrgUser[];
  aiSettings: AiSettings;
  alarmCodes: AlarmCode[];
  saOrgs: SaOrg[];
  saAi: SaAiState;
  saSubs: SaSub[];
  saTariffs: SaTariff[];
  supportRequests: SupportRequest[];
  supportL2: L2Request[];
  supportL2Stats: L2Stats;
  exTeam: ExTeam;
  mesValidation: MesRecord[];
  mesStats: MesStats;
  instClients: InstClient[];
  mesBoard: MesCard[];
  siteEquipment: Record<string, SiteEquipment>;
  technicien: TechnicienState;
  client: ClientState;
  energyViews: EnergyView[];
  siteOps: SiteOps;
  assistant: AssistantState;
}
/** A registered slice name. */
export type SliceName = keyof SliceRegistry;
/** Value type of a slice. */
export type SliceValue<N extends SliceName> = SliceRegistry[N];
