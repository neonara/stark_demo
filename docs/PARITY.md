# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3100 — 82 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 2343/2351 éléments présents · 2343/2343 contrôles fonctionnels · 8 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Admin client – Assistant IA (chatbot) | `/v2/admin/sites?assistant=ouvert` | 44 | 44/44 | 44/44 | 1/1 | 0/0 | 3/154 | ❌ |
| Admin client – Support | `/v2/admin/support` | 34 | 34/34 | 34/34 | 1/1 | 0/0 | 5/123 | ❌ |
| Admin client — Factures à valider | `/v2/admin/factures` | 172 | 172/172 | 172/172 | 1/1 | 0/0 | 25/288 | ❌ |
| Admin client — Fiche site | `/v2/admin/sites/villa-hammamet` | 41 | 41/41 | 41/41 | 1/1 | 2/2 | 6/182 | ❌ |
| Admin client — Historique d’accès | `/v2/admin/acces` | 26 | 26/26 | 26/26 | 1/1 | 0/0 | 1/105 | ❌ |
| Admin client — IA de mon organisation | `/v2/admin/ia` | 19 | 19/19 | 19/19 | 0/0 | 0/0 | 1/96 | ❌ |
| Admin client — Interventions | `/v2/admin/interventions` | 23 | 23/23 | 23/23 | 1/1 | 0/0 | 1/93 | ❌ |
| Admin client — Journal d’audit | `/v2/admin/audit` | 26 | 26/26 | 26/26 | 1/1 | 0/0 | 1/106 | ❌ |
| Admin client — Mon organisation | `/v2/admin/organisation` | 20 | 20/20 | 20/20 | 0/0 | 0/0 | 1/83 | ❌ |
| Admin client — Planning MES MNT | `/v2/admin/planning` | 21 | 21/21 | 21/21 | 1/1 | 0/0 | 1/96 | ❌ |
| Admin client — Rapports | `/v2/admin/rapports` | 27 | 27/27 | 27/27 | 2/2 | 0/0 | 1/95 | ❌ |
| Admin client — Sites, vue carte | `/v2/admin/sites?vue=carte` | 47 | 47/47 | 47/47 | 0/0 | 1/1 | 25/194 | ❌ |
| Admin client — Sites | `/v2/admin/sites` | 50 | 50/50 | 50/50 | 1/1 | 0/0 | 24/194 | ❌ |
| Admin client — Tableau de bord entreprise | `/v2/admin` | 29 | 29/29 | 29/29 | 0/0 | 1/1 | 1/128 | ❌ |
| Admin client — Tickets et alarmes | `/v2/admin/tickets` | 35 | 35/35 | 35/35 | 1/1 | 0/0 | 1/115 | ❌ |
| Admin client — Utilisateurs + inviter | `/v2/admin/utilisateurs` | 44 | 44/44 | 44/44 | 1/1 | 0/0 | 1/107 | ❌ |
| Admin client — Énergie | `/v2/admin/energie` | 25 | 25/25 | 25/25 | 1/1 | 1/1 | 1/146 | ❌ |
| Client — Accueil en arabe (RTL) | `/v2/client?lang=ar` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/31 | ❌ |
| Client — Accueil | `/v2/client` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/29 | ❌ |
| Client — Ajouter un REPORT | `/v2/client/facture/report` | 8 | 8/8 | 8/8 | 0/0 | 0/0 | 1/22 | ❌ |
| Client — Alerte avec guide (P2) | `/v2/client/alerte` | 3 | 3/3 | 3/3 | 0/0 | 0/0 | 3/20 | ❌ |
| Client — Assistant IA (P2) | `/v2/client/assistant` | 5 | 5/5 | 5/5 | 0/0 | 0/0 | 3/21 | ❌ |
| Client — Facture, REPORT en attente de validation + confirmation | `/v2/client/facture?etat=report-en-attente` | 14 | 14/14 | 14/14 | 0/0 | 0/0 | 6/131 | ❌ |
| Client — Facture, chargement et erreur | `/v2/client/facture?etat=chargement` | 14 | 6/14 | 6/6 | 0/0 | 0/0 | 5/19 | ❌ |
| Client — Facture, compte en lecture seule | `/v2/client/facture?etat=lecture-seule` | 15 | 15/15 | 15/15 | 0/0 | 0/0 | 6/128 | ❌ |
| Client — Facture, première fois (vide) | `/v2/client/facture?etat=vide` | 7 | 7/7 | 7/7 | 0/0 | 0/0 | 1/30 | ❌ |
| Client — Ma facture STEG estimée (P2) | `/v2/client/facture` | 15 | 15/15 | 15/15 | 0/0 | 0/0 | 6/124 | ❌ |
| Client — Ma facture STEG, période comparée à la facture réelle | `/v2/client/facture?etat=comparee` | 13 | 13/13 | 13/13 | 0/0 | 0/0 | 6/124 | ❌ |
| Client — Maintenances (P2) | `/v2/client/maintenances` | 11 | 11/11 | 11/11 | 0/0 | 0/0 | 1/26 | ❌ |
| Client — Mes demandes (P2) | `/v2/client/demandes` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/29 | ❌ |
| Client — Mon compte et mes données (W7) | `/v2/client/compte` | 13 | 13/13 | 13/13 | 0/0 | 0/0 | 1/26 | ❌ |
| Client — Mon énergie (3 étapes) | `/v2/client/energie` | 16 | 16/16 | 16/16 | 0/0 | 0/0 | 2/53 | ❌ |
| Commun — Connexion · mobile 390 | `/login?etat=suspendu` | 5 | 5/5 | 5/5 | 0/0 | 0/0 | 2/10 | ❌ |
| Commun — Connexion | `/login?etat=erreur` | 9 | 9/9 | 9/9 | 0/0 | 0/0 | 0/45 | ✅ |
| Exploitant – Support | `/v2/exploitant/support` | 33 | 33/33 | 33/33 | 1/1 | 0/0 | 4/94 | ❌ |
| Exploitant — Contrôle des données | `/v2/exploitant/controle-donnees` | 27 | 27/27 | 27/27 | 2/2 | 0/0 | 11/124 | ❌ |
| Exploitant — Factures à valider | `/v2/exploitant/factures` | 170 | 170/170 | 170/170 | 1/1 | 0/0 | 26/276 | ❌ |
| Exploitant — Historique d’accès | `/v2/exploitant/acces` | 25 | 25/25 | 25/25 | 1/1 | 0/0 | 1/96 | ❌ |
| Exploitant — Interventions | `/v2/exploitant/interventions` | 22 | 22/22 | 22/22 | 1/1 | 0/0 | 1/92 | ❌ |
| Exploitant — Mon équipe + inviter un technicien | `/v2/exploitant/equipe?etat=inviter` | 32 | 32/32 | 32/32 | 0/0 | 0/0 | 1/59 | ❌ |
| Exploitant — Planning MES MNT | `/v2/exploitant/planning` | 20 | 20/20 | 20/20 | 1/1 | 0/0 | 1/95 | ❌ |
| Exploitant — Rapports | `/v2/exploitant/rapports` | 26 | 26/26 | 26/26 | 2/2 | 0/0 | 1/94 | ❌ |
| Exploitant — Sites | `/v2/exploitant/sites` | 47 | 47/47 | 47/47 | 1/1 | 0/0 | 32/192 | ❌ |
| Exploitant — Tableau de bord | `/v2/exploitant` | 31 | 31/31 | 31/31 | 0/0 | 0/0 | 1/90 | ❌ |
| Exploitant — Tickets et alarmes (P2) | `/v2/exploitant/tickets` | 21 | 21/21 | 21/21 | 1/1 | 0/0 | 3/85 | ❌ |
| Exploitant — Validation MES | `/v2/exploitant/validation-mes` | 20 | 20/20 | 20/20 | 1/1 | 0/0 | 1/96 | ❌ |
| Exploitant — Énergie | `/v2/exploitant/energie` | 24 | 24/24 | 24/24 | 1/1 | 1/1 | 1/145 | ❌ |
| Installateur – Support | `/v2/installateur/support?etat=creer-acces` | 40 | 40/40 | 40/40 | 1/1 | 0/0 | 3/99 | ❌ |
| Installateur — Créer un site (équipements) | `/v2/installateur/sites/nouveau?etape=3` | 30 | 30/30 | 30/30 | 0/0 | 0/0 | 7/68 | ❌ |
| Installateur — Mes clients + créer un accès | `/v2/installateur/clients?etat=creer-acces` | 31 | 31/31 | 31/31 | 1/1 | 0/0 | 1/65 | ❌ |
| Installateur — Mise en service (P2) | `/v2/installateur/mise-en-service` | 19 | 19/19 | 19/19 | 0/0 | 0/0 | 2/73 | ❌ |
| Installateur — Planning | `/v2/installateur/planning` | 17 | 17/17 | 17/17 | 1/1 | 0/0 | 7/113 | ❌ |
| Installateur — Rapports | `/v2/installateur/rapports` | 22 | 22/22 | 22/22 | 2/2 | 0/0 | 5/90 | ❌ |
| Installateur — Sites | `/v2/installateur/sites` | 44 | 44/44 | 44/44 | 1/1 | 0/0 | 35/188 | ❌ |
| Installateur — Tableau de bord | `/v2/installateur` | 29 | 29/29 | 29/29 | 0/0 | 0/0 | 1/73 | ❌ |
| Installateur — Tickets | `/v2/installateur/tickets` | 30 | 30/30 | 30/30 | 1/1 | 0/0 | 6/111 | ❌ |
| Installateur — Énergie | `/v2/installateur/energie` | 20 | 20/20 | 20/20 | 1/1 | 1/1 | 5/141 | ❌ |
| Langues et RTL — règles + aperçu arabe | `/v2/admin/langues` | 4 | 4/4 | 4/4 | 0/0 | 0/0 | 0/47 | ✅ |
| Mode expert — Explorateur de données (Admin client) | `/v2/admin/explorateur` | 31 | 31/31 | 31/31 | 0/0 | 1/1 | 3/121 | ❌ |
| Mode expert — Explorateur mobile (Technicien) | `/v2/technicien/explorateur` | 3 | 3/3 | 3/3 | 0/0 | 1/1 | 3/23 | ❌ |
| Mode expert — composants et règles | `/v2/admin/mode-expert` | 5 | 5/5 | 5/5 | 1/1 | 0/0 | 2/68 | ❌ |
| Super Admin — Configuration IA (W7) | `/v2/super-admin/ia?onglet=configuration` | 18 | 18/18 | 18/18 | 1/1 | 0/0 | 2/67 | ❌ |
| Super Admin — Créer une organisation | `/v2/super-admin/organisations/nouvelle` | 30 | 30/30 | 30/30 | 0/0 | 0/0 | 3/62 | ❌ |
| Super Admin — Factures estimées | `/v2/super-admin/factures` | 217 | 217/217 | 217/217 | 1/1 | 0/0 | 25/229 | ❌ |
| Super Admin — Fiche organisation + motif | `/v2/super-admin/organisations/cap-bon-energie` | 29 | 29/29 | 29/29 | 0/0 | 0/0 | 3/77 | ❌ |
| Super Admin — Historique d’accès | `/v2/super-admin/acces` | 21 | 21/21 | 21/21 | 1/1 | 0/0 | 3/83 | ❌ |
| Super Admin — Journal d’audit | `/v2/super-admin/audit` | 22 | 22/22 | 22/22 | 1/1 | 0/0 | 3/86 | ❌ |
| Super Admin — Organisations | `/v2/super-admin/organisations` | 48 | 48/48 | 48/48 | 1/1 | 0/0 | 4/106 | ❌ |
| Super Admin — Référentiels codes défauts (P2) | `/v2/super-admin/referentiels?onglet=codes-defauts` | 29 | 29/29 | 29/29 | 1/1 | 0/0 | 5/80 | ❌ |
| Super Admin — Référentiels tarifs STEG (P2) | `/v2/super-admin/referentiels?onglet=tarifs-steg` | 29 | 29/29 | 29/29 | 1/1 | 0/0 | 2/57 | ❌ |
| Super Admin — Sources de mesure | `/v2/super-admin/sources` | 30 | 30/30 | 30/30 | 1/1 | 0/0 | 2/82 | ❌ |
| Super Admin — Sous-traitants (W7) | `/v2/super-admin/ia?onglet=sous-traitants` | 24 | 24/24 | 24/24 | 1/1 | 0/0 | 2/71 | ❌ |
| Super Admin — Support niveau 2 (P2) | `/v2/super-admin/support` | 22 | 22/22 | 22/22 | 1/1 | 0/0 | 1/86 | ❌ |
| Super Admin — Tableau de bord plateforme | `/v2/super-admin` | 32 | 32/32 | 32/32 | 1/1 | 1/1 | 1/108 | ❌ |
| Super Admin — Énergie (Bilan) | `/v2/super-admin/energie` | 29 | 29/29 | 29/29 | 0/0 | 0/0 | 3/95 | ❌ |
| Technicien — Alarmes et tickets (P2) | `/v2/technicien/alarmes` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/33 | ❌ |
| Technicien — Changer d'organisation | `/v2/technicien/plus?etat=organisation` | 14 | 14/14 | 14/14 | 0/0 | 0/0 | 3/31 | ❌ |
| Technicien — Intervention (P2, écran complet) | `/v2/technicien/interventions/int-2041` | 14 | 14/14 | 14/14 | 0/0 | 0/0 | 2/37 | ❌ |
| Technicien — Mes tâches du jour | `/v2/technicien` | 9 | 9/9 | 9/9 | 0/0 | 0/0 | 1/27 | ❌ |
| Technicien — Planning | `/v2/technicien/planning` | 8 | 8/8 | 8/8 | 0/0 | 0/0 | 1/44 | ❌ |
| Technicien — Plus | `/v2/technicien/plus` | 17 | 17/17 | 17/17 | 0/0 | 0/0 | 1/36 | ❌ |
| Technicien — Sites | `/v2/technicien/sites` | 15 | 15/15 | 15/15 | 0/0 | 1/1 | 1/39 | ❌ |

## Admin client – Assistant IA (chatbot)

Route : `/v2/admin/sites?assistant=ouvert` — état : tiroir Assistant STARK ouvert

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

## Admin client – Support

Route : `/v2/admin/support`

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
| link · Aller aux tickets › <sub>main[Support P2]</sub> | ✓ | ✓ | ok |
| button · Démarrer la discussion <sub>main[Support P2] › section[Parler à un humain]</sub> | ✓ | ✓ | ok |
| link · + Nouvelle demande <sub>main[Support P2] › section[Écrire une demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Poser une question › <sub>main[Support P2] › section[Assistant IA]</sub> | ✓ | ✓ | ok |
| input · RépondreEnvoyer <sub>main[Support P2] › section[Prolonger l’essai gratuit de 15 j</sub> | ✓ | ✓ | ok |
| button · Envoyer <sub>main[Support P2] › section[Prolonger l’essai gratuit de 15 j</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| select · Catégorie <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| select · Site concerné (facultatif) <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| input · Objet <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| textarea · Description <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| button · + Ajouter une capture d'écran <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Annuler <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Envoyer la demande <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| disclosure · Pourquoi certaines valeurs affichent « Données manquantes » ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Que se passe-t-il à la fin des 15 jours d'essai ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · L'assistant IA peut-il agir à ma place ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Mes demandes | 3 | — | — | 3 / 3 |

**Chaînes du design introuvables dans l’app (5/123) :**

- Ferme Menzel Temime
- Atelier Nabeul
- Résidence Kélibia
- Copie envoyée à h.ayari@exemple.tn
- Admin client – Support

## Admin client — Factures à valider

Route : `/v2/admin/factures`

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
| button · Toutes 8 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · À valider 3 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| button · Données manquantes 2 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| button · Validées 3 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 10,255 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 10,255 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 68,184 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 68,184 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 25,651 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 25,651 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/07/2026 – 31/08/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/05/2026 – 30/06/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| button · Fermer <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| disclosure · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026 <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · ✓ Valider ce REPORT <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · Refuser… <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · ⊘ Rejeter <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · ✓ Valider l'estimation <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Factures estimées à valider | 7 | — | — | 8 / 8 |

**Chaînes du design introuvables dans l’app (25/288) :**

- Période ↓
- Facture du 01/09 au 31/10/2026
- Facture du 01/07 au 31/08/2026
- Facture du 01/05 au 30/06/2026
- Admin client – Factures à valider
- Aucune estimation pour ce filtre
- Essayez « Toutes » pour revoir toute la liste.
- Motif du rejet (obligatoire)
- Écrivez le motif du rejet.
- Annuler
- Confirmer le rejet
- Atelier Sud
- Atelier Kairouan Sud
- Kairouan
- Kairouan PV Services
- Société Sfax Nord
- Centre commercial Sfax Nord
- Sfax
- Djerba Sun Install
- vous, à l'instant
- Validé à l'instant · remplace la version 1 (58 kWh)
- 10px 12px
- 1px solid #f3d7a6
- REPORT validé · Rania Toumi, 61 kWh
- Estimation validée ·

## Admin client — Fiche site

Route : `/v2/admin/sites/villa-hammamet`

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
| button · Vérifier <sub>main[Villa Hammamet] › section[Sources de mesure] › table</sub> | ✓ | ✓ | ok |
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

**Chaînes du design introuvables dans l’app (6/182) :**

- Admin client – Fiche site Villa Hammamet
- Dernière mesure reçue il y a 4 min.
- Elles restent signalées « Estimées ».
- 100 % des mesures attendues sont présentes.
- Aucun problème détecté
- point à traiter

## Admin client — Historique d’accès

Route : `/v2/admin/acces`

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
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Historique d’accès] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Historique d’accès] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Rechercher un utilisateur <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Utilisateur ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Rôle ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Résultat ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · 7 derniers jours ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 6 | — | — | 8 / 8 |

**Chaînes du design introuvables dans l’app (1/105) :**

- Admin client – Historique d'accès

## Admin client — IA de mon organisation

Route : `/v2/admin/ia`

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
| button · Voir les conversations récentes <sub>main[IA de mon organisation W7] › section</sub> | ✓ | ✓ | ok |

_10 éléments décoratifs sans libellé non comparés._

**Chaînes du design introuvables dans l’app (1/96) :**

- Admin client – IA de mon organisation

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

## Admin client — Journal d’audit

Route : `/v2/admin/audit`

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
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Journal d’audit] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Journal d’audit] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Rechercher dans le journal <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · Utilisateur ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · Type d'action ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · Objet ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |
| button · 30 derniers jours ▾ <sub>main[Journal d’audit]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 5 | — | — | 8 / 8 |

**Chaînes du design introuvables dans l’app (1/106) :**

- Admin client – Journal d'audit

## Admin client — Mon organisation

Route : `/v2/admin/organisation`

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
| link · Écrire à STARK <sub>main[Votre essai se termine demain, le 08/12/2026] › section</sub> | ✓ | ✓ | ok |
| link · +216 71 000 000 <sub>main[Votre essai se termine demain, le 08/12/2026] › section</sub> | ✓ | ✓ | ok |
| button · + Ajouter un site <sub>main[Votre essai se termine demain, le 08/12/2026] › section</sub> | ✓ | ✓ | ok (disabled as designed) |

**Chaînes du design introuvables dans l’app (1/83) :**

- Admin client – Mon organisation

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

## Admin client — Sites, vue carte

Route : `/v2/admin/sites?vue=carte` — état : vue carte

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

## Admin client — Tableau de bord entreprise

Route : `/v2/admin`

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
| link · Ouvrir l'assistant | ✓ | ✓ | ok |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | area | ✓ | — |

**Chaînes du design introuvables dans l’app (1/128) :**

- Admin client – Tableau de bord entreprise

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

## Admin client — Utilisateurs + inviter

Route : `/v2/admin/utilisateurs`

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
| button · Clients 5 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok |
| button · Invitations 1 <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok |
| input · Rechercher un utilisateur <sub>main[Utilisateurs 12]</sub> | ✓ | ✓ | ok |
| link · — <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
| link · Renvoyer <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
| link · Réactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
| link · Désactiver <sub>main[Utilisateurs 12] › section › table</sub> | ✓ | ✓ | ok |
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

**Chaînes du design introuvables dans l’app (1/107) :**

- Admin client – Utilisateurs

## Admin client — Énergie

Route : `/v2/admin/energie`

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
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Villa Hammamet <sub>main[Énergie] › section[Par site] › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Par site | 7 | — | — | 7 / 7 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | bar | ✓ | — |

**Chaînes du design introuvables dans l’app (1/146) :**

- Admin client – Énergie

## Client — Accueil en arabe (RTL)

Route : `/v2/client?lang=ar` — état : langue arabe (RTL)

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · دار قليبية · منشأتان ▾ <sub>main[منشأتك تعمل بشكل جيد]</sub> | ✓ | ✓ | ok |
| link · الإشعارات، إشعار جديد <sub>main[منشأتك تعمل بشكل جيد]</sub> | ✓ | ✓ | ok |
| link · فاتورة الستاغ التقديرية · نوفمبر–ديسمبر 92,300 د.ت −122,300 د.ت بفضل الشمس ‹ <sub>main[منشأتك تعمل بشكل جيد]</sub> | ✓ | ✓ | ok |
| link · الصيانة القادمة الأربعاء 14/04/2027 <sub>main[منشأتك تعمل بشكل جيد]</sub> | ✓ | ✓ | ok |
| link · المساعد | ✓ | ✓ | ok |
| link · الرئيسية <sub>nav[التنقل]</sub> | ✓ | ✓ | ok |
| link · الطاقة <sub>nav[التنقل]</sub> | ✓ | ✓ | ok |
| link · الفاتورة <sub>nav[التنقل]</sub> | ✓ | ✓ | ok |
| link · الطلبات <sub>nav[التنقل]</sub> | ✓ | ✓ | ok |
| link · الحساب <sub>nav[التنقل]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/31) :**

- العميل – الرئيسية

## Client — Accueil

Route : `/v2/client`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Dar Kélibia · 2 installations ▾ <sub>main[Votre installation fonctionne bien]</sub> | ✓ | ✓ | ok |
| link · Notifications, 1 nouvelle <sub>main[Votre installation fonctionne bien]</sub> | ✓ | ✓ | ok |
| link · Facture STEG estimée · nov.–déc. 92,300 DT −122,300 DT grâce au soleil › <sub>main[Votre installation fonctionne bien]</sub> | ✓ | ✓ | ok |
| link · Prochain entretien Mercredi 14/04/2027 <sub>main[Votre installation fonctionne bien]</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/29) :**

- Client – Accueil

## Client — Ajouter un REPORT

Route : `/v2/client/facture/report`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Fermer <sub>div(dialog)[Ajouter un REPORT]</sub> | ✓ | ✓ | ok |
| input · Valeur du REPORT (kWh) <sub>div(dialog)[Ajouter un REPORT]</sub> | ✓ | ✓ | ok |
| input · Début de la période <sub>div(dialog)[Ajouter un REPORT]</sub> | ✓ | ✓ | ok |
| input · Fin de la périodeCe champ est obligatoire. <sub>div(dialog)[Ajouter un REPORT]</sub> | ✓ | ✓ | ok |
| input · Numéro de facture <sub>div(dialog)[Ajouter un REPORT] › fieldset[RECOMMANDÉ]</sub> | ✓ | ✓ | ok |
| input · Date d'émission <sub>div(dialog)[Ajouter un REPORT] › fieldset[RECOMMANDÉ]</sub> | ✓ | ✓ | ok |
| link · Annuler <sub>div(dialog)[Ajouter un REPORT]</sub> | ✓ | ✓ | ok |
| button · Enregistrer <sub>div(dialog)[Ajouter un REPORT]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

**Chaînes du design introuvables dans l’app (1/22) :**

- Client – Ajouter un REPORT

## Client — Alerte avec guide (P2)

Route : `/v2/client/alerte`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · ‹ Accueil <sub>main[Votre installation produit moins que d'habitude]</sub> | ✓ | ✓ | ok |
| button · Problème résolu <sub>main[Votre installation produit moins que d'habitude]</sub> | ✓ | ✓ | ok |
| button · J'ai besoin d'un technicien <sub>main[Votre installation produit moins que d'habitude]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (3/20) :**

- ✦ Généré par IA
- À vérifier avant toute décision. Ne touchez jamais aux câbles ni à l'onduleur ouvert.
- Client – Alerte avec guide

## Client — Assistant IA (P2)

Route : `/v2/client/assistant`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Retour <sub>header</sub> | ✓ | ✓ | ok |
| link · Parler à un humain | ✓ | ✓ | ok |
| link · Voir ma facture estimée › <sub>main</sub> | ✓ | ✓ | ok |
| input · Votre question➤ | ✓ | ✓ | ok |
| button · Envoyer | ✓ | ✓ | ok (no visible effect, as designed) |

**Chaînes du design introuvables dans l’app (3/21) :**

- ✦ Généré par IA
- À vérifier avant toute décision.
- Client – Assistant

## Client — Facture, REPORT en attente de validation + confirmation

Route : `/v2/client/facture?etat=report-en-attente` — état : REPORT en attente + confirmation

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Période précédente <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok |
| button · Période suivante <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Détail du calcul ▾ <sub>main[Ma facture STEG]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · + Ajouter <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok |
| link · Demander à l'assistant <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| link · Parler à un humain <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| input · Montant TTC de la factureDT <sub>main[Ma facture STEG] › section[Ma facture réelle]</sub> | ✓ | ✓ | ok |
| button · Enregistrer et comparer <sub>main[Ma facture STEG] › section[Ma facture réelle]</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (6/131) :**

- Facture du 01/09 au 31/10/2026
- Facture du 01/07 au 31/08/2026
- Facture du 01/05 au 30/06/2026
- Client – Ma facture STEG (REPORT en attente)
- Le détail n'est pas calculé : il manque des mesures sur cette période.
- Sans mesure du 14/09 au 16/09/2026

## Client — Facture, chargement et erreur

Route : `/v2/client/facture?etat=chargement` — état : chargement puis erreur

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| button · Réessayer <sub>main[Ma facture STEG] › section(alert)[Impossible d’afficher</sub> | ✓ | **MISSING** | — |
| link · Parler à un humain <sub>main[Ma facture STEG] › section(alert)[Impossible d’afficher</sub> | ✓ | **MISSING** | — |
| link · Assistant | ✓ | **MISSING** | — |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | **MISSING** | — |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | **MISSING** | — |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | **MISSING** | — |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | **MISSING** | — |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | **MISSING** | — |

**Chaînes du design introuvables dans l’app (5/19) :**

- Impossible d'afficher votre estimation
- Le service ne répond pas pour le moment. Vos données ne sont pas perdues.
- Réessayer
- Code de l'erreur : EST-503 · à donner au support si besoin
- Client – Ma facture STEG (chargement et erreur)

## Client — Facture, compte en lecture seule

Route : `/v2/client/facture?etat=lecture-seule` — état : compte en lecture seule

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Contacter le support <sub>main[Ma facture STEG] › div(status)</sub> | ✓ | ✓ | ok |
| button · Période précédente <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok |
| button · Période suivante <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Détail du calcul ▾ <sub>main[Ma facture STEG]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Ajouter <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Demander à l'assistant <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| link · Parler à un humain <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| input · Montant TTC de la factureDT <sub>main[Ma facture STEG] › section[Ma facture réelle]</sub> | ✓ | ✓ | ok |
| button · Enregistrer et comparer <sub>main[Ma facture STEG] › section[Ma facture réelle]</sub> | ✓ | ✓ | ok (disabled as designed) |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (6/128) :**

- Facture du 01/09 au 31/10/2026
- Facture du 01/07 au 31/08/2026
- Facture du 01/05 au 30/06/2026
- Client – Ma facture STEG (lecture seule)
- Le détail n'est pas calculé : il manque des mesures sur cette période.
- Sans mesure du 14/09 au 16/09/2026

## Client — Facture, première fois (vide)

Route : `/v2/client/facture?etat=vide` — état : première fois (vide)

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · + Ajouter mon premier REPORT <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/30) :**

- Client – Ma facture STEG (première fois)

## Client — Ma facture STEG estimée (P2)

Route : `/v2/client/facture`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Période précédente <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok |
| button · Période suivante <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Détail du calcul ▾ <sub>main[Ma facture STEG]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · + Ajouter <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok |
| link · Corriger <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok |
| link · Demander à l'assistant <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| link · Parler à un humain <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| input · Montant TTC de la factureDT <sub>main[Ma facture STEG] › section[Ma facture réelle]</sub> | ✓ | ✓ | ok |
| button · Enregistrer et comparer <sub>main[Ma facture STEG] › section[Ma facture réelle]</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (6/124) :**

- Facture du 01/09 au 31/10/2026
- Facture du 01/07 au 31/08/2026
- Facture du 01/05 au 30/06/2026
- Client – Ma facture STEG
- Le détail n'est pas calculé : il manque des mesures sur cette période.
- Sans mesure du 14/09 au 16/09/2026

## Client — Ma facture STEG, période comparée à la facture réelle

Route : `/v2/client/facture?etat=comparee` — état : période comparée à la facture réelle

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Période précédente <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Période suivante <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok |
| disclosure · Détail du calcul ▾ <sub>main[Ma facture STEG]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · + Ajouter <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok |
| link · Corriger <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok |
| link · Demander à l'assistant <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| link · Parler à un humain <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (6/124) :**

- Facture du 01/09 au 31/10/2026
- Facture du 01/07 au 31/08/2026
- Facture du 01/05 au 30/06/2026
- Client – Ma facture STEG (comparée)
- Le détail n'est pas calculé : il manque des mesures sur cette période.
- Sans mesure du 14/09 au 16/09/2026

## Client — Maintenances (P2)

Route : `/v2/client/maintenances`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Ajouter à mon agenda <sub>main[Maintenances] › section</sub> | ✓ | ✓ | ok |
| button · Changer la date <sub>main[Maintenances] › section</sub> | ✓ | ✓ | ok |
| link · Rapport <sub>main[Maintenances] › article</sub> | ✓ | ✓ | ok |
| link · Rapport <sub>main[Maintenances] › article</sub> | ✓ | ✓ | ok |
| link · Rapport <sub>main[Maintenances] › article</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/26) :**

- Client – Maintenances

## Client — Mes demandes (P2)

Route : `/v2/client/demandes`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · + Nouvelle demande <sub>main[Mes demandes]</sub> | ✓ | ✓ | ok |
| link · Revoir le guide › <sub>main[Mes demandes] › section[Production plus faible que d'ha</sub> | ✓ | ✓ | ok |
| link · Question sur la facture estimée 22/11/2026 · réponse de Cap Bon Énergie Clôturée <sub>main[Mes demandes]</sub> | ✓ | ✓ | ok |
| link · Onduleur éteint après coupure 03/11/2026 · résolu par vous Résolue <sub>main[Mes demandes]</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/29) :**

- Client – Mes demandes

## Client — Mon compte et mes données (W7)

Route : `/v2/client/compte`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · En savoir plus sur l'IA et mes données › <sub>main[Rania Toumi] › section[L'assistant IA]</sub> | ✓ | ✓ | ok |
| link · Langue · Français › <sub>main[Rania Toumi] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Mes informations › <sub>main[Rania Toumi] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Mot de passe › <sub>main[Rania Toumi] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Mes sessions › <sub>main[Rania Toumi] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Télécharger mes données › <sub>main[Rania Toumi] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Déconnexion › <sub>main[Rania Toumi] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Assistant | ✓ | ✓ | ok |
| link · Accueil <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Énergie <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Facture <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Demandes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Compte <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/26) :**

- Client – Mon compte et mes données

## Client — Mon énergie (3 étapes)

Route : `/v2/client/energie`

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

**Chaînes du design introuvables dans l’app (2/53) :**

- Client – Mon énergie
- 2px dashed #ffe39a

## Commun — Connexion · mobile 390

Route : `/login?etat=suspendu` — état : mobile 390 px

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| input · Adresse e-mail <sub>main[Connexion]</sub> | ✓ | ✓ | ok |
| input · Mot de passe <sub>main[Connexion]</sub> | ✓ | ✓ | ok |
| checkbox · Rester connecté <sub>main[Connexion]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Se connecter <sub>main[Connexion]</sub> | ✓ | ✓ | ok |
| link · Mot de passe oublié ? <sub>main[Connexion]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (2/10) :**

- L'accès de votre entreprise est suspendu. Contactez STARK : support@stark.tn · +216 71 000 000.
- Connexion mobile

## Commun — Connexion

Route : `/login?etat=erreur`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Français <sub>section[Pilotez vos installations solaires en toute clar] › </sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · العربية <sub>section[Pilotez vos installations solaires en toute clar] › </sub> | ✓ | ✓ | ok |
| button · English <sub>section[Pilotez vos installations solaires en toute clar] › </sub> | ✓ | ✓ | ok |
| input · Adresse e-mail <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok |
| input · Mot de passe Afficher <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok |
| button · Afficher <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok |
| checkbox · Rester connecté <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Mot de passe oublié ? <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok |
| link · Se connecter → <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

## Exploitant – Support

Route : `/v2/exploitant/support`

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
| link · Aller aux tickets › <sub>main[Support P2]</sub> | ✓ | ✓ | ok |
| button · Démarrer la discussion <sub>main[Support P2] › section[Parler à un humain]</sub> | ✓ | ✓ | ok |
| link · + Nouvelle demande <sub>main[Support P2] › section[Écrire une demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Poser une question › <sub>main[Support P2] › section[Assistant IA]</sub> | ✓ | ✓ | ok |
| input · RépondreEnvoyer <sub>main[Support P2] › section[Un technicien ne voit pas ses tâc</sub> | ✓ | ✓ | ok |
| button · Envoyer <sub>main[Support P2] › section[Un technicien ne voit pas ses tâc</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| select · Catégorie <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| select · Site concerné (facultatif) <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| input · Objet <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| textarea · Description <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| button · + Ajouter une capture d'écran <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Annuler <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Envoyer la demande <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| disclosure · Pourquoi certaines valeurs affichent « Données manquantes » ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Que se passe-t-il à la fin des 15 jours d'essai ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · L'assistant IA peut-il agir à ma place ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Mes demandes | 3 | — | — | 3 / 3 |

**Chaînes du design introuvables dans l’app (4/94) :**

- Ferme Menzel Temime
- Atelier Nabeul
- Copie envoyée à m.trabelsi@exemple.tn
- Exploitant – Support

## Exploitant — Contrôle des données

Route : `/v2/exploitant/controle-donnees`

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
| button · Vérifier <sub>main[Contrôle des données] › section[Complétude par site · 3</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Contrôle des données] › section[Complétude par site · 3</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Contrôle des données] › section[Complétude par site · 3</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Contrôle des données] › section[Complétude par site · 3</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Contrôle des données] › section[Complétude par site · 3</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Contrôle des données] › section[Complétude par site · 3</sub> | ✓ | ✓ | ok |
| button · Vérifier <sub>main[Contrôle des données] › section[Complétude par site · 3</sub> | ✓ | ✓ | ok |
| link · Créer un ticket <sub>main[Contrôle des données] › section[Trous de mesure à trait</sub> | ✓ | ✓ | ok |
| link · Créer un ticket <sub>main[Contrôle des données] › section[Trous de mesure à trait</sub> | ✓ | ✓ | ok |
| link · Voir la MES <sub>main[Contrôle des données] › section[Trous de mesure à trait</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Complétude par site · 30/11 – 06/12/2026 | 11 | — | — | 7 / 7 |
| Trous de mesure à traiter | 6 | — | — | 3 / 3 |

**Chaînes du design introuvables dans l’app (11/124) :**

- Exploitant – Contrôle des données
- Dernière mesure à
- : retard de plus de 30 min.
- repeating-linear-gradient(45deg,#c9d2e3 0 3px,#fff 3px 6px)
- VérificationVilla Hammamet4 sources · Triphasé × 2 points à traiterVérifié à 14:47 ✕Réception des mesuresAucune mesure depuis le 07/12/2026 11:35. Vérifiez la p
- VérificationMaison Korba4 sources · Triphasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure 
- VérificationRésidence Nabeul Centre4 sources · Triphasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓Horod
- VérificationFerme Grombalia4 sources · Triphasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeu
- VérificationDar Kélibia2 sources · Monophasé × 1 point à traiterVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure de l'
- VérificationAtelier Menzel Temime2 sources · Monophasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓Horoda
- VérificationKiosque Soliman2 sources · Monophasé × 1 point à traiterVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure d

## Exploitant — Factures à valider

Route : `/v2/exploitant/factures`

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
| button · Toutes 8 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · À valider 3 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| button · Données manquantes 2 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| button · Validées 3 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 10,255 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 10,255 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 68,184 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 68,184 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 25,651 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 25,651 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/07/2026 – 31/08/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/05/2026 – 30/06/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| button · Fermer <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| disclosure · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026 <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · + Saisir un REPORT pour le client <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · ⊘ Rejeter <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |
| button · ✓ Valider l'estimation <sub>aside(dialog)[Détail de l’estimation]</sub> | ✓ | ✓ | ok (revealed by a click) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Factures estimées à valider | 7 | — | — | 8 / 8 |

**Chaînes du design introuvables dans l’app (26/276) :**

- Période ↓
- Facture du 01/09 au 31/10/2026
- Facture du 01/07 au 31/08/2026
- Exploitant – Factures à valider
- Aucune estimation pour ce filtre
- Essayez « Toutes » pour revoir toute la liste.
- Motif du rejet (obligatoire)
- Écrivez le motif du rejet.
- Annuler
- Confirmer le rejet
- Atelier Sud
- Atelier Kairouan Sud
- Kairouan
- Kairouan PV Services
- Société Sfax Nord
- Centre commercial Sfax Nord
- Sfax
- Djerba Sun Install
- Facture du 01/05 au 30/06/2026
- vous, à l'instant
- Validé à l'instant · remplace la version 1 (58 kWh)
- 10px 12px
- 1px solid #f3d7a6
- REPORT validé · Rania Toumi, 61 kWh
- Estimation validée ·
- ✓REPORT validé · Rania Toumi, 61 kWh×

## Exploitant — Historique d’accès

Route : `/v2/exploitant/acces`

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
| disclosure · Exporter ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Historique d’accès] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Historique d’accès] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Rechercher un utilisateur <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Utilisateur ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Rôle ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · Résultat ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |
| button · 7 derniers jours ▾ <sub>main[Historique d’accès]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 6 | — | — | 6 / 6 |

**Chaînes du design introuvables dans l’app (1/96) :**

- Exploitant – Historique d'accès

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

## Exploitant — Mon équipe + inviter un technicien

Route : `/v2/exploitant/equipe?etat=inviter`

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
| button · + Inviter un technicien <sub>main[Mon équipe]</sub> | ✓ | ✓ | ok |
| tab · Installateurs 2 <sub>main[Mon équipe] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Clients 5 <sub>main[Mon équipe] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Techniciens 3 <sub>main[Mon équipe] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Affecter des sites <sub>main[Mon équipe] › article</sub> | ✓ | ✓ | ok |
| link · Voir le planning <sub>main[Mon équipe] › article</sub> | ✓ | ✓ | ok |
| link · Affecter des sites <sub>main[Mon équipe] › article</sub> | ✓ | ✓ | ok |
| link · Voir le planning <sub>main[Mon équipe] › article</sub> | ✓ | ✓ | ok |
| link · Affecter des sites <sub>main[Mon équipe] › article</sub> | ✓ | ✓ | ok |
| link · Voir le planning <sub>main[Mon équipe] › article</sub> | ✓ | ✓ | ok |
| button · Fermer <sub>div(dialog)[Inviter un technicien]</sub> | ✓ | ✓ | ok |
| input · Adresse e-mail du technicien * <sub>div(dialog)[Inviter un technicien]</sub> | ✓ | ✓ | ok |
| select · Sites à lui affecter <sub>div(dialog)[Inviter un technicien]</sub> | ✓ | ✓ | ok |
| button · Annuler <sub>div(dialog)[Inviter un technicien]</sub> | ✓ | ✓ | ok |
| button · Envoyer l'invitation <sub>div(dialog)[Inviter un technicien]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/59) :**

- Exploitant – Mon équipe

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

## Exploitant — Sites

Route : `/v2/exploitant/sites`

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

## Exploitant — Tableau de bord

Route : `/v2/exploitant`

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
| link · Affecter les tickets (2) <sub>main[Bonjour Med,]</sub> | ✓ | ✓ | ok |
| link · Sites en service 4 / 7 1 en défaut · 1 hors ligne · 1 en MES <sub>main[Bonjour Med,]</sub> | ✓ | ✓ | ok |
| link · Tickets à affecter P2 2 1 critique depuis 2 h 14 <sub>main[Bonjour Med,]</sub> | ✓ | ✓ | ok |
| link · Interventions aujourd'hui P2 2 1 terminée <sub>main[Bonjour Med,]</sub> | ✓ | ✓ | ok |
| link · MES à valider P2 1 Kiosque Soliman <sub>main[Bonjour Med,]</sub> | ✓ | ✓ | ok |
| link · Données incomplètes 2 sites complétude 30 j : 96,4 % <sub>main[Bonjour Med,]</sub> | ✓ | ✓ | ok |
| link · Tous les sites → <sub>main[Bonjour Med,] › section[Sites à surveiller]</sub> | ✓ | ✓ | ok |
| link · Affecter <sub>main[Bonjour Med,] › section[Sites à surveiller]</sub> | ✓ | ✓ | ok |
| link · Vérifier <sub>main[Bonjour Med,] › section[Sites à surveiller]</sub> | ✓ | ✓ | ok |
| link · Contrôler <sub>main[Bonjour Med,] › section[Sites à surveiller]</sub> | ✓ | ✓ | ok |
| link · Valider la MES <sub>main[Bonjour Med,] › section[Sites à surveiller]</sub> | ✓ | ✓ | ok |
| link · Planning → <sub>main[Bonjour Med,] › section[Interventions du jour P2]</sub> | ✓ | ✓ | ok |
| link · Énergie → <sub>main[Bonjour Med,] › section[Énergie de mon périmètre · aujo</sub> | ✓ | ✓ | ok |
| link · Mon équipe → <sub>main[Bonjour Med,] › section[Mes techniciens]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/90) :**

- Exploitant – Tableau de bord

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

## Exploitant — Validation MES

Route : `/v2/exploitant/validation-mes`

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
| textarea · Commentaire (obligatoire si vous refusez) <sub>main[Validation MES P2] › section[Kiosque Soliman]</sub> | ✓ | ✓ | ok |
| button · Refuser et renvoyer à l'installateur <sub>main[Validation MES P2] › section[Kiosque Soliman]</sub> | ✓ | ✓ | ok |
| button · Valider la mise en service <sub>main[Validation MES P2] › section[Kiosque Soliman]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 5 | — | — | 4 / 4 |

**Chaînes du design introuvables dans l’app (1/96) :**

- Exploitant – Validation MES

## Exploitant — Énergie

Route : `/v2/exploitant/energie`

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
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Villa Hammamet <sub>main[Énergie] › section[Par site] › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Par site | 7 | — | — | 7 / 7 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | bar | ✓ | — |

**Chaînes du design introuvables dans l’app (1/145) :**

- Exploitant – Énergie

## Installateur – Support

Route : `/v2/installateur/support?etat=creer-acces`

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
| button · Notifications, 5 non lues <sub>header</sub> | ✓ | ✓ | ok |
| button · AB Anis Bouzid Installateur · Cap Bon Énergie ▾ <sub>header</sub> | ✓ | ✓ | ok |
| link · Aller aux tickets › <sub>main[Support P2]</sub> | ✓ | ✓ | ok |
| button · Démarrer la discussion <sub>main[Support P2] › section[Parler à un humain]</sub> | ✓ | ✓ | ok |
| link · + Nouvelle demande <sub>main[Support P2] › section[Écrire une demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Poser une question › <sub>main[Support P2] › section[Assistant IA]</sub> | ✓ | ✓ | ok |
| input · RépondreEnvoyer <sub>main[Support P2] › section[Le compteur du site Kélibia n’app</sub> | ✓ | ✓ | ok |
| button · Envoyer <sub>main[Support P2] › section[Le compteur du site Kélibia n’app</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| select · Catégorie <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| select · Site concerné (facultatif) <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| input · Objet <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| textarea · Description <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| button · + Ajouter une capture d'écran <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Annuler <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Envoyer la demande <sub>main[Support P2] › section[Nouvelle demande]</sub> | ✓ | ✓ | ok |
| disclosure · Comment rattacher un compteur à un nouveau site ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Pourquoi certaines valeurs affichent « Données manquantes » ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| disclosure · Que se passe-t-il à la fin des 15 jours d'essai ? <sub>main[Support P2] › section[Questions fréquentes]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Fermer <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| radio · Particulier <sub>aside(dialog)[Créer un accès client] › fieldset[Type de clie</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| radio · Professionnel <sub>aside(dialog)[Créer un accès client] › fieldset[Type de clie</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| input · Prénom * <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Nom * <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Adresse e-mail *Adresse e-mail invalide. <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Téléphone * <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Ville <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| checkbox · Créer son site juste après (vous pourrez aussi le faire plus tard) <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Annuler <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| button · Créer et inviter <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Mes demandes | 3 | — | — | 2 / 2 |

**Chaînes du design introuvables dans l’app (3/99) :**

- Résidence Kélibia
- Copie envoyée à a.bouzid@exemple.tn
- Installateur – Support

## Installateur — Créer un site (équipements)

Route : `/v2/installateur/sites/nouveau?etape=3`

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
| button · Notifications, 5 non lues <sub>header</sub> | ✓ | ✓ | ok |
| button · AB Anis Bouzid Installateur · Cap Bon Énergie ▾ <sub>header</sub> | ✓ | ✓ | ok |
| link · ‹ Retour <sub>main[Créer un site]</sub> | ✓ | ✓ | ok |
| select · Marque * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · Modèle * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · N° de série * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · Puissance (kW) * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| select · Modèle * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · N° de série * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · Phase <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| select · Modèle * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · N° de série * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · Phase <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| select · Modèle * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · N° de série * <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| input · Phase <sub>main[Créer un site] › section[Équipements du site] › article</sub> | ✓ | ✓ | ok |
| button · + Ajouter un équipement <sub>main[Créer un site] › section[Équipements du site]</sub> | ✓ | ✓ | ok |
| button · ‹ Retour <sub>main[Créer un site] › section[Équipements du site]</sub> | ✓ | ✓ | ok |
| button · Continuer › <sub>main[Créer un site] › section[Équipements du site]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

**Chaînes du design introuvables dans l’app (7/68) :**

- Cap Bon Énergie › Sites › Créer un site
- Installateur – Créer un site
- 1px solid #e9f8f2
- 2px solid #3f65ae
- 1px solid #e3e8f1
- PZ-0311
- PZ-0312

## Installateur — Mes clients + créer un accès

Route : `/v2/installateur/clients?etat=creer-acces`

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
| button · Notifications, 5 non lues <sub>header</sub> | ✓ | ✓ | ok |
| button · AB Anis Bouzid Installateur · Cap Bon Énergie ▾ <sub>header</sub> | ✓ | ✓ | ok |
| button · + Créer un accès client <sub>main[Mes clients]</sub> | ✓ | ✓ | ok |
| input · Rechercher un client <sub>main[Mes clients]</sub> | ✓ | ✓ | ok |
| link · Voir <sub>main[Mes clients] › section › table</sub> | ✓ | ✓ | ok |
| link · Voir <sub>main[Mes clients] › section › table</sub> | ✓ | ✓ | ok |
| link · Voir <sub>main[Mes clients] › section › table</sub> | ✓ | ✓ | ok |
| link · Voir <sub>main[Mes clients] › section › table</sub> | ✓ | ✓ | ok |
| link · Renvoyer <sub>main[Mes clients] › section › table</sub> | ✓ | ✓ | ok |
| button · Fermer <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| radio · Particulier <sub>aside(dialog)[Créer un accès client] › fieldset[Type de clie</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| radio · Professionnel <sub>aside(dialog)[Créer un accès client] › fieldset[Type de clie</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| input · Prénom * <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Nom * <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Adresse e-mail *Adresse e-mail invalide. <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Téléphone * <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| input · Ville <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| checkbox · Créer son site juste après (vous pourrez aussi le faire plus tard) <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Annuler <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok |
| button · Créer et inviter <sub>aside(dialog)[Créer un accès client]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 7 | — | — | 5 / 5 |

**Chaînes du design introuvables dans l’app (1/65) :**

- Installateur – Mes clients

## Installateur — Mise en service (P2)

Route : `/v2/installateur/mise-en-service`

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
| button · Notifications, 5 non lues <sub>header</sub> | ✓ | ✓ | ok |
| button · AB Anis Bouzid Installateur · Cap Bon Énergie ▾ <sub>header</sub> | ✓ | ✓ | ok |
| button · + Planifier une MES <sub>main[Mise en service P2]</sub> | ✓ | ✓ | ok |
| button · Démarrer la MES <sub>main[Mise en service P2] › section[Planifiée 1] › article</sub> | ✓ | ✓ | ok |
| button · Continuer la checklist <sub>main[Mise en service P2] › section[En cours 2] › article</sub> | ✓ | ✓ | ok |
| button · Continuer la checklist <sub>main[Mise en service P2] › section[En cours 2] › article</sub> | ✓ | ✓ | ok |
| button · Voir la checklist <sub>main[Mise en service P2] › section[À valider par l’exploitan</sub> | ✓ | ✓ | ok |
| button · Corriger et renvoyer <sub>main[Mise en service P2] › section[À corriger 1] › article</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (2/73) :**

- Installateur – Mise en service
- Planifier une mise en serviceL'exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.× SiteKiosque Soliman · 3 kWc · MonophaséRésidence Kélibia · 8

## Installateur — Planning

Route : `/v2/installateur/planning`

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
| button · + Planifier une MES <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |
| button · ‹ Semaine précédente <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |
| button · Aujourd'hui <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |
| button · Semaine suivante › <sub>main[Planning MES/MNT P2]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| À planifier | 4 | — | — | 2 / 2 |

**Chaînes du design introuvables dans l’app (7/113) :**

- Cap Bon Énergie › Planning MES/MNT
- Installateur – Planning MES/MNT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd'hui, 06:00
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd'hui, 06:00
- Planifier une mise en serviceL'exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.× SiteKiosque Soliman · 3 kWc · MonophaséRésidence Kélibia · 8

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

## Installateur — Sites

Route : `/v2/installateur/sites`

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

## Installateur — Tableau de bord

Route : `/v2/installateur`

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
| button · Notifications, 5 non lues <sub>header</sub> | ✓ | ✓ | ok |
| button · AB Anis Bouzid Installateur · Cap Bon Énergie ▾ <sub>header</sub> | ✓ | ✓ | ok |
| link · + Nouveau client <sub>main[Bonjour Anis,]</sub> | ✓ | ✓ | ok |
| link · Mes clients 5 1 accès client non activé <sub>main[Bonjour Anis,]</sub> | ✓ | ✓ | ok |
| link · Mes sites 7 4 en service · 1 en MES <sub>main[Bonjour Anis,]</sub> | ✓ | ✓ | ok |
| link · MES en cours P2 1 en attente de l'exploitant <sub>main[Bonjour Anis,]</sub> | ✓ | ✓ | ok |
| link · Tickets ouverts P2 2 sur mes sites <sub>main[Bonjour Anis,]</sub> | ✓ | ✓ | ok |
| link · Voir la MES → <sub>main[Bonjour Anis,] › section[Mise en service en cours P2]</sub> | ✓ | ✓ | ok |
| link · + Créer un accès client <sub>main[Bonjour Anis,] › section[Actions rapides]</sub> | ✓ | ✓ | ok |
| link · + Créer un site et ses équipements <sub>main[Bonjour Anis,] › section[Actions rapides]</sub> | ✓ | ✓ | ok |
| link · Planifier une mise en service P2 <sub>main[Bonjour Anis,] › section[Actions rapides]</sub> | ✓ | ✓ | ok |
| link · Tous mes sites → <sub>main[Bonjour Anis,] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · Villa Hammamet Hors ligne Famille Gharbi · 10 kWc 19,8 kWh produits aujourd'hui <sub>main[Bonjour Anis,] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · Maison Korba En défaut Famille Mabrouk · 10 kWc 21,4 kWh produits aujourd'hui <sub>main[Bonjour Anis,] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · Dar Kélibia En service Famille Toumi · 6 kWc 24,6 kWh produits aujourd'hui <sub>main[Bonjour Anis,] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · Atelier Menzel Temime En service Atelier Sassi · 6 kWc 22,9 kWh produits aujourd'hui <sub>main[Bonjour Anis,] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · Kiosque Soliman En MES Kiosque Hamdi · 3 kWc — produits aujourd'hui <sub>main[Bonjour Anis,] › section[Mes sites]</sub> | ✓ | ✓ | ok |
| link · Ferme Grombalia En service Ferme Ben Ammar · 8 kWc 30,1 kWh produits aujourd'hui <sub>main[Bonjour Anis,] › section[Mes sites]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/73) :**

- Installateur – Tableau de bord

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

## Installateur — Énergie

Route : `/v2/installateur/energie`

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
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Énergie] › section[Par site] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · Villa Hammamet <sub>main[Énergie] › section[Par site] › table</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Par site | 7 | — | — | 7 / 7 |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | bar | ✓ | — |

**Chaînes du design introuvables dans l’app (5/141) :**

- Installateur – Énergie
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd'hui, 06:00
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd'hui, 06:00

## Langues et RTL — règles + aperçu arabe

Route : `/v2/admin/langues`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · FR ▴ <sub>section[Sélecteur de langue · LanguageSwitcher]</sub> | ✓ | ✓ | ok |
| button · Français ✓ <sub>section[Sélecteur de langue · LanguageSwitcher] › div(listbo</sub> | ✓ | ✓ | ok |
| button · العربية Arabe · RTL <sub>section[Sélecteur de langue · LanguageSwitcher] › div(listbo</sub> | ✓ | ✓ | ok |
| button · English Anglais <sub>section[Sélecteur de langue · LanguageSwitcher] › div(listbo</sub> | ✓ | ✓ | ok |

## Mode expert — Explorateur de données (Admin client)

Route : `/v2/admin/explorateur`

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
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Explorateur de données BÊTA] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Explorateur de données BÊTA] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |

| Graphique | Type | Dans l’app | Couleurs de séries absentes |
|---|---|---|---|
| 1 | line | ✓ | — |

**Chaînes du design introuvables dans l’app (3/121) :**

- 1 min ▾
- 6 courbes au maximum
- Admin client – Explorateur de données

## Mode expert — Explorateur mobile (Technicien)

Route : `/v2/technicien/explorateur`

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

## Mode expert — composants et règles

Route : `/v2/admin/mode-expert`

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

## Super Admin — Configuration IA (W7)

Route : `/v2/super-admin/ia?onglet=configuration` — état : onglet configuration IA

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

## Super Admin — Factures estimées

Route : `/v2/super-admin/factures`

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
| button · Toutes 10 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · À valider 4 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| button · Données manquantes 3 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| button · Validées 3 <sub>main[Factures estimées à valider P2] › div(group)[Filtrer le</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 10,255 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 10,255 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 – 31/12/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 68,184 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 68,184 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 08/12/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Famille Gharbi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Villa Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Hammamet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 25,651 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 25,651 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Syndic Ennour <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Résidence Nabeul Centre <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/07/2026 – 31/08/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/05/2026 – 30/06/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Cap Bon Énergie <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Atelier Sud, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Atelier Sud <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Atelier Sud <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Atelier Kairouan Sud Kairouan <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Atelier Kairouan Sud <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kairouan <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kairouan <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kairouan PV Services <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Kairouan PV Services <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Montant incomplet <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ⚠ Non <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Ouvrir l'estimation de Société Sfax Nord, 01/09/2026 – 31/10/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | ok |
| clickable · Société Sfax Nord <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Société Sfax Nord <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Centre commercial Sfax Nord Sfax <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Centre commercial Sfax Nord <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Sfax <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Sfax <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Djerba Sun Install <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · Djerba Sun Install <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 569,520 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 569,520 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Factures estimées à valider | 8 | — | — | 10 / 10 |

**Chaînes du design introuvables dans l’app (25/229) :**

- Traçabilité › Factures estimées
- Période ↓
- Super Admin – Factures estimées
- Aucune estimation pour ce filtre
- Essayez « Toutes » pour revoir toute la liste.
- Motif du rejet (obligatoire)
- Écrivez le motif du rejet.
- Annuler
- Confirmer le rejet
- Facture du 01/09 au 31/10/2026
- Facture du 01/07 au 31/08/2026
- Facture du 01/05 au 30/06/2026
- vous, à l'instant
- Validé à l'instant · remplace la version 1 (58 kWh)
- 10px 12px
- 1px solid #f3d7a6
- REPORT validé · Rania Toumi, 61 kWh
- Estimation validée ·
- ✓REPORT validé · Rania Toumi, 61 kWh×
- Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026
- ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026
- ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026
- ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×

## Super Admin — Fiche organisation + motif

Route : `/v2/super-admin/organisations/cap-bon-energie`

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
| tab · Sites (7) <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Historique des statuts <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Notes internes <sub>main[Cap Bon Énergie] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Modifier <sub>main[Cap Bon Énergie] › section[Informations]</sub> | ✓ | ✓ | ok |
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

## Super Admin — Historique d’accès

Route : `/v2/super-admin/acces`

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
| disclosure · Exporter ▾ <sub>main[Historique d’accès P1]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Historique d’accès P1] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Historique d’accès P1] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| input · Rechercher un e-mail ou une adresse IP… <sub>main[Historique d’accès P1]</sub> | ✓ | ✓ | ok |
| button · Période : 24 h ▾ <sub>main[Historique d’accès P1]</sub> | ✓ | ✓ | ok |
| button · Organisation ▾ <sub>main[Historique d’accès P1]</sub> | ✓ | ✓ | ok |
| button · Rôle ▾ <sub>main[Historique d’accès P1]</sub> | ✓ | ✓ | ok |
| button · Résultat ▾ <sub>main[Historique d’accès P1]</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 8 | — | — | 6 / 6 |

**Chaînes du design introuvables dans l’app (3/83) :**

- Traçabilité › Historique d'accès
- 1–6 sur 523 · 50 par page · historique conservé 12 mois
- Super Admin – Historique d'accès

## Super Admin — Journal d’audit

Route : `/v2/super-admin/audit`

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
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Journal d’audit P1] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Journal d’audit P1] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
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

## Super Admin — Organisations

Route : `/v2/super-admin/organisations`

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
| disclosure · Exporter ▾ <sub>main[Organisations]</sub> | ✓ | ✓ | ok |
| menu-item · XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site <sub>main[Organisations] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| menu-item · CSVCSVDonnées brutes, séparateur « ; » <sub>main[Organisations] › div(menu)</sub> | ✓ | ✓ | ok (revealed by a click) |
| link · + Créer une organisation <sub>main[Organisations]</sub> | ✓ | ✓ | ok |
| tab · Toutes 28 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| tab · Essai 6 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Actif 18 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Lecture seule 3 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | ok |
| tab · Suspendu 1 <sub>main[Organisations] › div(tablist)</sub> | ✓ | ✓ | ok |
| input · Rechercher <sub>main[Organisations]</sub> | ✓ | ✓ | ok |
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

**Chaînes du design introuvables dans l’app (4/106) :**

- Gestion › Organisations
- Essai ↑
- s.ferchichi@exemple.tn
- Super Admin – Organisations

## Super Admin — Référentiels codes défauts (P2)

Route : `/v2/super-admin/referentiels?onglet=codes-defauts` — état : onglet codes défauts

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

## Super Admin — Support niveau 2 (P2)

Route : `/v2/super-admin/support`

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
| link · Toutes <sub>main[Support niveau 2 P2] › div(tablist)</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Nouvelles <sub>main[Support niveau 2 P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · En cours <sub>main[Support niveau 2 P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · En attente <sub>main[Support niveau 2 P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| link · Résolues <sub>main[Support niveau 2 P2] › div(tablist)</sub> | ✓ | ✓ | ok |
| textarea · Répondre <sub>main[Support niveau 2 P2] › section[SUP-0142 · Écart product</sub> | ✓ | ✓ | ok |
| checkbox · Note interne (invisible pour l'organisation) <sub>main[Support niveau 2 P2] › section[SUP-0142 · Écart product</sub> | ✓ | ✓ | ok |
| button · Changer le statut <sub>main[Support niveau 2 P2] › section[SUP-0142 · Écart product</sub> | ✓ | ✓ | ok |
| button · Répondre <sub>main[Support niveau 2 P2] › section[SUP-0142 · Écart product</sub> | ✓ | ✓ | ok |

| Tableau | Colonnes design | Colonnes absentes | Tri absent | Lignes design / app |
|---|---|---|---|---|
| Tableau 1 | 9 | — | — | 4 / 4 |

**Chaînes du design introuvables dans l’app (1/86) :**

- Super Admin – Support niveau 2

## Super Admin — Tableau de bord plateforme

Route : `/v2/super-admin`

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
| input · Rechercher <sub>header</sub> | ✓ | ✓ | ok |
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

**Chaînes du design introuvables dans l’app (1/108) :**

- Super Admin – Tableau de bord plateforme

## Super Admin — Énergie (Bilan)

Route : `/v2/super-admin/energie`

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
| button · Période suivante › <sub>main[Analyse énergétique] › section</sub> | ✓ | ✓ | ok |
| disclosure · Comment sont calculées ces valeurs ? <sub>main[Analyse énergétique]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

**Chaînes du design introuvables dans l’app (3/95) :**

- Plateforme › Énergie
- Super Admin – Énergie
- repeating-linear-gradient(45deg,#e3e8f1 0 3px,#fff 3px 6px)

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

## Technicien — Changer d'organisation

Route : `/v2/technicien/plus?etat=organisation` — état : sélecteur d’organisation ouvert

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| radio · Cap Bon ÉnergieExploitant : Med Trabelsi2 interventions aujourd'hui 1 critique <sub>main[Changer d'organisation] › section[Changer d'organisatio</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| radio · Djerba Sun InstallExploitant : Karim OuniAucune tâche aujourd'hui <sub>main[Changer d'organisation] › section[Changer d'organisatio</sub> | ✓ | ✓ | ok |
| button · Refuser <sub>main[Changer d'organisation] › section[Changer d'organisatio</sub> | ✓ | ✓ | ok |
| button · Accepter <sub>main[Changer d'organisation] › section[Changer d'organisatio</sub> | ✓ | ✓ | ok |
| link · Langue · Français › <sub>main[Changer d'organisation] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Mon compte › <sub>main[Changer d'organisation] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Notifications › <sub>main[Changer d'organisation] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Mes sessions › <sub>main[Changer d'organisation] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Déconnexion › <sub>main[Changer d'organisation] › nav[Mon compte]</sub> | ✓ | ✓ | ok |
| link · Aujourd'hui <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · 3 Alarmes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Planning <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Plus <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (3/31) :**

- Technicien – Changer d'organisation
- 2px solid #3f65ae
- 1px solid #e3e8f1

## Technicien — Intervention (P2, écran complet)

Route : `/v2/technicien/interventions/int-2041`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · ‹ Mes tâches <sub>header[Défaut d'isolement onduleur]</sub> | ✓ | ✓ | ok |
| checkbox · Couper l'onduleur et le sectionneur DCFait à 14:41 <sub>main[Checklist obligatoire] › section[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| checkbox · Mesurer l'isolement de chaque chaîneChaîne 2 : 0,3 MΩ <sub>main[Checklist obligatoire] › section[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| checkbox · Inspecter connecteurs et câblesDéfaut trouvé <sub>main[Checklist obligatoire] › section[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| checkbox · Remplacer la pièce défectueuseConnecteur MC4 <sub>main[Checklist obligatoire] › section[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| checkbox · Mesurer à nouveau (≥ 1 MΩ)Obligatoire <sub>main[Checklist obligatoire] › section[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| checkbox · Redémarrer et vérifier la productionObligatoire <sub>main[Checklist obligatoire] › section[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| button · + Photo <sub>main[Checklist obligatoire] › section[Photos]</sub> | ✓ | ✓ | ok |
| button · Moins <sub>main[Checklist obligatoire] › section[Pièces utilisées]</sub> | ✓ | ✓ | ok |
| button · Plus <sub>main[Checklist obligatoire] › section[Pièces utilisées]</sub> | ✓ | ✓ | ok |
| button · + Ajouter une pièce <sub>main[Checklist obligatoire] › section[Pièces utilisées]</sub> | ✓ | ✓ | ok |
| textarea · Compte rendu <sub>main[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| link · Demander une réaffectation <sub>main[Checklist obligatoire]</sub> | ✓ | ✓ | ok |
| button · Clôturer l'intervention | ✓ | ✓ | ok (disabled as designed) |

**Chaînes du design introuvables dans l’app (2/37) :**

- Connecteur MC4 chaîne 2 endommagé, remplacé. Isolement mesuré à 4,2 MΩ.
- Technicien – Intervention

## Technicien — Mes tâches du jour

Route : `/v2/technicien`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Cap Bon Énergie ▾ <sub>header[Mes tâches du jour]</sub> | ✓ | ✓ | ok |
| link · 14:30 Critique Dépannage · défaut d'isolement Maison Korba · 10 kWc Route de Menzel Bouzel <sub>main</sub> | ✓ | ✓ | ok |
| link · 16:00 Majeure Contrôle compteurs · site hors ligne Villa Hammamet · 10 kWc Route touristiq <sub>main</sub> | ✓ | ✓ | ok |
| link · 10:00 Terminée Maintenance préventive (MNT) Dar Kélibia · 6 kWc Terminée à 11:20 · checkli <sub>main</sub> | ✓ | ✓ | ok |
| link · Aujourd'hui <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · 3 Alarmes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Planning <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Plus <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/27) :**

- Technicien – Mes tâches du jour

## Technicien — Planning

Route : `/v2/technicien/planning`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Cap Bon Énergie ▾ <sub>header[Mon planning]</sub> | ✓ | ✓ | ok |
| link · Ouvrir l'intervention › <sub>main[Aujourd’hui · lundi 07/12]</sub> | ✓ | ✓ | ok |
| button · Déclarer une indisponibilité <sub>main[Aujourd’hui · lundi 07/12]</sub> | ✓ | ✓ | ok |
| link · Aujourd'hui <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · 3 Alarmes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Planning <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Plus <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (1/44) :**

- Technicien – Planning

## Technicien — Plus

Route : `/v2/technicien/plus`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| link · Cap Bon Énergie ▾ <sub>header[Plus]</sub> | ✓ | ✓ | ok |
| link · Mon organisation Cap Bon Énergie · changer › <sub>main</sub> | ✓ | ✓ | ok |
| link · Interventions terminées 18 ce mois › <sub>main</sub> | ✓ | ✓ | ok |
| link · Mes disponibilités Absent le 24/12 › <sub>main</sub> | ✓ | ✓ | ok |
| link · Documents techniques Fiches onduleurs, schémas › <sub>main</sub> | ✓ | ✓ | ok |
| link · Notifications Alarmes critiques et nouvelles tâches › <sub>main</sub> | ✓ | ✓ | ok |
| link · Langue Français FR › <sub>main</sub> | ✓ | ✓ | ok |
| link · Mode hors ligne Tâches du jour téléchargées à 07:40 <sub>main</sub> | ✓ | ✓ | ok |
| link · Assistant IA Généré par IA · à vérifier › <sub>main</sub> | ✓ | ✓ | ok |
| link · Parler à un humain Support STARK, 08:00 – 18:00 › <sub>main</sub> | ✓ | ✓ | ok |
| link · Confidentialité › <sub>main</sub> | ✓ | ✓ | ok |
| link · Se déconnecter <sub>main</sub> | ✓ | ✓ | ok |
| link · Aujourd'hui <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · 3 Alarmes <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Planning <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Sites <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |
| link · Plus <sub>nav[Navigation]</sub> | ✓ | ✓ | ok |

_1 éléments décoratifs sans libellé non comparés._

**Chaînes du design introuvables dans l’app (1/36) :**

- Technicien – Plus

## Technicien — Sites

Route : `/v2/technicien/sites`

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
