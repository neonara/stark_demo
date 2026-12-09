// Screens of the « bills » family (estimated STEG bills, P2).
// One shared component for the three back-office roles (prop `role`); the client has its own phone screens.
// NB: plain imports of 'use client' modules (client references): the page is a Server Component and cannot
// pass a next/dynamic loader function down to <ScreenHost>.
import EstimatedBills from './EstimatedBills';
import ClientBill from './ClientBill';
import ClientReport from './ClientReport';

export const screens = {
  'admin:factures': EstimatedBills,
  'exploitant:factures': EstimatedBills,
  'super-admin:factures': EstimatedBills,
  'client:facture': ClientBill,
  'client:facture/report': ClientReport,
};
