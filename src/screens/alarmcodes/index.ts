// Screens of the « alarmcodes » family: ONE component for admin (manage), installateur (manage) and
// exploitant (read-only). The codes belong to the organisation.
import dynamic from 'next/dynamic';

const AlarmCodesPage = dynamic(() => import('./AlarmCodesPage'));

export const screens = {
  'admin:codes-alarme': AlarmCodesPage,
  'exploitant:codes-alarme': AlarmCodesPage,
  'installateur:codes-alarme': AlarmCodesPage,
};
