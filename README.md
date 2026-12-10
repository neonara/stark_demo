# STARK Renewable Energy — application Next.js + PWA

Conversion sans perte du design exporté (82 fichiers HTML, 6 rôles + Login) en **Next.js 16** (App Router, React 19, JavaScript, Turbopack) avec **Tailwind 3.3**, recharts 3, @headlessui/react 2, @tanstack/react-table 8, react-hook-form, dayjs, react-hot-toast, i18next/react-i18next (FR · EN · AR, RTL) et lucide-react — aucune autre bibliothèque UI. Toutes les données sont **fictives** (`src/mocks/`, adresses `@exemple.tn`).

## Lancer

```bash
npm install
npm run dev            # développement (service worker désactivé)
npm run build && npm start   # production (PWA active) → http://localhost:3000
```

Comptes de démonstration (mot de passe `stark-demo`) : voir la liste repliable de `/login`. Chaque rôle est aussi accessible directement par son URL (`/v2/<rôle>`), la connexion simulée n'est pas bloquante.

| Commande | Rôle |
|---|---|
| `npm run lint` | ESLint (0 erreur) |
| `npm run locales` | régénère `src/locales/index.js` après l'ajout d'un fichier de namespace |
| `npm run i18n:check` | chaque clé fr existe en en/ar avec les mêmes variables ; toute clé `t('…')` du code existe |
| `npm run inventory` | régénère `docs/inventory.json` et `docs/INVENTORY.md` à partir des fichiers de conception |
| `npm run parity` | **preuve de parité** design ⇄ app (Playwright) → `docs/PARITY.md` |
| `npm run screenshots` | captures côte à côte design / app → `docs/screens/` (1440×900 et 390×844) |
| `npm run rgpd` | vérifie que le Super Admin n'atteint que les fiches d'organisation, les compteurs de plateforme et les tarifs STEG (lancé avant chaque `build`) |
| `npm run routes` | charge chaque route en FR/EN/AR (HTTP 200, console propre, aucune clé brute, `lang`/`dir`) et vérifie les 404 → `docs/ROUTES.md` |
| `npm run pwa` | installabilité, service worker, page hors-ligne (sur un build de production lancé) |

Les scripts de vérification visent `http://localhost:3100` par défaut (`--base=…`) : `npx next start -p 3100`.

## Architecture

```
src/app/                 layout, manifest.js, sw.js, serwist/[path]/route.js, offline, login, v2/[role]/[[...slug]]
src/components/ui/       kit : Card, KPI, Badge, Chips, Tabs, Modal, Drawer, Field, Toggle, Notice, EmptyState,
                         DropMenu, ExportMenu, DataTable, TimeChart, AiAnswer, …  (styles exacts du design)
src/components/shell/    coque bureau (menu, en-tête, bandeau d'organisation) et coque mobile (onglets du bas)
src/config/roles.js      rôles, menus, onglets
src/screens/             un dossier par famille (sites, tickets, planning, energy, bills, support, logs, …),
                         route-table.js (liste canonique des routes) + registry.js (route → composant)
src/mocks/               données fictives + petit store (tranches, useSyncExternalStore, resetAll)
src/lib/                 session (périmètre, lecture seule), format (dayjs, Africa/Tunis), energy, bill, csv, query
src/locales/{fr,en,ar}/  un namespace par famille d'écrans
scripts/                 inventaire, carte des routes, parité, captures, vérifications
docs/                    INVENTORY, PARITY, DECISIONS, CONVENTIONS, ROUTES, screens/
```

* Routes `/login` et `/v2/[role]/…` avec `generateStaticParams` + `dynamicParams = false` : toute URL inconnue renvoie un **vrai 404**.
* Les écrans partagés entre rôles (sites, fiche site, tickets, interventions, planning, rapports, support, énergie, historique d'accès, audit, factures estimées) sont **un seul composant** avec une prop `role`.
* Les variantes du design sont des **états** de la même route : `?etat=` (vide, chargement, erreur, lecture-seule…), `?onglet=`, `?vue=`, tiroirs `?assistant=ouvert`, `?lang=ar`.
* Périmètres : admin = organisation ; exploitant = sites affectés ; installateur = sites qu'il a installés ; technicien = ses sites dans l'organisation choisie ; client = son site.
* Essai de 15 jours puis **lecture seule** : les contrôles d'écriture restent visibles mais désactivés avec l'infobulle « Compte en lecture seule ». Seul le Super Admin change le statut d'une organisation, toujours avec un motif.
* Données manquantes jamais à zéro (trou dans les courbes, pas de barre, totaux qui les excluent et le disent) ; couleurs de séries fixes ; facture STEG estimée via `src/lib/bill.js` (crédit = REPORT validé + injection ; net = max(import − crédit, 0) ; REPORT à transférer = max(crédit − import, 0) ; DT à 3 décimales).
* IA : toute réponse est enveloppée par `<AiAnswer>` (« Généré par IA », « À vérifier avant toute décision »), « Parler à un humain » est toujours visible, l'IA ne déclenche aucune action technique, le client peut la refuser.
* Sécurité : aucun client Influx/Flux dans le navigateur, aucun nom de base/bucket/champ affiché, aucune zone de requête libre ; ni prix, ni plans, ni paiement en ligne.

## Routes par rôle

### Super Admin — `/v2/super-admin`

> RGPD : le personnel STARK ne voit une entreprise que comme une fiche (nom, statut, essai, contact, compteurs). Toute page « entreprise » (énergie, sites, utilisateurs, tickets, factures, codes alarme…) affiche « Accès refusé ». Voir `docs/DECISIONS.md` §2.

| Route | Écran | États / onglets |
|---|---|---|
| `/v2/super-admin` | Tableau de bord |  |
| `/v2/super-admin/organisations` | Organisations |  |
| `/v2/super-admin/organisations/nouvelle` | Créer une organisation |  |
| `/v2/super-admin/organisations/:orgId` | Fiche organisation |  |
| `/v2/super-admin/referentiels` | Référentiels |  |
| `/v2/super-admin/support` | Support niveau 2 |  |
| `/v2/super-admin/ia` | IA et sous-traitants | ?onglet=configuration|sous-traitants |
| `/v2/super-admin/acces` | Historique d’accès |  |
| `/v2/super-admin/audit` | Journal d’audit |  |

### Admin client — `/v2/admin`

| Route | Écran | États / onglets |
|---|---|---|
| `/v2/admin` | Tableau de bord |  |
| `/v2/admin/energie` | Énergie |  |
| `/v2/admin/sites` | Sites | ?vue=liste|carte |
| `/v2/admin/sites/nouveau` | Créer un site |  |
| `/v2/admin/sites/:siteId` | Fiche site |  |
| `/v2/admin/utilisateurs` | Utilisateurs |  |
| `/v2/admin/tickets` | Tickets et alarmes |  |
| `/v2/admin/interventions` | Interventions |  |
| `/v2/admin/planning` | Planning MES/MNT |  |
| `/v2/admin/factures` | Factures à valider |  |
| `/v2/admin/rapports` | Rapports |  |
| `/v2/admin/support` | Support |  |
| `/v2/admin/codes-alarme` | Codes alarme |  |
| `/v2/admin/ia` | IA de mon organisation |  |
| `/v2/admin/acces` | Historique d’accès |  |
| `/v2/admin/audit` | Journal d’audit |  |
| `/v2/admin/organisation` | Mon organisation |  |
| `/v2/admin/explorateur` | Explorateur de données |  |
| `/v2/admin/mode-expert` | Mode expert |  |
| `/v2/admin/langues` | Langues et sens d’écriture |  |

### Exploitant — `/v2/exploitant`

| Route | Écran | États / onglets |
|---|---|---|
| `/v2/exploitant` | Tableau de bord |  |
| `/v2/exploitant/energie` | Énergie |  |
| `/v2/exploitant/sites` | Sites | ?vue=liste|carte |
| `/v2/exploitant/sites/nouveau` | Créer un site |  |
| `/v2/exploitant/sites/:siteId` | Fiche site |  |
| `/v2/exploitant/equipe` | Mon équipe |  |
| `/v2/exploitant/tickets` | Tickets et alarmes |  |
| `/v2/exploitant/interventions` | Interventions |  |
| `/v2/exploitant/planning` | Planning MES/MNT |  |
| `/v2/exploitant/validation-mes` | Validation MES |  |
| `/v2/exploitant/factures` | Factures à valider |  |
| `/v2/exploitant/controle-donnees` | Contrôle des données |  |
| `/v2/exploitant/rapports` | Rapports |  |
| `/v2/exploitant/acces` | Historique d’accès |  |
| `/v2/exploitant/support` | Support |  |
| `/v2/exploitant/codes-alarme` | Codes alarme |  |

### Installateur — `/v2/installateur`

| Route | Écran | États / onglets |
|---|---|---|
| `/v2/installateur` | Tableau de bord |  |
| `/v2/installateur/clients` | Mes clients |  |
| `/v2/installateur/sites` | Sites | ?vue=liste|carte |
| `/v2/installateur/sites/nouveau` | Créer un site |  |
| `/v2/installateur/sites/:siteId` | Fiche site |  |
| `/v2/installateur/mise-en-service` | Mise en service |  |
| `/v2/installateur/tickets` | Tickets |  |
| `/v2/installateur/planning` | Planning |  |
| `/v2/installateur/energie` | Énergie |  |
| `/v2/installateur/rapports` | Rapports |  |
| `/v2/installateur/support` | Support |  |
| `/v2/installateur/codes-alarme` | Codes alarme |  |

### Technicien (mobile) — `/v2/technicien`

| Route | Écran | États / onglets |
|---|---|---|
| `/v2/technicien` | Aujourd’hui |  |
| `/v2/technicien/alarmes` | Alarmes |  |
| `/v2/technicien/planning` | Planning |  |
| `/v2/technicien/sites` | Sites |  |
| `/v2/technicien/plus` | Plus | ?etat=organisation |
| `/v2/technicien/interventions/:interventionId` | Intervention |  |
| `/v2/technicien/explorateur` | Explorateur de données |  |

### Client (mobile) — `/v2/client`

| Route | Écran | États / onglets |
|---|---|---|
| `/v2/client` | Accueil |  |
| `/v2/client/energie` | Énergie |  |
| `/v2/client/facture` | Facture | ?etat=vide|chargement|erreur|lecture-seule|report-en-attente|comparee |
| `/v2/client/facture/report` | Ajouter un REPORT |  |
| `/v2/client/demandes` | Demandes |  |
| `/v2/client/maintenances` | Maintenances |  |
| `/v2/client/alerte` | Alerte |  |
| `/v2/client/assistant` | Assistant |  |
| `/v2/client/compte` | Compte |  |

## PWA

* `src/app/manifest.js` : « STARK Renewable Energy », `short_name` « STARK », `display: standalone`, `start_url: /login`, couleurs du design, icônes 192 / 512 / 512 maskable générées depuis le logo (`scripts/gen-icons.mjs`), balises iOS (`apple-mobile-web-app-*`, `apple-touch-icon`).
* **Serwist via `@serwist/turbopack` + `serwist`** (https://serwist.pages.dev/docs/next/turbo) : fonctionne tel quel avec Next 16.5 / Turbopack, donc **pas de repli** sur `@serwist/next` + `next build --webpack`. Le service worker est servi par la route `src/app/serwist/[path]/route.js` (`createSerwistRoute`), source dans `src/app/sw.js`, enregistré par `SerwistProvider` + `SwRegister` (échec d'enregistrement ignoré, p. ex. navigation privée).
* Règles de cache (`src/app/sw.js`, personnalisées car le `defaultCache` du paquet met `/api/*` en NetworkFirst) : pré-cache du shell, des polices et des icônes ; **NetworkFirst** pour les pages ; polices/statiques CacheFirst ; **jamais** de cache pour `/api/*` ni pour les requêtes avec `Authorization` (NetworkOnly) ; une réponse `no-store`/`private` n'est jamais mise en cache ; **`/offline`** (page au style du design) est le repli hors connexion.
* Désactivé dans `next dev` (`disable` hors production).
* Invite « Installer l'application » pour les deux applications mobiles (Technicien, Client) : `src/components/shell/InstallPrompt.jsx` (`beforeinstallprompt`, et consigne « Partager → Sur l'écran d'accueil » sur iOS).
* Preuves : `npm run pwa` (manifeste, installabilité via le diagnostic d'installation de Chromium — le même contrôle que Lighthouse —, service worker actif en production, chargement hors ligne depuis le cache, page `/offline` pour une page non visitée, aucun `/api/` en cache) sur `/login`, `/v2/technicien` et `/v2/client`.

## Documents

* `docs/INVENTORY.md` / `inventory.json` — inventaire de chaque écran du design (éléments, tableaux, graphiques, états, chaînes), établi **avant** la conversion.
* `docs/PARITY.md` — un tableau par écran/état (élément · dans le design · dans l'app · fonctionne). Les rapports par flux de travail sont dans `docs/PARITY-*.md`.
* `docs/DECISIONS.md` — décisions et écarts documentés.
* `docs/CONVENTIONS.md` — règles de conversion (kit, mocks, i18n, vérifications).
* `docs/ROUTES.md` — chargement de chaque route en FR/EN/AR, 404.
* `docs/screens/` — captures côte à côte design | application.
