# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3217 — 6 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 145/152 éléments présents · 134/145 contrôles fonctionnels · 18 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Admin client — Historique d’accès | `/v2/admin/acces` | 26 | 24/26 | 24/24 | 1/1 | 0/0 | 2/105 | ❌ |
| Admin client — Journal d’audit | `/v2/admin/audit` | 26 | 24/26 | 24/24 | 1/1 | 0/0 | 2/106 | ❌ |
| Admin client — Tableau de bord entreprise | `/v2/admin` | 29 | 28/29 | 28/28 | 0/0 | 1/1 | 3/128 | ❌ |
| Admin client — Utilisateurs + inviter | `/v2/admin/utilisateurs` | 44 | 44/44 | 33/44 | 1/1 | 0/0 | 3/107 | ❌ |
| Mode expert — composants et règles | `/v2/admin/mode-expert` | 5 | 5/5 | 5/5 | 1/1 | 0/0 | 2/68 | ❌ |
| Super Admin — Journal d’audit | `/v2/super-admin/audit` | 22 | 20/22 | 20/20 | 1/1 | 0/0 | 3/86 | ❌ |

## Admin client — Historique d’accès

Route : `/v2/admin/acces`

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
| disclosure · Exporter ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Historique d’accès] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Historique d’accès] › div(menu)</sub> | ✓ | **MISSING** | — |
| input · Rechercher un utilisateur <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Utilisateur ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Rôle ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Résultat ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · 7 derniers jours ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 6 | — | — | 8 / 8 |

**Chaînes du design introuvables dans l’app (2/105) :**

- Admin client – Historique d'accès
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d'isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammame

## Admin client — Journal d’audit

Route : `/v2/admin/audit`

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
| disclosure · Exporter ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Journal d’audit] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Journal d’audit] › div(menu)</sub> | ✓ | **MISSING** | — |
| input · Rechercher dans le journal <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · Utilisateur ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · Type d'action ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · Objet ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · 30 derniers jours ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 5 | — | — | 8 / 8 |

**Chaînes du design introuvables dans l’app (2/106) :**

- Admin client – Journal d'audit
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d'isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammame

## Admin client — Tableau de bord entreprise

Route : `/v2/admin`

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
| button · SF Sana Ferchichi Admin client ▾ <sub>header</sub> | ✓ | ✓ | ok |
| link · Contacter STARK › <sub>div(status)</sub> | ✓ | ✓ | ok |
| link · Voir tout → <sub>main[Évolution énergétique] › section[Alertes récentes]</sub> | ✓ | ✓ | ok |
| link · ! Données manquantes Villa Hammamet · depuis 11:35 Attention <sub>main[Évolution énergétique] › section[Alertes récentes]</sub> | ✓ | ✓ | ok |
| link · ! Alarme critique onduleur Maison Korba · défaut d'isolement Critique <sub>main[Évolution énergétique] › section[Alertes récentes]</sub> | ✓ | ✓ | ok |
| link · ! Mise en service en cours Kiosque Soliman · mesures partielles Info <sub>main[Évolution énergétique] › section[Alertes récentes]</sub> | ✓ | ✓ | ok |
| link · Voir tous → <sub>main[Évolution énergétique] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · En service Résidence Nabeul Centre 15 kWc · 58,2 kWh <sub>main[Évolution énergétique] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · En défaut Maison Korba 10 kWc · 21,4 kWh <sub>main[Évolution énergétique] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · En service Ferme Grombalia 8 kWc · 30,1 kWh <sub>main[Évolution énergétique] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · ▸ Discuter maintenant <sub>main[Évolution énergétique] › section[Assistant IA P2]</sub> | ✓ | ✓ | ok |
| link · Ouvrir l'assistant | ✓ | **MISSING** | — |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | area | ✓ | — |

**Chaînes du design introuvables dans l’app (3/128) :**

- Ouvrir l'assistant
- Admin client – Tableau de bord entreprise
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d'isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammame

## Admin client — Utilisateurs + inviter

Route : `/v2/admin/utilisateurs`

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
| button · + Inviter un utilisateur <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok |
| button · Tous 12 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Exploitants 1 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok |
| button · Installateurs 2 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok |
| button · Techniciens 3 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok |
| button · Clients 5 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | BROKEN page.evaluate: Execution context was destroyed, most likely because of a navigat |
| button · Invitations 1 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| input · Rechercher un utilisateur <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · — <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · Renvoyer <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · Réactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | BROKEN page.goto: Navigation to "http://localhost:3217/v2/admin/utilisateurs" is interr |
| button · Fermer <sub>aside(dialog)[Inviter un utilisateur]</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Adresse e-mail * <sub>aside(dialog)[Inviter un utilisateur]</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Prénom <sub>aside(dialog)[Inviter un utilisateur]</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Nom <sub>aside(dialog)[Inviter un utilisateur]</sub> | ✓ | ✓ | ok (revealed by a click) |
| radio · Exploitant <sub>aside(dialog)[Inviter un utilisateur] › fieldset[Rôle *]</sub> | ✓ | ✓ | ok (revealed by a click) |
| radio · Installateur <sub>aside(dialog)[Inviter un utilisateur] › fieldset[Rôle *]</sub> | ✓ | ✓ | ok (revealed by a click) |
| radio · Technicien <sub>aside(dialog)[Inviter un utilisateur] › fieldset[Rôle *]</sub> | ✓ | ✓ | ok (revealed by a click) |
| radio · Client <sub>aside(dialog)[Inviter un utilisateur] › fieldset[Rôle *]</sub> | ✓ | ✓ | ok (revealed by a click) |
| select · Rattaché à * <sub>aside(dialog)[Inviter un utilisateur]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · Annuler <sub>aside(dialog)[Inviter un utilisateur]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · Envoyer l'invitation <sub>aside(dialog)[Inviter un utilisateur]</sub> | ✓ | ✓ | ok (revealed by a click) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 6 | — | — | 8 / 8 |

**Chaînes du design introuvables dans l’app (3/107) :**

- Ce technicien travaille déjà pour une autre entreprise. Il recevra une invitation à rejoindre Cap Bon Énergie, sans créer de nouveau compte.
- Admin client – Utilisateurs
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d'isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammame

## Mode expert — composants et règles

Route : `/v2/admin/mode-expert`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| toggle · Activer le mode expert <sub>section[1 · Interrupteur « Mode expert »]</sub> | ✓ | ✓ | ok |
| toggle · Mode expert activé <sub>section[1 · Interrupteur « Mode expert »]</sub> | ✓ | ✓ | ok |
| link · Activer le mode expert <sub>section[2 · Première activation] › div(dialog)[Mode expert]</sub> | ✓ | ✓ | ok |
| textarea · Qu'est-ce qui vous aide ou vous gêne ? <sub>section[2 · Première activation]</sub> | ✓ | ✓ | ok |
| link · ∿ Ouvrir dans l'explorateur <sub>section[4 · Ajouts sur les pages d'énergie]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 5 | — | — | 3 / 3 |

**Chaînes du design introuvables dans l’app (2/68) :**

- Pouvoir comparer deux phases sur la même courbe est très utile.
- Mode expert – composants et règles

## Super Admin — Journal d’audit

Route : `/v2/super-admin/audit`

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
| disclosure · Exporter ▾ <sub>main[Journal d’audit P1]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Journal d’audit P1] › div(menu)</sub> | ✓ | **MISSING** | — |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Journal d’audit P1] › div(menu)</sub> | ✓ | **MISSING** | — |
| input · Rechercher un objet… <sub>main[Journal d’audit P1]</sub> | ✓ | ✓ | ok |
| button · Période : 7 jours ▾ <sub>main[Journal d’audit P1]</sub> | ✓ | ✓ | ok |
| button · Organisation ▾ <sub>main[Journal d’audit P1]</sub> | ✓ | ✓ | ok |
| button · Auteur ▾ <sub>main[Journal d’audit P1]</sub> | ✓ | ✓ | ok |
| button · Catégorie ▾ <sub>main[Journal d’audit P1]</sub> | ✓ | ✓ | ok |
| button · Action ▾ <sub>main[Journal d’audit P1]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 8 | — | — | 6 / 10 |

**Chaînes du design introuvables dans l’app (3/86) :**

- Traçabilité › Journal d'audit
- 1–6 sur 1 248 · l'export est lui-même inscrit au journal
- Super Admin – Journal d'audit
