// Screens of the « logs » family (access history + audit log): ONE component each, prop `role`.
// Plain imports of 'use client' modules (client references): the page is a Server Component and cannot pass a next/dynamic loader down.
import Access from './AccessHistory';
import Audit from './AuditLog';

export const screens = {
  'super-admin:acces': Access,
  'admin:acces': Access,
  'exploitant:acces': Access,
  'super-admin:audit': Audit,
  'admin:audit': Audit,
};
