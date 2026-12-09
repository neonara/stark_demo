// Screens of the « admin » family (Admin client: dashboard, users, AI of my organisation, my organisation, language + expert-mode specs).
// Plain imports of 'use client' modules (client references): the page is a Server Component and cannot pass a next/dynamic loader down.
// AssistantDrawer.jsx belongs to the « sites » stream and is not registered here.
import Dashboard from './Dashboard';
import Users from './Users';
import AiSettings from './AiSettings';
import Organisation from './Organisation';
import Languages from './Languages';
import ExpertSpec from './ExpertSpec';

export const screens = {
  'admin:': Dashboard,
  'admin:utilisateurs': Users,
  'admin:ia': AiSettings,
  'admin:organisation': Organisation,
  'admin:langues': Languages,
  'admin:mode-expert': ExpertSpec,
};
