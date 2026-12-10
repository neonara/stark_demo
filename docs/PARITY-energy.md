# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3214 — 7 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 140/148 éléments présents · 139/140 contrôles fonctionnels · 9 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Admin client — Énergie | `/v2/admin/energie` | 25 | 23/25 | 23/23 | 1/1 | 1/1 | 2/146 | ❌ |
| Client — Mon énergie (3 étapes) | `/v2/client/energie` | 16 | 16/16 | 16/16 | 0/0 | 0/0 | 5/53 | ❌ |
| Exploitant — Énergie | `/v2/exploitant/energie` | 24 | 22/24 | 22/22 | 1/1 | 1/1 | 2/145 | ❌ |
| Installateur — Énergie | `/v2/installateur/energie` | 20 | 18/20 | 18/18 | 1/1 | 1/1 | 6/141 | ❌ |
| Mode expert — Explorateur de données (Admin client) | `/v2/admin/explorateur` | 31 | 29/31 | 29/29 | 0/0 | 1/1 | 3/121 | ❌ |
| Mode expert — Explorateur mobile (Technicien) | `/v2/technicien/explorateur` | 3 | 3/3 | 3/3 | 0/0 | 1/1 | 3/23 | ❌ |
| Super Admin — Énergie (Bilan) | `/v2/super-admin/energie` | 29 | 29/29 | 28/29 | 0/0 | 0/0 | 7/95 | ❌ |

## Admin client — Énergie

Route : `/v2/admin/energie`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Utilisateurs <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Tickets et alarmes <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Interventions <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Planning MES/MNT <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures à valider <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Rapports <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA de mon organisation <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Mon organisation <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · Notifications, 3 non lues <sub>header</sub> | ✓ | ✓ | ok |
| link · Contacter STARK › <sub>div(status)</sub> | ✓ | ✓ | ok |
| select · Sites <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| select · Période <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| select · Pas de temps <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Énergie] › section[Par site]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | **MISSING** | — |
| link · Villa Hammamet <sub>main[Énergie] › section[Par site] › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Par site | 7 | — | — | 7 / 7 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | bar | ✓ | — |

**Chaînes du design introuvables dans l’app (2/146) :**

- Admin client – Énergie
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d'isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammame

## Client — Mon énergie (3 étapes)

Route : `/v2/client/energie`

> Erreurs console : A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:  - A server/client bran

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Production <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Consommation <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Utilisé chez vous <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Envoyé au réseau <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Acheté à la STEG <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Bilan <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Facture estimée <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Qualité des données <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Semaine précédente <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| button · Semaine suivante <sub>main[Mon énergie] › section</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (5/53) :**

- 02/12 · produit 21,6 kWh · consommé 10,9 kWh · estimées
- 03/12 · produit 22,0 kWh · consommé 11,2 kWh · estimées
- 06/12 · produit 21,4 kWh · consommé 10,2 kWh · estimées
- Client – Mon énergie
- 2px dashed #ffe39a

## Exploitant — Énergie

Route : `/v2/exploitant/energie`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Mon équipe <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Tickets et alarmes <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Interventions <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Planning MES/MNT <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Validation MES <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures à valider <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Contrôle des données <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Rapports <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · Notifications, 3 non lues <sub>header</sub> | ✓ | ✓ | ok |
| link · Contacter STARK › <sub>div(status)</sub> | ✓ | ✓ | ok |
| select · Sites <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| select · Période <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| select · Pas de temps <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Énergie] › section[Par site]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | **MISSING** | — |
| link · Villa Hammamet <sub>main[Énergie] › section[Par site] › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Par site | 7 | — | — | 7 / 7 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | bar | ✓ | — |

**Chaînes du design introuvables dans l’app (2/145) :**

- Exploitant – Énergie
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d'isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammame

## Installateur — Énergie

Route : `/v2/installateur/energie`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Mes clients <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Mise en service <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Tickets <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Planning <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Rapports <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · Notifications, 3 non lues <sub>header</sub> | ✓ | ✓ | ok |
| link · Contacter STARK › <sub>div(status)</sub> | ✓ | ✓ | ok |
| select · Sites <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| select · Période <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| select · Pas de temps <sub>main[Énergie] › section</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Énergie] › section[Par site]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | **MISSING** | — |
| link · Villa Hammamet <sub>main[Énergie] › section[Par site] › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Par site | 7 | — | — | 7 / 7 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | bar | ✓ | — |

**Chaînes du design introuvables dans l’app (6/141) :**

- Installateur – Énergie
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd'hui, 06:00
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d'isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammame
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd'hui, 06:00

## Mode expert — Explorateur de données (Admin client)

Route : `/v2/admin/explorateur`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Tableau de bord <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Utilisateurs <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Tickets et alarmes <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Interventions <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Planning MES/MNT <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Factures à valider <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Rapports <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Support <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · IA de mon organisation <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Historique d'accès <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Journal d'audit <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Mon organisation <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| link · Explorateur de données β <sub>nav[Menu principal]</sub> | ✓ | ✓ | ok |
| toggle · Mode expert activé. Revenir au mode simple <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| link · Donner mon avis sur la bêta | ✓ | ✓ | ok |
| checkbox · Puissance ACkW <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok |
| checkbox · Énergie du jourkWh <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok (disabled as designed) |
| checkbox · Énergie totalekWh <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok (disabled as designed) |
| checkbox · Puissance activekW <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok |
| checkbox · Énergie cumuléekWh <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok (disabled as designed) |
| checkbox · TensionV <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok |
| checkbox · CourantA <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok (disabled as designed) |
| checkbox · FréquenceHz <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok (disabled as designed) |
| checkbox · Facteur de puissancecos φ <sub>main[Explorateur de données BÊTA] › aside[Construire la vue]</sub> | ✓ | ✓ | ok (disabled as designed) |
| link · Tableau <sub>main[Explorateur de données BÊTA]</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Explorateur de données BÊTA]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Explorateur de données BÊTA] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Explorateur de données BÊTA] › div(menu)</sub> | ✓ | **MISSING** | — |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | line | ✓ | — |

**Chaînes du design introuvables dans l’app (3/121) :**

- 1 min ▾
- 6 courbes au maximum
- Admin client – Explorateur de données

## Mode expert — Explorateur mobile (Technicien)

Route : `/v2/technicien/explorateur`

> Erreurs console : A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:  - A server/client bran

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| checkbox · Puissance AC · OnduleurkW <sub>section(dialog)[Construire la vue]</sub> | ✓ | ✓ | ok |
| checkbox · Puissance active · CompteurkW <sub>section(dialog)[Construire la vue]</sub> | ✓ | ✓ | ok |
| checkbox · Tension · CompteurV <sub>section(dialog)[Construire la vue]</sub> | ✓ | ✓ | ok |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | line | ✓ | — |

**Chaînes du design introuvables dans l’app (3/23) :**

- ━ Puissance AC · Onduleur
- Tension · Phase 1
- Technicien – Explorateur de données (mobile)

## Super Admin — Énergie (Bilan)

Route : `/v2/super-admin/energie`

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
| disclosure · Exporter ▾ <sub>main[Analyse énergétique]</sub> | ✓ | ✓ | ok |
| menu-item · XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site <sub>main[Analyse énergétique] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSV CSV Données brutes, séparateur « ; » <sub>main[Analyse énergétique] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · PDF PDF Version imprimable <sub>main[Analyse énergétique] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · Production <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · Consommation <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · Autoconsommation <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · Injection <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · Complément STEG <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · Bilan <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Facture estimée P2 <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · Qualité des données <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| link · Réinitialiser <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · ‹ Période précédente <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| button · Période suivante › <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Comment sont calculées ces valeurs ? <sub>main[Analyse énergétique]</sub> | ✓ | ✓ | BROKEN target not clickable |

**Chaînes du design introuvables dans l’app (7/95) :**

- Plateforme › Énergie
- Pour chaque site et chaque quart d'heure : Autoconsommation = la plus petite valeur entre production et consommation · Injection = surplus de production · Compl
- Super Admin – Énergie
- repeating-linear-gradient(45deg,#e3e8f1 0 3px,#fff 3px 6px)
- XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site
- CSVCSVDonnées brutes, séparateur « ; »
- PDFPDFVersion imprimable
