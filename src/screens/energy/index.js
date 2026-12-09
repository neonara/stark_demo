// Screens of the « energy » family. Map: '<role>:<path>' → component (code-split with next/dynamic).
import dynamic from 'next/dynamic';

const EnergyAnalysis = dynamic(() => import('./EnergyAnalysis'));
const DataExplorer = dynamic(() => import('./DataExplorer'));

export const screens = {
  'admin:energie': EnergyAnalysis,
  'exploitant:energie': EnergyAnalysis,
  'installateur:energie': EnergyAnalysis,
  'super-admin:energie': dynamic(() => import('./SuperAdminEnergy')),
  'client:energie': dynamic(() => import('./ClientEnergy')),
  'admin:explorateur': DataExplorer,
  'technicien:explorateur': DataExplorer,
};
