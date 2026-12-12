// Single source of truth: design file (stem) → app route + state.
//   route : path in the Next app (without query)
//   query : query string that selects a STATE / TAB / VIEW of that route ("" = default)
//   shared: family key when the page is ONE component shared by several roles (role prop)
//   kind  : screen (real page) | spec (design-system board)
// Variant screens (empty, read-only, waiting, map view…) are STATES of one route,
// never separate pages. States are reached with ?etat=…, tabs with ?onglet=…, views with ?vue=…
// (also reachable through the UI: tabs / segmented controls / the "États" menu in the account menu).

const sa = '/v2/super-admin', ad = '/v2/admin', ex = '/v2/exploitant', ins = '/v2/installateur', te = '/v2/technicien', cl = '/v2/client';

/** One design screen (or added page) → where it lives in the app. */
export interface RouteEntry {
  role: string;
  route: string;
  query?: string;
  state?: string;
  shared?: string;
  kind?: 'screen' | 'spec';
  /** reason the design screen was removed on purpose (e.g. 'rgpd') */
  removed?: string;
}

export const ROUTE_MAP: Record<string, RouteEntry> = {
  // ───────────── Commun ─────────────
  'Commun — Connexion': { role: 'commun', route: '/login', query: 'etat=erreur', state: 'erreur d’identifiants (design)' },
  'Commun — Connexion · mobile 390': { role: 'commun', route: '/login', query: 'etat=suspendu', state: 'mobile 390 px · accès suspendu' },

  // ───────────── Super Admin ─────────────
  'Super Admin — Tableau de bord plateforme': { role: 'super-admin', route: sa },
  'Super Admin — Énergie (Bilan)': { role: 'super-admin', route: `${sa}/energie`, shared: 'energy', removed: 'rgpd' },
  'Super Admin — Organisations': { role: 'super-admin', route: `${sa}/organisations` },
  'Super Admin — Créer une organisation': { role: 'super-admin', route: `${sa}/organisations/nouvelle` },
  'Super Admin — Fiche organisation + motif': { role: 'super-admin', route: `${sa}/organisations/cap-bon-energie` },
  'Super Admin — Sources de mesure': { role: 'super-admin', route: `${sa}/sources`, removed: 'rgpd' },
  'Super Admin — Factures estimées': { role: 'super-admin', route: `${sa}/factures`, shared: 'estimated-bills', removed: 'rgpd' },
  'Super Admin — Référentiels codes défauts (P2)': { role: 'super-admin', route: `${sa}/referentiels`, query: 'onglet=codes-defauts', state: 'onglet codes défauts', removed: 'rgpd' },
  'Super Admin — Référentiels tarifs STEG (P2)': { role: 'super-admin', route: `${sa}/referentiels`, query: 'onglet=tarifs-steg', state: 'onglet tarifs STEG' },
  'Super Admin — Support niveau 2 (P2)': { role: 'super-admin', route: `${sa}/support`, shared: 'support' },
  'Super Admin — Configuration IA (W7)': { role: 'super-admin', route: `${sa}/ia`, query: 'onglet=configuration', state: 'onglet configuration IA' },
  'Super Admin — Sous-traitants (W7)': { role: 'super-admin', route: `${sa}/ia`, query: 'onglet=sous-traitants', state: 'onglet sous-traitants' },
  'Super Admin — Historique d’accès': { role: 'super-admin', route: `${sa}/acces`, shared: 'access-history' },
  'Super Admin — Journal d’audit': { role: 'super-admin', route: `${sa}/audit`, shared: 'audit' },

  // ───────────── Admin client ─────────────
  'Admin client — Tableau de bord entreprise': { role: 'admin', route: ad },
  'Admin client — Énergie': { role: 'admin', route: `${ad}/energie`, shared: 'energy' },
  'Admin client — Sites': { role: 'admin', route: `${ad}/sites`, shared: 'sites' },
  'Admin client — Sites, vue carte': { role: 'admin', route: `${ad}/sites`, query: 'vue=carte', state: 'vue carte', shared: 'sites' },
  'Admin client — Fiche site': { role: 'admin', route: `${ad}/sites/villa-hammamet`, shared: 'site-file' },
  'Admin client — Utilisateurs + inviter': { role: 'admin', route: `${ad}/utilisateurs` },
  'Admin client — Tickets et alarmes': { role: 'admin', route: `${ad}/tickets`, shared: 'tickets' },
  'Admin client — Interventions': { role: 'admin', route: `${ad}/interventions`, shared: 'interventions' },
  'Admin client — Planning MES MNT': { role: 'admin', route: `${ad}/planning`, shared: 'planning' },
  'Admin client — Factures à valider': { role: 'admin', route: `${ad}/factures`, shared: 'estimated-bills' },
  'Admin client — Rapports': { role: 'admin', route: `${ad}/rapports`, shared: 'reports' },
  'Admin client – Support': { role: 'admin', route: `${ad}/support`, shared: 'support' },
  'Admin client — IA de mon organisation': { role: 'admin', route: `${ad}/ia` },
  // the chatbot is a DRAWER over the page (design shows it open over Sites): a global state, not a page
  'Admin client – Assistant IA (chatbot)': { role: 'admin', route: `${ad}/sites`, query: 'assistant=ouvert', state: 'tiroir Assistant STARK ouvert', shared: 'assistant-drawer' },
  'Admin client — Historique d’accès': { role: 'admin', route: `${ad}/acces`, shared: 'access-history' },
  'Admin client — Journal d’audit': { role: 'admin', route: `${ad}/audit`, shared: 'audit' },
  'Admin client — Mon organisation': { role: 'admin', route: `${ad}/organisation` },
  'Mode expert — Explorateur de données (Admin client)': { role: 'admin', route: `${ad}/explorateur`, shared: 'expert-explorer' },
  'Mode expert — composants et règles': { role: 'admin', route: `${ad}/mode-expert`, kind: 'spec' },
  'Langues et RTL — règles + aperçu arabe': { role: 'admin', route: `${ad}/langues`, kind: 'spec' },

  // ───────────── Exploitant ─────────────
  'Exploitant — Tableau de bord': { role: 'exploitant', route: ex },
  'Exploitant — Énergie': { role: 'exploitant', route: `${ex}/energie`, shared: 'energy' },
  'Exploitant — Sites': { role: 'exploitant', route: `${ex}/sites`, shared: 'sites' },
  'Exploitant — Mon équipe + inviter un technicien': { role: 'exploitant', route: `${ex}/equipe`, query: 'etat=inviter', state: 'modale « Inviter un technicien » ouverte' },
  'Exploitant — Tickets et alarmes (P2)': { role: 'exploitant', route: `${ex}/tickets`, shared: 'tickets' },
  'Exploitant — Interventions': { role: 'exploitant', route: `${ex}/interventions`, shared: 'interventions' },
  'Exploitant — Planning MES MNT': { role: 'exploitant', route: `${ex}/planning`, shared: 'planning' },
  'Exploitant — Validation MES': { role: 'exploitant', route: `${ex}/validation-mes` },
  'Exploitant — Factures à valider': { role: 'exploitant', route: `${ex}/factures`, shared: 'estimated-bills' },
  'Exploitant — Contrôle des données': { role: 'exploitant', route: `${ex}/controle-donnees` },
  'Exploitant — Rapports': { role: 'exploitant', route: `${ex}/rapports`, shared: 'reports' },
  'Exploitant — Historique d’accès': { role: 'exploitant', route: `${ex}/acces`, shared: 'access-history' },
  'Exploitant – Support': { role: 'exploitant', route: `${ex}/support`, shared: 'support' },

  // ───────────── Installateur ─────────────
  'Installateur — Tableau de bord': { role: 'installateur', route: ins },
  'Installateur — Mes clients + créer un accès': { role: 'installateur', route: `${ins}/clients`, query: 'etat=creer-acces', state: 'tiroir « Créer un accès client » ouvert (e-mail invalide)' },
  'Installateur — Sites': { role: 'installateur', route: `${ins}/sites`, shared: 'sites' },
  'Installateur — Créer un site (équipements)': { role: 'installateur', route: `${ins}/sites/nouveau`, query: 'etape=3', state: 'étape Équipements (n° de série du compteur manquant)' },
  'Installateur — Mise en service (P2)': { role: 'installateur', route: `${ins}/mise-en-service` },
  'Installateur — Tickets': { role: 'installateur', route: `${ins}/tickets`, shared: 'tickets' },
  'Installateur — Planning': { role: 'installateur', route: `${ins}/planning`, shared: 'planning' },
  'Installateur — Énergie': { role: 'installateur', route: `${ins}/energie`, shared: 'energy' },
  'Installateur — Rapports': { role: 'installateur', route: `${ins}/rapports`, shared: 'reports' },
  'Installateur – Support': { role: 'installateur', route: `${ins}/support`, query: 'etat=creer-acces', state: 'tiroir « Créer un accès client » ouvert (rendu du design)', shared: 'support' },

  // ───────────── Technicien (téléphone) ─────────────
  'Technicien — Mes tâches du jour': { role: 'technicien', route: te },
  'Technicien — Alarmes et tickets (P2)': { role: 'technicien', route: `${te}/alarmes`, shared: 'tickets' },
  'Technicien — Planning': { role: 'technicien', route: `${te}/planning`, shared: 'planning' },
  'Technicien — Sites': { role: 'technicien', route: `${te}/sites`, shared: 'sites' },
  'Technicien — Plus': { role: 'technicien', route: `${te}/plus` },
  "Technicien — Changer d'organisation": { role: 'technicien', route: `${te}/plus`, query: 'etat=organisation', state: 'sélecteur d’organisation ouvert' },
  'Technicien — Intervention (P2, écran complet)': { role: 'technicien', route: `${te}/interventions/int-2041`, shared: 'interventions' },
  'Mode expert — Explorateur mobile (Technicien)': { role: 'technicien', route: `${te}/explorateur`, shared: 'expert-explorer' },

  // ───────────── Client final (téléphone) ─────────────
  'Client — Accueil': { role: 'client', route: cl },
  'Client — Accueil en arabe (RTL)': { role: 'client', route: cl, query: 'lang=ar', state: 'langue arabe (RTL)' },
  'Client — Mon énergie (3 étapes)': { role: 'client', route: `${cl}/energie`, shared: 'energy' },
  'Client — Ma facture STEG estimée (P2)': { role: 'client', route: `${cl}/facture`, shared: 'estimated-bills' },
  'Client — Ma facture STEG, période comparée à la facture réelle': { role: 'client', route: `${cl}/facture`, query: 'etat=comparee', state: 'période comparée à la facture réelle' },
  'Client — Facture, REPORT en attente de validation + confirmation': { role: 'client', route: `${cl}/facture`, query: 'etat=report-en-attente', state: 'REPORT en attente + confirmation' },
  'Client — Facture, compte en lecture seule': { role: 'client', route: `${cl}/facture`, query: 'etat=lecture-seule', state: 'compte en lecture seule' },
  'Client — Facture, première fois (vide)': { role: 'client', route: `${cl}/facture`, query: 'etat=vide', state: 'première fois (vide)' },
  'Client — Facture, chargement et erreur': { role: 'client', route: `${cl}/facture`, query: 'etat=chargement', state: 'chargement puis erreur' },
  'Client — Ajouter un REPORT': { role: 'client', route: `${cl}/facture/report` },
  'Client — Mes demandes (P2)': { role: 'client', route: `${cl}/demandes` },
  'Client — Maintenances (P2)': { role: 'client', route: `${cl}/maintenances` },
  'Client — Alerte avec guide (P2)': { role: 'client', route: `${cl}/alerte` },
  'Client — Assistant IA (P2)': { role: 'client', route: `${cl}/assistant` },
  'Client — Mon compte et mes données (W7)': { role: 'client', route: `${cl}/compte` },
};

// Screens of the design removed on purpose (RGPD: STARK staff never sees a company's data) — see docs/DECISIONS.md.
export const REMOVED = Object.keys(ROUTE_MAP).filter((k) => ROUTE_MAP[k].removed);
// Pages added after the design export (revised specification): they have no design counterpart.
export const ADDED: Record<string, RouteEntry> = {
  'Ajout — Codes alarme (Admin client)': { role: 'admin', route: '/v2/admin/codes-alarme' },
  'Ajout — Codes alarme (Exploitant, lecture seule)': { role: 'exploitant', route: '/v2/exploitant/codes-alarme' },
  'Ajout — Créer un site (Admin client)': { role: 'admin', route: '/v2/admin/sites/nouveau' },
  'Ajout — Créer un site (Exploitant)': { role: 'exploitant', route: '/v2/exploitant/sites/nouveau' },
  'Ajout — Codes alarme (Installateur)': { role: 'installateur', route: '/v2/installateur/codes-alarme' },
};
Object.assign(ROUTE_MAP, ADDED);

/** URL of a screen (route + optional query). `null` for a screen removed by the RGPD decision. */
export const urlOf = (stem: string) => {
  const m = ROUTE_MAP[stem];
  if (!m || m.removed) return null;
  return m.query ? `${m.route}?${m.query}` : m.route;
};
