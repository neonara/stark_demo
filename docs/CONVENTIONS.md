# STARK — Conventions de conversion (pour tous les flux de travail)

Objectif : reproduire **chaque écran et chaque contrôle** du design, sans perte, sur des données fictives.
Ne jamais supprimer ni simplifier un contrôle pour « faire passer » une vérification.

## 0. Où est quoi

| Besoin | Où |
|---|---|
| Fichiers de conception (HTML « bundler ») | `design-export/STARK — Conception design - <stem>.html` |
| Inventaire détaillé de chaque écran (éléments, tableaux, graphiques, états, chaînes) | `docs/inventory.json` (`screens[]`, clé `stem`) et `docs/INVENTORY.md` |
| Carte écran → route/état | `scripts/route-map.mjs` (`ROUTE_MAP`, `urlOf`) |
| Table des routes de l'app | `src/screens/route-table.js` |
| Écrans convertis d'une famille | `src/screens/<famille>/…` + `src/screens/<famille>/index.js` (`export const screens = { '<role>:<path>': dynamic(() => import('./X')) }`) |
| Kit UI | `src/components/ui` (import `@/components/ui`) |
| Coquilles (sidebar/en-tête/onglets du bas) | `src/components/shell` — **ne pas modifier** sans me le signaler |
| Données fictives | `src/mocks/<domaine>.js` (+ `src/mocks/data.js` : ORGS, PEOPLE, SITES) |
| Traductions | `src/locales/{fr,en,ar}/<namespace>.json` |

Pour **voir** un écran du design : rendre le fichier avec Playwright (voir `scripts/lib/extract.mjs`, ou ouvrir le HTML dans Chromium ; attendre `#dc-root *` > 8 éléments).
Pour **lire** son contenu exact : `docs/inventory.json` → `screens.find(s => s.stem === '…')` (`strings`, `elements`, `tables`, `charts`, `stateHits`, `interactions`). Les états cachés (`sc-if`) sont dans `static` / `stateHits` — chacun doit exister dans l'app (état `?etat=…`, onglet, modale, tiroir, toast…).
Le texte des libellés doit être **identique** au design (français, accents, ponctuation, espaces insécables).

## 1. Écrans

* Un écran = un composant client `'use client'` qui reçoit `{ role, params }` et rend **le contenu de `<main>`** (la coquille est déjà là). Pas de `<main>` ni de `<h1>` en double : le `<h1>` est dans `PageHeader`.
* Pages partagées entre rôles (sites, fiche site, tickets, interventions, planning, rapports, support, énergie, historique d'accès, audit, factures estimées) = **UN composant** avec la prop `role` ; les différences de rôle (colonnes, actions, périmètre) sont des `if (role === …)` / une config, jamais une copie.
* Enregistrement : `src/screens/<famille>/index.js` → `'<role>:<path>'` (exactement le `path` de `route-table.js`, ex. `'admin:sites/:siteId'`). Chaque entrée de la table doit avoir un écran.
* Variantes du design = **états** de la même route : `?etat=` (`vide`, `chargement`, `erreur`, `lecture-seule`, …), `?onglet=`, `?vue=`, tiroirs `?assistant=ouvert`. Lire avec `useQueryParam('etat')` (`@/lib/query`). Les états listés dans `states/tabs/views` de la route doivent être gérés ; toute modale/tiroir/menu/toast du design s'ouvre aussi par l'action utilisateur correspondante.
* Fichiers de « spec » du design (système de design, règles) : les rendre comme page de documentation à l'identique (ex. `admin:langues`, `admin:mode-expert`).

## 2. Kit UI (`@/components/ui`)

`Icon, Button (write), Card, CardHeader, KPI, Badge, StatusBadge, Chips, Tabs, Segmented, Modal, Drawer, Field/TextField/TextareaField/SelectField, Toggle, Notice, EmptyState, Skeleton, Num, DropMenu/RowMenu, ExportMenu, FilterSelect, SearchInput, PageHeader, DataTable, TimeChart, AiAnswer/AiBadge/HumanButton, notify, cx`.
Lire l'en-tête de chaque fichier pour son API exacte. Points clés :

* **Boutons** : vrais `<button>` / `<a>`. `<Button write>` = contrôle d'écriture : visible mais désactivé avec l'infobulle « Compte en lecture seule » quand l'organisation est en lecture seule. Tout contrôle d'écriture (créer, modifier, supprimer, valider, inviter, toggle…) doit utiliser `write` / `useWriteProps()` / `write:true` dans les menus.
* **Tableaux** : `DataTable` (tri, pagination, filtre global). Valeur manquante → `null` → « — », **jamais 0**. Actions de ligne via `rowActions` (menu « ⋯ »).
* **Formulaires** : `react-hook-form` + `Field` ; erreurs en **français** (via i18n), `aria-invalid`, focus sur le premier champ en erreur ; soumission → `notify.success(...)` + changement d'état dans le store.
* **Modales / tiroirs** : `Modal` / `Drawer` (Headless UI : Esc, piège de focus, retour du focus).
* **Export** : `ExportMenu` — CSV réel (téléchargement) ; Excel/PDF = toast « préparé par le serveur » (déjà géré). Chaque export est audité.
* **Graphiques** : `TimeChart` (recharts). Données manquantes = trou (`null`), jamais 0 ; un jour manquant n'a pas de barre ; les totaux **excluent** le jour manquant et le disent. Couleurs fixes : Production `#3f65ae`, Consommation `#f6c344`, Autoconsommation `#168760`, Injection `#7f64c5`, Complément STEG `#c3454e` (`SERIES` dans `@/lib/energy`).
* Nombres + unités : `<Num value unit />` ou `<bdi>` (isolation bidi pour l'arabe). Flèches/chevrons directionnels : utiliser les propriétés logiques Tailwind (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`) et `rtl:-scale-x-100` sur les icônes directionnelles.
* Icônes : `Icon` (`@/components/ui`) a un jeu fixe ; pour une icône absente, utilisez `lucide-react` ou ajoutez un fichier `icons.jsx` dans votre dossier de famille (n'éditez pas `Icon.jsx`, partagé).
* Accessibilité : `<label>` réel, `aria-label` sur les boutons-icônes, cibles ≥ 44 px sur mobile (`min-h-touch`), contraste ≥ 4,5:1, focus visible.
* **Tailwind 3.3** : l'échelle d'opacité n'a que 0/5/10/20/25/30/40/50/60/70/75/80/90/95/100. Pour une autre valeur écrire `bg-white/[.15]`. Un pas invalide ne génère *aucun* CSS (piège déjà rencontré).
* Styles : classes du design dans `src/app/globals.css` (`glass`, `glass-dark`, `glass-bar`, `btn*`, `field`, `menu-panel`, `app-dark`, `client-bg`, `tech-bg`). Technicien = verre clair, Client = verre sombre (`tone="dark"` sur les composants du kit). Reproduire les valeurs exactes du design (couleurs, rayons, ombres, espacements) ; ne pas inventer de style.

## 3. Données fictives (`src/mocks`)

* Aucune donnée dans les composants : tout vient de `src/mocks/<domaine>.js` (créez-en un par domaine : `tickets.js`, `bills.js`, `energy.js`, …) et est enregistré avec `defineSlice('<nom>', seed)` ; lecture/écriture avec `useSlice('<nom>')` (voir `src/mocks/store.js`). `resetAll()` rétablit tout.
* **Un module `src/mocks/<domaine>.js` qui appelle `defineSlice` est client-only** : ne pas l'importer depuis du code serveur / `route-table.js`. Les données pures partagées (sans store) vont dans un fichier sans `defineSlice`.
* N'éditez pas `src/mocks/index.js` (plusieurs flux tournent en parallèle) : importez votre module de mocks directement depuis vos écrans (`import '@/mocks/tickets'`), ce qui enregistre la tranche au chargement.
* Personnes fictives uniquement, adresses `@exemple.tn`, aucune vraie URL, clé ou secret. Réutiliser `ORGS`, `PEOPLE`, `SITES` (`@/mocks/data`) et les ids existants : `Cap Bon Énergie`, `Djerba Sun Install`, `Sahel Solaire Services` ; utilisateurs Yassine Belhaj (SA), Sana Ferchichi (admin), Med Trabelsi (exploitant), Anis Bouzid (installateur), Karim Jebali (technicien), Rania Toumi (client, site `dar-kelibia`).
* Date « maintenant » figée : `NOW` / `NOW_ISO` de `@/lib/clock` (lun. 07/12/2026 ~14:47, `Africa/Tunis`). Ne jamais utiliser `new Date()` pour l'affichage. Formats : `@/lib/format` (`fmtDate`, `fmtNum`, `fmtDT` = montants en DT à 3 décimales, `fmtKwh`, `fmtPct`).
* Les actions écrivent dans le store (créer un ticket → il apparaît dans la liste ; valider une facture → son statut change) et appellent `logAudit()` (`@/mocks/audit`) quand c'est une action sensible.

## 4. Session, périmètres, lecture seule

`useRoleCtx()` / `useSession` (`@/lib/session`) → `{ role, user, org, readOnly, canWrite, trialDaysLeft, perimeter }`.

* Périmètres : admin = organisation ; exploitant = sites assignés ; installateur = sites qu'il a installés ; technicien = ses sites dans l'organisation choisie ; client = son site. `sitesInPerimeter()` filtre : **toujours** filtrer les listes avec le périmètre de la session.
* Lecture seule (essai de 15 jours terminé) : contrôles d'écriture visibles mais désactivés, infobulle « Compte en lecture seule ». Seul le Super Admin change le statut d'une organisation, **toujours avec un motif** (champ obligatoire).
* Pas de prix, de plans, ni de paiement en ligne, nulle part.

## 5. Règles métier (valables sur chaque écran)

* Analyse énergétique : **Action → Filtre → Phase** (dans cet ordre).
* Donnée manquante ≠ 0 (courbe : trou ; jour manquant : pas de barre ; totaux : exclusion + mention).
* Facture STEG estimée : `estimateBill()` de `@/lib/bill` (crédit = REPORT validé + injection ; net = max(import − crédit, 0) ; REPORT à transférer = max(crédit − import, 0)) ; montants en DT, 3 décimales ; dates `Africa/Tunis`.
* IA : toute réponse via `<AiAnswer>` (« Généré par IA » + « À vérifier avant toute décision ») ; « Parler à un humain » (`<HumanButton/>`) toujours visible ; l'IA n'exécute aucune action technique ; le client peut refuser l'IA.
* Sécurité : jamais `@influxdata/influxdb-client` ni Flux dans le navigateur ; ne jamais afficher de noms de base/bucket/champ (`pzem_total`, `energy_cumul`, `power_w`…) ; pas de zone de requête libre.
* Aucune bibliothèque hors liste : Tailwind 3.3, recharts, @headlessui/react, @tanstack/react-table, react-hook-form, dayjs, react-hot-toast, i18next/react-i18next, lucide-react.

## 6. i18n (fr / en / ar)

* **Toute** chaîne visible passe par i18next : `const { t } = useTranslation('<ns>')`. Un namespace par famille/écran important (`sites`, `bills`, `tickets`, …) dans `src/locales/{fr,en,ar}/<ns>.json` ; le français = le texte exact du design. **N'éditez pas `common.json`** (partagé) : tout nouveau texte va dans votre namespace. Le namespace `common` (déjà rempli : nav, en-tête, kit, actions, export, table, form, ai, états) sert de repli ; réutiliser ses clés (`t('actions.save', { ns: 'common' })`) plutôt que de dupliquer.
* Écrire les **trois** langues pour chaque clé. Arabe : vraie traduction (pas de FR recopié) ; les unités et sigles techniques (kWh, kWc, MES, MNT, STEG, REPORT…) restent tels quels. Variables `{{x}}` identiques dans les 3 langues ; pluriels via `_one` / `_other` (`_zero` / `_two` / `_few` / `_many` pour l'arabe si utile).
* Après avoir ajouté un fichier de namespace : `npm run locales` (régénère `src/locales/index.js`, idempotent).
* Pas de clé brute à l'écran : le repli français garantit un texte, mais `scripts/i18n-check.mjs` échoue si une clé manque en en/ar.
* Arabe : `dir="rtl"` est posé par l'app ; vos composants doivent rester corrects (propriétés logiques, icônes miroir).
* Tooltips, `aria-label`, `placeholder`, messages d'erreur et toasts passent aussi par i18n.

## 7. Vérifier votre travail (sans écraser les autres)

Plusieurs flux tournent en parallèle sur le même dossier. **Ne lancez jamais `npm run build` ni un serveur sur le port 3100/`.next`.** Utilisez :

```bash
NEXT_DIST_DIR=.next-<votre-flux> npx next dev -p <port-attribué>   # serveur de dev isolé
npx eslint src/screens/<famille> src/mocks <vos fichiers>           # 0 erreur
```

* Ouvrez chaque route/état dans Chromium (Playwright est installé : `node_modules/playwright`), comparez au rendu du design (mêmes sections, mêmes contrôles, mêmes textes), cliquez sur **chaque** contrôle, vérifiez la console (aucune erreur) et l'absence de clés i18n brutes.
* Les URL de test : `/v2/<role>/<path>?etat=…` (locale `fr-FR`, fuseau `Africa/Tunis`, viewport 1440×900 desktop / 390×844 mobile). Arabe : `?lang=ar`.
* Ne modifiez pas les fichiers hors de votre périmètre (famille + ses mocks + ses locales). Besoin d'un changement dans le kit ou les coquilles → faites-le de façon **additive** et rétrocompatible, et signalez-le dans votre rapport.
* Ne committez pas : je committe par rôle.
* Décisions sur un point ambigu (action non claire, divergence du design) : faites l'action évidente et ajoutez une ligne dans `docs/DECISIONS.d/<votre-flux>.md` (`- <écran> — <contrôle> : <ce qui a été fait et pourquoi>`).

## 8. Livrable de chaque flux

Rapport final (court) : écrans convertis (liste route/état), contrôles non triviaux ajoutés, décisions prises, ce qui reste approximatif, fichiers du kit/coquille touchés.

## 9. Parité (à lancer avant de rendre votre rapport)

```bash
node scripts/parity.mjs --base=http://localhost:<votre-port> --only="Sites|Fiche site" --out=PARITY-<flux> --concurrency=2
```

`--only` accepte plusieurs sous-chaînes de nom d'écran séparées par `|` (voir `docs/INVENTORY.md`). Le rapport est écrit dans `docs/PARITY-<flux>.md` (jamais dans `docs/PARITY.md`, réservé à l'exécution globale). Corrigez **chaque** ligne `MISSING` / `BROKEN` et chaque colonne de tableau absente, puis relancez. Libellés : le nom accessible d'un contrôle (aria-label sinon texte) doit être **identique** au design (chiffres ignorés). Chaînes absentes : le texte du design doit exister dans l'app (états cachés inclus : visitez l'état par `?etat=`/onglet/clic). Si un écart est volontaire (ex. donnée réelle remplacée par un exemple fictif), notez-le dans `docs/DECISIONS.d/<flux>.md`. Éléments du header (cloche, langue, compte), de la sidebar et du pied de page : propriété de la coquille, ne pas les modifier.

## 10. RGPD — what the Super Admin may see (revised spec)

STARK staff see a company **only as a record**: name, status, trial dates, contact and platform counts (sites, users, AI calls). Never its users, clients, sites, equipment, energy, tickets, invoices or login history.

- A Super Admin screen (`src/screens/super-admin/**`) may import only `@/mocks/{sa,saAi,saRef,saOrgIds,store,audit}` and read the slices `saOrgs`, `orgStatusLog`, `saAi`, `saSubs`, `saTariffs`, `prefs`. `npm run rgpd` (also run by `prebuild`) enforces it.
- Company pages requested by the Super Admin render `AccessDenied` (« Accès refusé »): see `SA_DENIED` in `src/screens/registry.js`. Never add a Super Admin menu item or route for company data.
- Shared pages he reaches (audit, access history, support niveau 2) must list only STARK staff actions / escalated requests.
- Alarm codes belong to the organisation (`src/mocks/alarmCodes.js`), not to the platform.
