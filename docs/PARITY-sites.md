# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3212 — 7 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 288/288 éléments présents · 287/288 contrôles fonctionnels · 1 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Admin client – Assistant IA (chatbot) | `/v2/admin/sites?assistant=ouvert` | 44 | 44/44 | 44/44 | 1/1 | 0/0 | 3/154 | ❌ |
| Admin client — Fiche site | `/v2/admin/sites/villa-hammamet` | 41 | 41/41 | 40/41 | 1/1 | 2/2 | 9/182 | ❌ |
| Admin client — Sites, vue carte | `/v2/admin/sites?vue=carte` | 47 | 47/47 | 47/47 | 0/0 | 1/1 | 25/194 | ❌ |
| Admin client — Sites | `/v2/admin/sites` | 50 | 50/50 | 50/50 | 1/1 | 0/0 | 24/194 | ❌ |
| Exploitant — Sites | `/v2/exploitant/sites` | 47 | 47/47 | 47/47 | 1/1 | 0/0 | 32/192 | ❌ |
| Installateur — Sites | `/v2/installateur/sites` | 44 | 44/44 | 44/44 | 1/1 | 0/0 | 35/188 | ❌ |
| Technicien — Sites | `/v2/technicien/sites` | 15 | 15/15 | 15/15 | 0/0 | 1/1 | 1/39 | ❌ |

## Admin client – Assistant IA (chatbot)

Route : `/v2/admin/sites?assistant=ouvert` — état : tiroir Assistant STARK ouvert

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
| link · + Ajouter un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| input · Rechercher un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Statut : Tous ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Client ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Raccordement ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Exploitant ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| link · Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Fermer l'assistant <sub>aside(dialog)[Assistant IA] › header</sub> | ✓ | ✓ | ok |
| link · Parler à un humain <sub>aside(dialog)[Assistant IA]</sub> | ✓ | ✓ | ok |
| link · Ouvrir Villa Hammamet › <sub>aside(dialog)[Assistant IA]</sub> | ✓ | ✓ | ok |
| link · Voir le ticket <sub>aside(dialog)[Assistant IA]</sub> | ✓ | ✓ | ok |
| input · Votre question➤ <sub>aside(dialog)[Assistant IA]</sub> | ✓ | ✓ | ok |
| button · Envoyer <sub>aside(dialog)[Assistant IA]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 9 | — | — | 7 / 7 |

**Chaînes du design introuvables dans l’app (3/154) :**

- Carte · P2
- À vérifier avant toute décision.
- Admin client – Assistant IA

## Admin client — Fiche site

Route : `/v2/admin/sites/villa-hammamet`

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
| link · Sites <sub>header</sub> | ✓ | ✓ | ok (revealed by a click) |
| toggle · Activer le mode expert <sub>header</sub> | ✓ | ✓ | ok |
| button · Langue : Français. Changer de langue <sub>header</sub> | ✓ | ✓ | ok |
| button · Notifications, 3 non lues <sub>header</sub> | ✓ | ✓ | ok |
| button · Modifier <sub>main[Villa Hammamet] › section[Villa Hammamet]</sub> | ✓ | ✓ | ok |
| button · Vérifier les sources <sub>main[Villa Hammamet] › section[Villa Hammamet]</sub> | ✓ | ✓ | ok |
| tab · Aperçu <sub>main[Villa Hammamet] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| tab · Équipements (4) <sub>main[Villa Hammamet] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Sources de mesure (4) <sub>main[Villa Hammamet] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Photos et documents (9) <sub>main[Villa Hammamet] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Historique MES <sub>main[Villa Hammamet] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Famille Gharbi <sub>main[Villa Hammamet] › section[Informations]</sub> | ✓ | ✓ | ok |
| button · Plan <sub>main[Villa Hammamet] › section[Localisation] › div(group)[Ty</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Satellite <sub>main[Villa Hammamet] › section[Localisation] › div(group)[Ty</sub> | ✓ | ✓ | ok |
| button · Zoomer <sub>main[Villa Hammamet] › section[Localisation]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Dézoomer <sub>main[Villa Hammamet] › section[Localisation]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Plein écran <sub>main[Villa Hammamet] › section[Localisation]</sub> | ✓ | ✓ | ok |
| button · Copier <sub>main[Villa Hammamet] › section[Localisation]</sub> | ✓ | ✓ | ok |
| button · Itinéraire <sub>main[Villa Hammamet] › section[Localisation]</sub> | ✓ | ✓ | ok |
| link · Voir tous mes sites <sub>main[Villa Hammamet] › section[Localisation]</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Villa Hammamet] › section[Sources de mesure] › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Villa Hammamet] › section[Sources de mesure] › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Villa Hammamet] › section[Sources de mesure] › table</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Villa Hammamet] › section[Sources de mesure] › table</sub> | ✓ | ✓ | BROKEN page.goto: net::ERR_ABORTED at http://localhost:3212/v2/admin/sites/villa-hammam |
| button · Fermer <sub>aside(dialog)[Résultat de la vérification]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · Relancer <sub>aside(dialog)[Résultat de la vérification]</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Créer un ticket <sub>aside(dialog)[Résultat de la vérification]</sub> | ✓ | ✓ | ok (revealed by a click) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Sources de mesure | 6 | — | — | 4 / 4 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | area | ✓ | — |
| 2 | bar+line | ✓ | — |

**Chaînes du design introuvables dans l’app (9/182) :**

- Admin client – Fiche site Villa Hammamet
- Dernière mesure à
- : retard de plus de 30 min.
- Dernière mesure reçue il y a 4 min.
- Elles restent signalées « Estimées ».
- 100 % des mesures attendues sont présentes.
- Aucun problème détecté
- point à traiter
- Dernière mesure à 10:58 : retard de plus de 30 min.

## Admin client — Sites, vue carte

Route : `/v2/admin/sites?vue=carte` — état : vue carte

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
| button · Liste <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok |
| button · Carte <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Exporter ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · + Ajouter un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| input · Rechercher un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Statut : Tous ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Client ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Raccordement ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Exploitant ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Villa Hammamet, Hors ligne <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok |
| button · Maison Korba, En défaut <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Résidence Nabeul Centre, En service <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok |
| button · Ferme Grombalia, En service <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok |
| button · Dar Kélibia, En service <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok |
| button · Atelier Menzel Temime, En service <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok |
| button · Kiosque Soliman, En mise en service <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok |
| button · Zoomer <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Dézoomer <sub>main[Sites 7] › section</sub> | ✓ | ✓ | ok |
| link · Ouvrir la fiche <sub>main[Sites 7] › aside[Maison Korba] › section[Maison Korba]</sub> | ✓ | ✓ | ok |
| link · Voir l'énergie <sub>main[Sites 7] › aside[Maison Korba] › section[Maison Korba]</sub> | ✓ | ✓ | ok |
| button · Villa Hammamet Hammamet <sub>main[Sites 7] › aside[Maison Korba] › section</sub> | ✓ | ✓ | ok |
| button · Maison Korba Korba <sub>main[Sites 7] › aside[Maison Korba] › section</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Résidence Nabeul Centre Nabeul <sub>main[Sites 7] › aside[Maison Korba] › section</sub> | ✓ | ✓ | ok |
| button · Ferme Grombalia Grombalia <sub>main[Sites 7] › aside[Maison Korba] › section</sub> | ✓ | ✓ | ok |
| button · Dar Kélibia Kélibia <sub>main[Sites 7] › aside[Maison Korba] › section</sub> | ✓ | ✓ | ok |
| button · Atelier Menzel Temime Menzel Temime <sub>main[Sites 7] › aside[Maison Korba] › section</sub> | ✓ | ✓ | ok |
| button · Kiosque Soliman Soliman <sub>main[Sites 7] › aside[Maison Korba] › section</sub> | ✓ | ✓ | ok |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | area | ✓ | — |

**Chaînes du design introuvables dans l’app (25/194) :**

- Admin client – Sites (carte)
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d'audit.
- Enregistrer
- Exploitant · 5 sites suivis · exploitant actuel
- Ines Gharsalli
- Exploitante · 2 sites suivis
- Sahel Maintenance
- Sous-traitant · contrat jusqu'au 31/12/2026
- Prévenir l'exploitant par e-mail
- Les tickets ouverts du site passent au nouvel exploitant.
- Désactiver le site ?
- Le site ne remontera plus d'alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- SiteClientPuissanceRaccordementStatutProduction aujourd'huiDernière mesureDonnéesActions Villa HammametHammamet Famille Gharbi 10 kWc Triphasé Hors ligne 19,8 k
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs 
- Affecter un exploitantMaison Korba · Korba× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelInes GharsalliExploitante · 2 sites suivisSahel Maintenan
- Med TrabelsiExploitant · 5 sites suivis · exploitant actuel
- Med Trabelsi Exploitant · 5 sites suivis · exploitant actuel
- Ines GharsalliExploitante · 2 sites suivis
- Ines Gharsalli Exploitante · 2 sites suivis
- Sahel MaintenanceSous-traitant · contrat jusqu'au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu'au 31/12/2026
- Désactiver le site ?Maison Korba · Korba× Le site ne remontera plus d'alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site p

## Admin client — Sites

Route : `/v2/admin/sites`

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
| button · Liste <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Carte <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · + Ajouter un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| input · Rechercher un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Statut : Tous ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Client ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Raccordement ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Exploitant ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| link · Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| menu-item · Ouvrir la fiche du site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Voir l'énergie <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Tickets du site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Vérifier les sources <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Modifier le site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Affecter un exploitant <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Désactiver le site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 9 | — | — | 7 / 7 |

**Chaînes du design introuvables dans l’app (24/194) :**

- Admin client – Sites
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d'audit.
- Enregistrer
- Exploitant · 5 sites suivis · exploitant actuel
- Ines Gharsalli
- Exploitante · 2 sites suivis
- Sahel Maintenance
- Sous-traitant · contrat jusqu'au 31/12/2026
- Prévenir l'exploitant par e-mail
- Les tickets ouverts du site passent au nouvel exploitant.
- Désactiver le site ?
- Le site ne remontera plus d'alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs 
- Affecter un exploitantMaison Korba · Korba× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelInes GharsalliExploitante · 2 sites suivisSahel Maintenan
- Med TrabelsiExploitant · 5 sites suivis · exploitant actuel
- Med Trabelsi Exploitant · 5 sites suivis · exploitant actuel
- Ines GharsalliExploitante · 2 sites suivis
- Ines Gharsalli Exploitante · 2 sites suivis
- Sahel MaintenanceSous-traitant · contrat jusqu'au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu'au 31/12/2026
- Désactiver le site ?Maison Korba · Korba× Le site ne remontera plus d'alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site p

## Exploitant — Sites

Route : `/v2/exploitant/sites`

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
| button · Liste <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Carte <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Rechercher un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Statut : Tous ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Client ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Raccordement ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Exploitant ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| link · Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| menu-item · Ouvrir la fiche du site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Voir l'énergie <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Tickets du site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Vérifier les sources <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Modifier les informations <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Affecter un technicien <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 9 | — | — | 7 / 7 |

**Chaînes du design introuvables dans l’app (32/192) :**

- Exploitant – Sites
- Modifier le site
- Nom du site
- Puissance installée (kWc)
- Client lié
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d'audit.
- Annuler
- Enregistrer
- Rami Jlassi
- Technicien · 3 interventions cette semaine · affecté actuellement
- Sami Ben Salem
- Technicien · 1 intervention cette semaine
- Sahel Maintenance
- Sous-traitant · contrat jusqu'au 31/12/2026
- Prévenir le technicien par notification
- Le technicien reçoit les nouvelles alarmes de ce site.
- Désactiver le site ?
- Le site ne remontera plus d'alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- Autre
- Désactiver le site
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs 
- Fermer
- Affecter un technicienMaison Korba · Korba× Rami JlassiTechnicien · 3 interventions cette semaine · affecté actuellementSami Ben SalemTechnicien · 1 interventio
- Rami JlassiTechnicien · 3 interventions cette semaine · affecté actuellement
- Rami Jlassi Technicien · 3 interventions cette semaine · affecté actuellement
- Sami Ben SalemTechnicien · 1 intervention cette semaine
- Sami Ben Salem Technicien · 1 intervention cette semaine
- Sahel MaintenanceSous-traitant · contrat jusqu'au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu'au 31/12/2026

## Installateur — Sites

Route : `/v2/installateur/sites`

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
| button · Liste <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Carte <sub>main[Sites 7] › div(group)[Affichage]</sub> | ✓ | ✓ | ok |
| disclosure · Exporter ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Sites 7] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · + Créer un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| input · Rechercher un site <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Statut : Tous ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Client ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Raccordement ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| button · Exploitant ▾ <sub>main[Sites 7]</sub> | ✓ | ✓ | ok |
| link · Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Villa Hammamet <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Maison Korba <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| menu-item · Ouvrir la fiche du site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Voir l'énergie <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Tickets du site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Vérifier les sources <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Modifier le site <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · Demander une intervention <sub>section › table › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Résidence Nabeul Centre <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Ferme Grombalia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Dar Kélibia <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Atelier Menzel Temime <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| link · Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |
| button · Actions pour Kiosque Soliman <sub>main[Sites 7] › section › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 9 | — | — | 7 / 7 |

**Chaînes du design introuvables dans l’app (35/188) :**

- Installateur – Sites
- Nom du site
- Puissance installée (kWc)
- Client lié
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d'audit.
- Annuler
- Enregistrer
- Exploitant · 5 sites suivis · exploitant actuel
- Ines Gharsalli
- Exploitante · 2 sites suivis
- Sahel Maintenance
- Sous-traitant · contrat jusqu'au 31/12/2026
- Prévenir l'exploitant par e-mail
- Les tickets ouverts du site passent au nouvel exploitant.
- Affecter
- Désactiver le site ?
- Le site ne remontera plus d'alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- Autre
- Désactiver le site
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd'hui, 06:00
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd'hui, 06:00
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs 
- Fermer
- Demander une interventionMaison Korba · Korba× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelInes GharsalliExploitante · 2 sites suivisSahel Mainte
- Med TrabelsiExploitant · 5 sites suivis · exploitant actuel
- Med Trabelsi Exploitant · 5 sites suivis · exploitant actuel
- Ines GharsalliExploitante · 2 sites suivis
- Ines Gharsalli Exploitante · 2 sites suivis
- Sahel MaintenanceSous-traitant · contrat jusqu'au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu'au 31/12/2026

## Technicien — Sites

Route : `/v2/technicien/sites`

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered text didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Cap Bon Énergie ▾ <sub>header[Mes sites]</sub> | ✓ | ✓ | ok |
| input · Rechercher un site <sub>main</sub> | ✓ | ✓ | ok |
| button · Itinéraire <sub>main</sub> | ✓ | ✓ | ok |
| button · Fiche du site <sub>main</sub> | ✓ | ✓ | ok |
| button · Itinéraire <sub>main</sub> | ✓ | ✓ | ok |
| button · Fiche du site <sub>main</sub> | ✓ | ✓ | ok |
| button · Itinéraire <sub>main</sub> | ✓ | ✓ | ok |
| button · Fiche du site <sub>main</sub> | ✓ | ✓ | ok |
| button · Itinéraire <sub>main</sub> | ✓ | ✓ | ok |
| button · Fiche du site <sub>main</sub> | ✓ | ✓ | ok |
| link · Aujourd'hui <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · 3 Alarmes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Planning <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Plus <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | area | ✓ | — |

**Chaînes du design introuvables dans l’app (1/39) :**

- Technicien – Sites
