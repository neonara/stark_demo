# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3211 — 9 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 266/269 éléments présents · 255/266 contrôles fonctionnels · 14 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Super Admin — Configuration IA (W7) | `/v2/super-admin/ia?onglet=configuration` | 18 | 18/18 | 18/18 | 1/1 | 0/0 | 2/67 | ❌ |
| Super Admin — Créer une organisation | `/v2/super-admin/organisations/nouvelle` | 30 | 30/30 | 30/30 | 0/0 | 0/0 | 3/62 | ❌ |
| Super Admin — Fiche organisation + motif | `/v2/super-admin/organisations/cap-bon-energie` | 29 | 29/29 | 26/29 | 0/0 | 0/0 | 3/77 | ❌ |
| Super Admin — Organisations | `/v2/super-admin/organisations` | 48 | 46/48 | 38/46 | 1/1 | 0/0 | 11/106 | ❌ |
| Super Admin — Référentiels codes défauts (P2) | `/v2/super-admin/referentiels?onglet=codes-defauts` | 29 | 29/29 | 29/29 | 1/1 | 0/0 | 5/80 | ❌ |
| Super Admin — Référentiels tarifs STEG (P2) | `/v2/super-admin/referentiels?onglet=tarifs-steg` | 29 | 29/29 | 29/29 | 1/1 | 0/0 | 2/57 | ❌ |
| Super Admin — Sources de mesure | `/v2/super-admin/sources` | 30 | 30/30 | 30/30 | 1/1 | 0/0 | 2/82 | ❌ |
| Super Admin — Sous-traitants (W7) | `/v2/super-admin/ia?onglet=sous-traitants` | 24 | 24/24 | 24/24 | 1/1 | 0/0 | 2/71 | ❌ |
| Super Admin — Tableau de bord plateforme | `/v2/super-admin` | 32 | 31/32 | 31/31 | 1/1 | 1/1 | 3/108 | ❌ |

## Super Admin — Configuration IA (W7)

Route : `/v2/super-admin/ia?onglet=configuration` — état : onglet configuration IA

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| link · Configuration IA <sub>main[IA et conformité W7] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Sous-traitants <sub>main[IA et conformité W7] › div(tablist)</sub> | ✓ | ✓ | ok |
| select · Conservation des conversations <sub>main[IA et conformité W7] › section[Réglages]</sub> | ✓ | ✓ | ok |
| select · « Parler à un humain » envoie vers <sub>main[IA et conformité W7] › section[Réglages]</sub> | ✓ | ✓ | ok |
| select · Langue des réponses <sub>main[IA et conformité W7] › section[Réglages]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Par organisation | 5 | — | — | 4 / 4 |

**Chaînes du design introuvables dans l’app (2/67) :**

- IA et conformité › Configuration IA
- Super Admin – IA et conformité

## Super Admin — Créer une organisation

Route : `/v2/super-admin/organisations/nouvelle`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| input · Raison sociale * <sub>main[Créer une organisation P1] › section[1 Entreprise]</sub> | ✓ | ✓ | ok |
| radio · B2BEntreprise qui installe ou exploite pour ses clients <sub>main[Créer une organisation P1] › section[1 Entreprise] › fi</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| radio · B2CEntreprise qui gère directement des particuliers <sub>main[Créer une organisation P1] › section[1 Entreprise] › fi</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| input · Matricule fiscalFormat attendu : 1234567/A/M/000. <sub>main[Créer une organisation P1] › section[1 Entreprise]</sub> | ✓ | ✓ | ok |
| select · Gouvernorat * <sub>main[Créer une organisation P1] › section[1 Entreprise]</sub> | ✓ | ✓ | ok |
| input · Ville <sub>main[Créer une organisation P1] › section[1 Entreprise]</sub> | ✓ | ✓ | ok |
| input · Nom du contact * <sub>main[Créer une organisation P1] › section[2 Contact principa</sub> | ✓ | ✓ | ok |
| input · E-mail * <sub>main[Créer une organisation P1] › section[2 Contact principa</sub> | ✓ | ✓ | ok |
| input · Téléphone * <sub>main[Créer une organisation P1] › section[2 Contact principa</sub> | ✓ | ✓ | ok |
| input · Prénom * <sub>main[Créer une organisation P1] › section[3 Premier administ</sub> | ✓ | ✓ | ok |
| input · Nom * <sub>main[Créer une organisation P1] › section[3 Premier administ</sub> | ✓ | ✓ | ok |
| input · E-mail *Il recevra une invitation pour activer son compte. <sub>main[Créer une organisation P1] › section[3 Premier administ</sub> | ✓ | ✓ | ok |
| checkbox · Identique au contact principal <sub>main[Créer une organisation P1] › section[3 Premier administ</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| input · Durée de l'essai (jours) *Entre 1 et 60 jours · fin le 22/12/2026 <sub>main[Créer une organisation P1] › section[4 Essai]</sub> | ✓ | ✓ | ok |
| textarea · Note interneVisible uniquement par l'équipe STARK <sub>main[Créer une organisation P1] › section[4 Essai]</sub> | ✓ | ✓ | ok |
| button · Créer et envoyer l'invitation <sub>main[Créer une organisation P1] › section[Récapitulatif]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Annuler <sub>main[Créer une organisation P1] › section[Récapitulatif]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (3/62) :**

- Gestion › Organisations › Créer
- Contact obtenu au salon ENR Tunis.
- Super Admin – Créer une organisation

## Super Admin — Fiche organisation + motif

Route : `/v2/super-admin/organisations/cap-bon-energie`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>header</sub> | ✓ | ✓ | ok (revealed by a click) |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · Prolonger l'essai <sub>main[Cap Bon Énergie] › section[Cap Bon Énergie]</sub> | ✓ | ✓ | ok |
| button · Activer <sub>main[Cap Bon Énergie] › section[Cap Bon Énergie]</sub> | ✓ | ✓ | ok |
| button · Suspendre <sub>main[Cap Bon Énergie] › section[Cap Bon Énergie]</sub> | ✓ | ✓ | ok |
| tab · Aperçu <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| tab · Utilisateurs (12) <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Sites (7) <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| tab · Historique des statuts <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | BROKEN target not clickable |
| tab · Notes internes <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | BROKEN target not clickable |
| link · Modifier <sub>main[Cap Bon Énergie] › section[Informations]</sub> | ✓ | ✓ | BROKEN target not clickable |
| link · Voir l'énergie de cette organisation › <sub>main[Cap Bon Énergie] › section[Usage]</sub> | ✓ | ✓ | ok |
| input · Nombre de jours * <sub>div(dialog)[Prolonger l'essai]</sub> | ✓ | ✓ | ok (revealed by a click) |
| textarea · Motif * Le motif est obligatoire (10 caractères minimum). <sub>div(dialog)[Prolonger l'essai]</sub> | ✓ | ✓ | ok (revealed by a click) |
| checkbox · Informer l'administrateur par e-mail <sub>div(dialog)[Prolonger l'essai]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · Annuler <sub>div(dialog)[Prolonger l'essai]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · Prolonger l'essai <sub>div(dialog)[Prolonger l'essai]</sub> | ✓ | ✓ | ok (revealed by a click) |

**Chaînes du design introuvables dans l’app (3/77) :**

- › Cap Bon Énergie
- Attente
- Super Admin – Fiche organisation

## Super Admin — Organisations

Route : `/v2/super-admin/organisations`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | BROKEN target not clickable |
| disclosure · Exporter ▾ <sub>main[Organisations]</sub> | ✓ | ✓ | BROKEN target not clickable |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Organisations] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Organisations] › div(menu)</sub> | ✓ | **MISSING** | — |
| link · + Créer une organisation <sub>main[Organisations]</sub> | ✓ | ✓ | ok |
| tab · Toutes 28 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | BROKEN target not clickable |
| tab · Essai 6 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | BROKEN target not clickable |
| tab · Actif 18 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | BROKEN target not clickable |
| tab · Lecture seule 3 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | BROKEN target not clickable |
| tab · Suspendu 1 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | BROKEN target not clickable |
| input · Rechercher <sub>main[Organisations]</sub> | ✓ | ✓ | BROKEN page.evaluate: TypeError: Cannot read properties of undefined (reading '24') |
| button · Type : Tous ▾ <sub>main[Organisations]</sub> | ✓ | ✓ | ok |
| button · Gouvernorat ▾ <sub>main[Organisations]</sub> | ✓ | ✓ | ok |
| button · Fin d'essai ▾ <sub>main[Organisations]</sub> | ✓ | ✓ | ok |
| link · Cap Bon Énergie <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Cap Bon Énergie <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| menu-item · Ouvrir la fiche <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Prolonger l'essai <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Renvoyer l'invitation <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Voir le journal d'accès <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Passer en lecture seule <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Suspendre l'organisation <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Sahel Solaire Services <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Sahel Solaire Services <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| link · Bizerte Photovolt <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Bizerte Photovolt <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| link · Tozeur Sun SARL <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Tozeur Sun SARL <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| link · Kairouan PV Services <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Kairouan PV Services <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| link · Djerba Sun Install <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Djerba Sun Install <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| link · Sfax Énergie Solaire <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Sfax Énergie Solaire <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| link · Gabès Énergie Verte <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Gabès Énergie Verte <sub>main[Organisations] › section › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 9 | — | — | 8 / 25 |

**Chaînes du design introuvables dans l’app (11/106) :**

- Gestion › Organisations
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L'export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L'export est inscrit au journal d'audit.
- Essai ↑
- Super Admin – Organisations
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

## Super Admin — Référentiels codes défauts (P2)

Route : `/v2/super-admin/referentiels?onglet=codes-defauts` — état : onglet codes défauts

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · Importer un CSV <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · + Ajouter un code <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| link · Codes défauts onduleurs <sub>main[Référentiels P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Tarifs STEG <sub>main[Référentiels P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| input · Rechercher un code ou un libellé… <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| button · Marque ▾ <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| button · Sévérité ▾ <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| button · Guide client ▾ <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| input · Code * <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |
| input · Marque * <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |
| input · Libellé technique * <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |
| input · Libellé client (mots simples) * <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |
| select · Sévérité * <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |
| button · + Ajouter une étape <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |
| button · Annuler <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |
| button · Enregistrer <sub>main[Référentiels P2] › section[Modifier le code 202]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 9 | — | — | 5 / 5 |

**Chaînes du design introuvables dans l’app (5/80) :**

- Gestion › Référentiels › Codes défauts
- Ne touchez pas à l'installation et éloignez les enfants.
- Notez si l'écran de l'onduleur affiche un voyant rouge.
- Un technicien va être envoyé : vous serez prévenu.
- Super Admin – Référentiels

## Super Admin — Référentiels tarifs STEG (P2)

Route : `/v2/super-admin/referentiels?onglet=tarifs-steg` — état : onglet tarifs STEG

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · + Nouvelle grille tarifaire <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| link · Codes défauts onduleurs <sub>main[Référentiels P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Tarifs STEG <sub>main[Référentiels P2] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Basse tension · résidentiel À venir Effet le 01/01/2027 <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Basse tension · résidentiel En vigueur Effet le 01/01/2026 <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| link · Basse tension · professionnel En vigueur Effet le 01/01/2026 <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| link · Basse tension · résidentiel Archivée Effet le 01/01/2025 <sub>main[Référentiels P2]</sub> | ✓ | ✓ | ok |
| input · Redevance fixe (DT / période) * <sub>main[Référentiels P2] › section[Basse tension · résidentiel </sub> | ✓ | ✓ | ok |
| input · Contributions (DT) * <sub>main[Référentiels P2] › section[Basse tension · résidentiel </sub> | ✓ | ✓ | ok |
| input · TVA (%) * <sub>main[Référentiels P2] › section[Basse tension · résidentiel </sub> | ✓ | ✓ | ok |
| input · Valorisation de l'injection * <sub>main[Référentiels P2] › section[Basse tension · résidentiel </sub> | ✓ | ✓ | ok |
| button · Dupliquer en nouvelle grille <sub>main[Référentiels P2] › section[Basse tension · résidentiel </sub> | ✓ | ✓ | ok |
| button · Enregistrer la grille <sub>main[Référentiels P2] › section[Basse tension · résidentiel </sub> | ✓ | ✓ | ok |
| input · Consommation (kWh) * <sub>main[Référentiels P2] › section[Simuler une facture]</sub> | ✓ | ✓ | ok |
| input · Achat à la STEG (kWh) * <sub>main[Référentiels P2] › section[Simuler une facture]</sub> | ✓ | ✓ | ok |
| input · Injection (kWh) * <sub>main[Référentiels P2] › section[Simuler une facture]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Basse tension · résidentiel · effet le 01/01/2027 | 4 | — | — | 4 / 4 |

**Chaînes du design introuvables dans l’app (2/57) :**

- Gestion › Référentiels › Tarifs STEG
- Super Admin – Référentiels

## Super Admin — Sources de mesure

Route : `/v2/super-admin/sources`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Sources de mesure P1]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Sources de mesure P1] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Sources de mesure P1] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Rechercher un site, un n° de série… <sub>main[Sources de mesure P1]</sub> | ✓ | ✓ | ok |
| button · Organisation : Toutes ▾ <sub>main[Sources de mesure P1]</sub> | ✓ | ✓ | ok |
| button · Type de source ▾ <sub>main[Sources de mesure P1]</sub> | ✓ | ✓ | ok |
| button · Mesure ▾ <sub>main[Sources de mesure P1]</sub> | ✓ | ✓ | ok |
| button · État ▾ <sub>main[Sources de mesure P1]</sub> | ✓ | ✓ | ok |
| link · Ouvrir le site <sub>main[Sources de mesure P1] › section</sub> | ✓ | ✓ | ok |
| link · ∿ Ouvrir dans l'explorateur expert <sub>main[Sources de mesure P1] › section</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Sources de mesure P1] › section › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Sources de mesure P1] › section › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Sources de mesure P1] › section › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Sources de mesure P1] › section › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Sources de mesure P1] › section › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Sources de mesure P1] › section › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Sources de mesure P1] › section › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 5 | — | — | 7 / 27 |

**Chaînes du design introuvables dans l’app (2/82) :**

- Gestion › Sources de mesure
- Super Admin – Sources de mesure

## Super Admin — Sous-traitants (W7)

Route : `/v2/super-admin/ia?onglet=sous-traitants` — état : onglet sous-traitants

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · + Ajouter un sous-traitant <sub>main[IA et conformité W7]</sub> | ✓ | ✓ | ok |
| link · Configuration IA <sub>main[IA et conformité W7] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Sous-traitants <sub>main[IA et conformité W7] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| input · Nom * <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |
| input · Service rendu * <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |
| input · Pays d'hébergement * <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |
| textarea · Garanties prévues *Précisez les garanties du transfert. <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |
| input · Référence auprès de l'autorité de protection des données <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |
| input · Date de revue * <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |
| button · Retirer… <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |
| button · Enregistrer <sub>main[IA et conformité W7] › section[Fournisseur IA · en revu</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 8 | — | — | 4 / 4 |

**Chaînes du design introuvables dans l’app (2/71) :**

- IA et conformité › Sous-traitants
- Super Admin – IA et conformité

## Super Admin — Tableau de bord plateforme

Route : `/v2/super-admin`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Organisations <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sources de mesure <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures estimées <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Référentiels <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support niveau 2 <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA et sous-traitants <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| button · YB Yassine Belhaj Super Admin ▾ <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| input · Rechercher <sub>header</sub> | ✓ | **MISSING** | — |
| button · Toutes les organisations ▾ <sub>header</sub> | ✓ | ✓ | ok |
| button · Notifications, 4 non lues <sub>header</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · 30 derniers jours ▾ <sub>main[Tableau de bord Super Admin]</sub> | ✓ | ✓ | ok |
| link · + Créer une organisation <sub>main[Tableau de bord Super Admin]</sub> | ✓ | ✓ | ok |
| link · Analyser dans Énergie › <sub>main[Tableau de bord Super Admin] › section[Production et co</sub> | ✓ | ✓ | ok |
| link · Essai 6 <sub>main[Tableau de bord Super Admin] › section[Organisations pa</sub> | ✓ | ✓ | ok |
| link · Actif 18 <sub>main[Tableau de bord Super Admin] › section[Organisations pa</sub> | ✓ | ✓ | ok |
| link · Lecture seule 3 <sub>main[Tableau de bord Super Admin] › section[Organisations pa</sub> | ✓ | ✓ | ok |
| link · Suspendu 1 <sub>main[Tableau de bord Super Admin] › section[Organisations pa</sub> | ✓ | ✓ | ok |
| link · Voir tout → <sub>main[Tableau de bord Super Admin] › section[Activité récente</sub> | ✓ | ✓ | ok |
| link · Voir toutes les organisations → <sub>main[Tableau de bord Super Admin] › section[Organisations]</sub> | ✓ | ✓ | ok |
| link · Gérer ▾ <sub>main[Tableau de bord Super Admin] › section[Organisations] ›</sub> | ✓ | ✓ | ok |
| link · Gérer ▾ <sub>main[Tableau de bord Super Admin] › section[Organisations] ›</sub> | ✓ | ✓ | ok |
| link · Gérer ▾ <sub>main[Tableau de bord Super Admin] › section[Organisations] ›</sub> | ✓ | ✓ | ok |
| link · Gérer ▾ <sub>main[Tableau de bord Super Admin] › section[Organisations] ›</sub> | ✓ | ✓ | ok |
| link · Gérer ▾ <sub>main[Tableau de bord Super Admin] › section[Organisations] ›</sub> | ✓ | ✓ | ok |
| link · 11 sites hors ligne dont 2 depuis plus de 24 h › <sub>main[Tableau de bord Super Admin] › section[État de la colle</sub> | ✓ | ✓ | ok |
| link · Voir les essais → <sub>main[Tableau de bord Super Admin] › section[Essais à suivre]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Organisations | 6 | — | — | 5 / 5 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | area | ✓ | — |

**Chaînes du design introuvables dans l’app (3/108) :**

- Rechercher
- Rechercher une organisation, un site…
- Super Admin – Tableau de bord plateforme
