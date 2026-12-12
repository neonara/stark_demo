// Screens of the « support » family. ONE component for the four roles (prop `role`):
// admin · exploitant · installateur (member view) and super-admin (« Support niveau 2 »).
import dynamic from 'next/dynamic';

const SupportPage = dynamic(() => import('./SupportPage'));

export const screens = {
  'admin:support': SupportPage,
  'exploitant:support': SupportPage,
  'installateur:support': SupportPage,
  'super-admin:support': SupportPage,
};
