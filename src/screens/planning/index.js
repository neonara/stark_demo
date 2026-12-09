// Screens of the « planning » family (planning MES/MNT, reports, technician planning).
// Map: '<role>:<path>' → component (code-split with next/dynamic). Each page receives { role, params } — see docs/CONVENTIONS.md.
import dynamic from 'next/dynamic';

const Planning = dynamic(() => import('./PlanningPage'));
const Reports = dynamic(() => import('./ReportsPage'));

export const screens = {
  'admin:planning': Planning,
  'exploitant:planning': Planning,
  'installateur:planning': Planning,
  'admin:rapports': Reports,
  'exploitant:rapports': Reports,
  'installateur:rapports': Reports,
  'technicien:planning': dynamic(() => import('./TechPlanningPage')),
};
