# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3213 — 11 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 257/257 éléments présents · 257/257 contrôles fonctionnels · 0 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Admin client — Interventions | `/v2/admin/interventions` | 23 | 23/23 | 23/23 | 1/1 | 0/0 | 1/93 | ❌ |
| Admin client — Planning MES MNT | `/v2/admin/planning` | 21 | 21/21 | 21/21 | 1/1 | 0/0 | 1/96 | ❌ |
| Admin client — Rapports | `/v2/admin/rapports` | 27 | 27/27 | 27/27 | 2/2 | 0/0 | 1/95 | ❌ |
| Admin client — Tickets et alarmes | `/v2/admin/tickets` | 35 | 35/35 | 35/35 | 1/1 | 0/0 | 1/115 | ❌ |
| Exploitant — Interventions | `/v2/exploitant/interventions` | 22 | 22/22 | 22/22 | 1/1 | 0/0 | 1/92 | ❌ |
| Exploitant — Planning MES MNT | `/v2/exploitant/planning` | 20 | 20/20 | 20/20 | 1/1 | 0/0 | 1/95 | ❌ |
| Exploitant — Rapports | `/v2/exploitant/rapports` | 26 | 26/26 | 26/26 | 2/2 | 0/0 | 1/94 | ❌ |
| Exploitant — Tickets et alarmes (P2) | `/v2/exploitant/tickets` | 21 | 21/21 | 21/21 | 1/1 | 0/0 | 3/85 | ❌ |
| Installateur — Rapports | `/v2/installateur/rapports` | 22 | 22/22 | 22/22 | 2/2 | 0/0 | 5/90 | ❌ |
| Installateur — Tickets | `/v2/installateur/tickets` | 30 | 30/30 | 30/30 | 1/1 | 0/0 | 6/111 | ❌ |
| Technicien — Alarmes et tickets (P2) | `/v2/technicien/alarmes` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/33 | ❌ |

## Admin client — Interventions

Route : `/v2/admin/interventions`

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
| link · À venir (3) <sub>main[Interventions P2] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · En cours (1) <sub>main[Interventions P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Terminées (18) <sub>main[Interventions P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| button · Voir les photos (4) <sub>main[Interventions P2] › section[Rapport d’intervention]</sub> | ✓ | ✓ | ok |
| button · Télécharger le PDF <sub>main[Interventions P2] › section[Rapport d’intervention]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 5 | — | — | 4 / 3 |

**Chaînes du design introuvables dans l’app (1/93) :**

- Admin client – Interventions

## Admin client — Planning MES MNT

Route : `/v2/admin/planning`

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
| button · ‹ Semaine précédente <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |
| button · Aujourd'hui <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |
| button · Semaine suivante › <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| À planifier | 4 | — | — | 2 / 2 |

**Chaînes du design introuvables dans l’app (1/96) :**

- Admin client – Planning MES/MNT

## Admin client — Rapports

Route : `/v2/admin/rapports`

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
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| select · Type <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| select · Sites <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| select · Période <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| checkbox · Envoyer automatiquement chaque mois <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Créer le rapport <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Rapports générés | 4 | — | — | 4 / 4 |
| Envois automatiques | 4 | — | — | 2 / 2 |

**Chaînes du design introuvables dans l’app (1/95) :**

- Admin client – Rapports

## Admin client — Tickets et alarmes

Route : `/v2/admin/tickets`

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
| disclosure · Exporter ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Tickets et alarmes P2] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Tickets et alarmes P2] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · + Signaler un problème <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| link · Ouverts (4) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Non affectés (1) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · En cours (2) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Résolus (12) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Tous <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| input · Rechercher un ticket ou un site <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| button · Site ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| button · Sévérité ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| button · Exploitant ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 6 | — | — | 4 / 7 |

**Chaînes du design introuvables dans l’app (1/115) :**

- Admin client – Tickets et alarmes

## Exploitant — Interventions

Route : `/v2/exploitant/interventions`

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
| link · À venir (3) <sub>main[Interventions P2] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · En cours (1) <sub>main[Interventions P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Terminées (18) <sub>main[Interventions P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| button · Voir les photos (4) <sub>main[Interventions P2] › section[Rapport d’intervention]</sub> | ✓ | ✓ | ok |
| button · Télécharger le PDF <sub>main[Interventions P2] › section[Rapport d’intervention]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 5 | — | — | 4 / 3 |

**Chaînes du design introuvables dans l’app (1/92) :**

- Exploitant – Interventions

## Exploitant — Planning MES MNT

Route : `/v2/exploitant/planning`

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
| button · ‹ Semaine précédente <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |
| button · Aujourd'hui <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |
| button · Semaine suivante › <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| À planifier | 4 | — | — | 2 / 2 |

**Chaînes du design introuvables dans l’app (1/95) :**

- Exploitant – Planning MES/MNT

## Exploitant — Rapports

Route : `/v2/exploitant/rapports`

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
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| select · Type <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| select · Sites <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| select · Période <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| checkbox · Envoyer automatiquement chaque mois <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Créer le rapport <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Rapports générés | 4 | — | — | 4 / 4 |
| Envois automatiques | 4 | — | — | 2 / 2 |

**Chaînes du design introuvables dans l’app (1/94) :**

- Exploitant – Rapports

## Exploitant — Tickets et alarmes (P2)

Route : `/v2/exploitant/tickets`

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
| button · Notifications, 5 non lues <sub>header</sub> | ✓ | ✓ | ok |
| button · MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ <sub>header</sub> | ✓ | ✓ | ok |
| button · + Ouvrir un ticket <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| select · Affecter à * <sub>main[Tickets et alarmes P2] › aside[Défaut d'isolement ondul</sub> | ✓ | ✓ | ok |
| textarea · Note pour le technicien <sub>main[Tickets et alarmes P2] › aside[Défaut d'isolement ondul</sub> | ✓ | ✓ | ok |
| button · Affecter le ticket <sub>main[Tickets et alarmes P2] › aside[Défaut d'isolement ondul</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 6 | — | — | 5 / 7 |

**Chaînes du design introuvables dans l’app (3/85) :**

- Sévérité ↓
- Prévoir le mégohmmètre.
- Exploitant – Tickets et alarmes

## Installateur — Rapports

Route : `/v2/installateur/rapports`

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
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| link · Télécharger <sub>main[Rapports P2] › section[Rapports générés] › table</sub> | ✓ | ✓ | ok |
| select · Type <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| select · Sites <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| select · Période <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |
| checkbox · Envoyer automatiquement chaque mois <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Créer le rapport <sub>main[Rapports P2] › section[Créer un rapport]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Rapports générés | 4 | — | — | 4 / 4 |
| Envois automatiques | 4 | — | — | 2 / 2 |

**Chaînes du design introuvables dans l’app (5/90) :**

- Installateur – Rapports
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd'hui, 06:00
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd'hui, 06:00

## Installateur — Tickets

Route : `/v2/installateur/tickets`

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
| disclosure · Exporter ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Tickets et alarmes P2] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Tickets et alarmes P2] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · + Signaler un problème <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| link · Ouverts (4) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Non affectés (1) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · En cours (2) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Résolus (12) <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Tous <sub>main[Tickets et alarmes P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| input · Rechercher un ticket ou un site <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| button · Site ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| button · Sévérité ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| button · Exploitant ▾ <sub>main[Tickets et alarmes P2]</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |
| link · Ouvrir › <sub>main[Tickets et alarmes P2] › section › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 6 | — | — | 4 / 7 |

**Chaînes du design introuvables dans l’app (6/111) :**

- Cap Bon Énergie › Tickets et alarmes
- Installateur – Tickets et alarmes
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd'hui, 06:00
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd'hui, 06:00

## Technicien — Alarmes et tickets (P2)

Route : `/v2/technicien/alarmes`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Cap Bon Énergie ▾ <sub>header[Alarmes et tickets P2]</sub> | ✓ | ✓ | ok |
| link · ! CRITIQUE il y a 2 h 14 Défaut d'isolement onduleur Maison Korba · code 202 TK-2026-1042  <sub>main</sub> | ✓ | ✓ | ok |
| link · ! MAJEURE il y a 3 h 12 Site hors ligne Villa Hammamet · 4 sources TK-2026-1043 · Affectée <sub>main</sub> | ✓ | ✓ | ok |
| link · ! MAJEURE il y a 1 j 2 h Tension réseau élevée Ferme Grombalia · code 117 TK-2026-1038 · E <sub>main</sub> | ✓ | ✓ | ok |
| link · ! MINEURE il y a 3 j Valeurs estimées répétées Dar Kélibia · PZEM-004T TK-2026-1031 · En a <sub>main</sub> | ✓ | ✓ | ok |
| link · Aujourd'hui <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · 3 Alarmes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Planning <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Plus <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/33) :**

- Technicien – Alarmes et tickets
