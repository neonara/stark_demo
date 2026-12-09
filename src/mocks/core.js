'use client';
// Registers the core slices in the client store. Imported once by <Providers> via '@/mocks'.
import { defineSlice } from './store';
import { ORGS, PEOPLE, SITES } from './data';

export { ORGS, PEOPLE, SITES };
defineSlice('orgs', ORGS);
defineSlice('people', PEOPLE);
defineSlice('sites', SITES);
defineSlice('orgStatusLog', []);           // Super Admin status changes (always with a reason)
defineSlice('notifications', {});          // per role, see mocks/notifications.js
defineSlice('audit', []);                  // append-only audit trail: use logAudit()
defineSlice('prefs', { expert: false, lang: 'fr' });
