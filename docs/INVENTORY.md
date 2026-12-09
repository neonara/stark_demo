# STARK — Inventaire des écrans de conception

Généré par `scripts/inventory.mjs` — 82 fichiers, 2905 chaînes uniques.

Méthode : (1) passe statique du gabarit décodé (node-html-parser) pour tous les états conditionnels `sc-if` ; (2) rendu Chromium + extraction DOM ; (3) exploration par clics (profondeur 2) pour les menus, modales, panneaux latéraux, toasts et changements d’état.

## Synthèse par écran

| # | Fichier | Rôle | Titre | Route proposée | État | Éléments | Tables | Graphiques | Interactions | États `sc-if` | Chaînes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Admin client – Assistant IA (chatbot) | admin | Sites 7 | `/v2/admin/sites?assistant=ouvert` | tiroir Assistant STARK ouvert | 44 | 1 | 0 | 8/16 | 2 | 177 |
| 2 | Admin client – Support | admin | Support P2 | `/v2/admin/support` | — | 34 | 1 | 0 | 1/11 | 1 | 135 |
| 3 | Admin client — Factures à valider | admin | Factures estimées à valider P2 | `/v2/admin/factures` | — | 172 | 1 | 0 | 119/140 | 17 | 316 |
| 4 | Admin client — Fiche site | admin | Villa Hammamet | `/v2/admin/sites/villa-hammamet` | — | 41 | 1 | 2 | 6/23 | 5 | 208 |
| 5 | Admin client — Historique d’accès | admin | Historique d’accès | `/v2/admin/acces` | — | 26 | 1 | 0 | 2/10 | 1 | 130 |
| 6 | Admin client — IA de mon organisation | admin | IA de mon organisation W7 | `/v2/admin/ia` | — | 29 | 0 | 0 | 1/14 | 1 | 108 |
| 7 | Admin client — Interventions | admin | Interventions P2 | `/v2/admin/interventions` | — | 23 | 1 | 0 | 1/8 | 1 | 109 |
| 8 | Admin client — Journal d’audit | admin | Journal d’audit | `/v2/admin/audit` | — | 26 | 1 | 0 | 2/10 | 1 | 129 |
| 9 | Admin client — Mon organisation | admin | Votre essai se termine demain, le 08/12/2026 | `/v2/admin/organisation` | — | 20 | 0 | 0 | 1/3 | 1 | 95 |
| 10 | Admin client — Planning MES MNT | admin | Planning MES/MNT P2 | `/v2/admin/planning` | — | 21 | 1 | 0 | 1/6 | 1 | 108 |
| 11 | Admin client — Rapports | admin | Rapports P2 | `/v2/admin/rapports` | — | 27 | 2 | 0 | 1/9 | 1 | 109 |
| 12 | Admin client — Sites, vue carte | admin | Sites 7 | `/v2/admin/sites?vue=carte` | vue carte | 47 | 0 | 1 | 15/29 | 7 | 222 |
| 13 | Admin client — Sites | admin | Sites 7 | `/v2/admin/sites` | — | 50 | 1 | 0 | 13/27 | 7 | 222 |
| 14 | Admin client — Tableau de bord entreprise | admin | Bonjour Sana, | `/v2/admin` | — | 29 | 0 | 1 | 1/4 | 1 | 150 |
| 15 | Admin client — Tickets et alarmes | admin | Tickets et alarmes P2 | `/v2/admin/tickets` | — | 35 | 1 | 0 | 2/19 | 1 | 135 |
| 16 | Admin client — Utilisateurs + inviter | admin | Utilisateurs 12 | `/v2/admin/utilisateurs` | — | 44 | 1 | 0 | 1/19 | 2 | 136 |
| 17 | Admin client — Énergie | admin | Énergie | `/v2/admin/energie` | — | 25 | 1 | 1 | 2/6 | 1 | 170 |
| 18 | Client — Accueil en arabe (RTL) | client | منشأتكتعمل بشكل جيد | `/v2/client?lang=ar` | langue arabe (RTL) | 10 | 0 | 0 | 0/2 | 0 | 39 |
| 19 | Client — Accueil | client | Votre installationfonctionne bien | `/v2/client` | — | 10 | 0 | 0 | 0/2 | 0 | 36 |
| 20 | Client — Ajouter un REPORT | client | Ma facture STEG | `/v2/client/facture/report` | — | 8 | 0 | 0 | 0/1 | 0 | 24 |
| 21 | Client — Alerte avec guide (P2) | client | Votre installation produit moins que d'habitude | `/v2/client/alerte` | — | 3 | 0 | 0 | 0/2 | 0 | 25 |
| 22 | Client — Assistant IA (P2) | client | Client – Assistant | `/v2/client/assistant` | — | 5 | 0 | 0 | 0/2 | 0 | 25 |
| 23 | Client — Facture, REPORT en attente de validation + confirmation | client | Ma facture STEG | `/v2/client/facture?etat=report-en-attente` | REPORT en attente + confirmation | 14 | 0 | 0 | 0/2 | 7 | 147 |
| 24 | Client — Facture, chargement et erreur | client | Ma facture STEG | `/v2/client/facture?etat=chargement` | chargement puis erreur | 14 | 0 | 0 | 0/1 | 0 | 20 |
| 25 | Client — Facture, compte en lecture seule | client | Ma facture STEG | `/v2/client/facture?etat=lecture-seule` | compte en lecture seule | 15 | 0 | 0 | 0/2 | 7 | 142 |
| 26 | Client — Facture, première fois (vide) | client | Ma facture STEG | `/v2/client/facture?etat=vide` | première fois (vide) | 7 | 0 | 0 | 0/0 | 0 | 32 |
| 27 | Client — Ma facture STEG estimée (P2) | client | Ma facture STEG | `/v2/client/facture` | — | 15 | 0 | 0 | 0/2 | 7 | 138 |
| 28 | Client — Ma facture STEG, période comparée à la facture réelle | client | Ma facture STEG | `/v2/client/facture?etat=comparee` | période comparée à la facture réelle | 13 | 0 | 0 | 0/1 | 7 | 136 |
| 29 | Client — Maintenances (P2) | client | Maintenances | `/v2/client/maintenances` | — | 11 | 0 | 0 | 0/5 | 0 | 30 |
| 30 | Client — Mes demandes (P2) | client | Mes demandes | `/v2/client/demandes` | — | 10 | 0 | 0 | 0/3 | 0 | 31 |
| 31 | Client — Mon compte et mes données (W7) | client | Rania Toumi | `/v2/client/compte` | — | 13 | 0 | 0 | 0/1 | 0 | 30 |
| 32 | Client — Mon énergie (3 étapes) | client | Mon énergie | `/v2/client/energie` | — | 16 | 0 | 0 | 7/10 | 2 | 74 |
| 33 | Commun — Connexion · mobile 390 | commun | Connexion | `/login` | mobile 390 px | 5 | 0 | 0 | 0/3 | 0 | 12 |
| 34 | Commun — Connexion | commun | Pilotez vos installations solaires en toute clarté | `/login` | — | 9 | 0 | 0 | 2/6 | 0 | 47 |
| 35 | Exploitant – Support | exploitant | Support P2 | `/v2/exploitant/support` | — | 33 | 1 | 0 | 0/13 | 0 | 101 |
| 36 | Exploitant — Contrôle des données | exploitant | Contrôle des données | `/v2/exploitant/controle-donnees` | — | 27 | 2 | 0 | 7/14 | 2 | 153 |
| 37 | Exploitant — Factures à valider | exploitant | Factures estimées à valider P2 | `/v2/exploitant/factures` | — | 170 | 1 | 0 | 119/140 | 17 | 302 |
| 38 | Exploitant — Historique d’accès | exploitant | Historique d’accès | `/v2/exploitant/acces` | — | 25 | 1 | 0 | 2/10 | 1 | 116 |
| 39 | Exploitant — Interventions | exploitant | Interventions P2 | `/v2/exploitant/interventions` | — | 22 | 1 | 0 | 1/8 | 1 | 107 |
| 40 | Exploitant — Mon équipe + inviter un technicien | exploitant | Mon équipe | `/v2/exploitant/equipe` | — | 32 | 0 | 0 | 0/17 | 1 | 73 |
| 41 | Exploitant — Planning MES MNT | exploitant | Planning MES/MNT P2 | `/v2/exploitant/planning` | — | 20 | 1 | 0 | 1/6 | 1 | 106 |
| 42 | Exploitant — Rapports | exploitant | Rapports P2 | `/v2/exploitant/rapports` | — | 26 | 2 | 0 | 1/9 | 1 | 107 |
| 43 | Exploitant — Sites | exploitant | Sites 7 | `/v2/exploitant/sites` | — | 47 | 1 | 0 | 12/25 | 7 | 219 |
| 44 | Exploitant — Tableau de bord | exploitant | Bonjour Med, | `/v2/exploitant` | — | 31 | 0 | 0 | 0/8 | 0 | 108 |
| 45 | Exploitant — Tickets et alarmes (P2) | exploitant | Tickets et alarmes P2 | `/v2/exploitant/tickets` | — | 21 | 1 | 0 | 0/6 | 0 | 96 |
| 46 | Exploitant — Validation MES | exploitant | Validation MES P2 | `/v2/exploitant/validation-mes` | — | 20 | 1 | 0 | 1/5 | 1 | 114 |
| 47 | Exploitant — Énergie | exploitant | Énergie | `/v2/exploitant/energie` | — | 24 | 1 | 1 | 2/6 | 1 | 168 |
| 48 | Installateur – Support | installateur | Support P2 | `/v2/installateur/support` | — | 40 | 1 | 0 | 0/19 | 0 | 107 |
| 49 | Installateur — Créer un site (équipements) | installateur | Créer un site | `/v2/installateur/sites/nouveau` | — | 30 | 0 | 0 | 0/7 | 1 | 79 |
| 50 | Installateur — Mes clients + créer un accès | installateur | Mes clients | `/v2/installateur/clients` | — | 31 | 1 | 0 | 0/16 | 0 | 83 |
| 51 | Installateur — Mise en service (P2) | installateur | Mise en service P2 | `/v2/installateur/mise-en-service` | — | 19 | 0 | 0 | 1/10 | 2 | 93 |
| 52 | Installateur — Planning | installateur | Planning MES/MNT P2 | `/v2/installateur/planning` | — | 17 | 1 | 0 | 2/7 | 2 | 127 |
| 53 | Installateur — Rapports | installateur | Rapports P2 | `/v2/installateur/rapports` | — | 22 | 2 | 0 | 1/9 | 1 | 103 |
| 54 | Installateur — Sites | installateur | Sites 7 | `/v2/installateur/sites` | — | 44 | 1 | 0 | 12/25 | 7 | 215 |
| 55 | Installateur — Tableau de bord | installateur | Bonjour Anis, | `/v2/installateur` | — | 29 | 0 | 0 | 0/6 | 0 | 90 |
| 56 | Installateur — Tickets | installateur | Tickets et alarmes P2 | `/v2/installateur/tickets` | — | 30 | 1 | 0 | 2/19 | 1 | 130 |
| 57 | Installateur — Énergie | installateur | Énergie | `/v2/installateur/energie` | — | 20 | 1 | 1 | 2/6 | 1 | 164 |
| 58 | Langues et RTL — règles + aperçu arabe | admin | Langues et sens d'écriture | `/v2/admin/langues` | — | 4 | 0 | 0 | 0/4 | 0 | 64 |
| 59 | Mode expert — Explorateur de données (Admin client) | admin | Explorateur de données BÊTA | `/v2/admin/explorateur` | — | 31 | 0 | 1 | 1/9 | 0 | 152 |
| 60 | Mode expert — Explorateur mobile (Technicien) | technicien | Technicien – Explorateur de données (mobile) | `/v2/technicien/explorateur` | — | 3 | 0 | 1 | 0/3 | 0 | 34 |
| 61 | Mode expert — composants et règles | admin | Mode expert BÊTA | `/v2/admin/mode-expert` | — | 5 | 1 | 0 | 0/2 | 0 | 81 |
| 62 | Super Admin — Configuration IA (W7) | super-admin | IA et conformité W7 | `/v2/super-admin/ia?onglet=configuration` | onglet configuration IA | 18 | 1 | 0 | 0/2 | 0 | 85 |
| 63 | Super Admin — Créer une organisation | super-admin | Créer une organisation P1 | `/v2/super-admin/organisations/nouvelle` | — | 30 | 0 | 0 | 0/6 | 0 | 72 |
| 64 | Super Admin — Factures estimées | super-admin | Factures estimées à valider P2 | `/v2/super-admin/factures` | — | 217 | 1 | 0 | 137/140 | 16 | 254 |
| 65 | Super Admin — Fiche organisation + motif | super-admin | Cap Bon Énergie | `/v2/super-admin/organisations/cap-bon-energie` | — | 29 | 0 | 0 | 0/13 | 1 | 86 |
| 66 | Super Admin — Historique d’accès | super-admin | Historique d’accès P1 | `/v2/super-admin/acces` | — | 21 | 1 | 0 | 1/9 | 0 | 105 |
| 67 | Super Admin — Journal d’audit | super-admin | Journal d’audit P1 | `/v2/super-admin/audit` | — | 22 | 1 | 0 | 1/10 | 0 | 102 |
| 68 | Super Admin — Organisations | super-admin | Organisations | `/v2/super-admin/organisations` | — | 48 | 1 | 0 | 9/27 | 1 | 135 |
| 69 | Super Admin — Référentiels codes défauts (P2) | super-admin | Référentiels P2 | `/v2/super-admin/referentiels?onglet=codes-defauts` | onglet codes défauts | 29 | 1 | 0 | 0/10 | 0 | 101 |
| 70 | Super Admin — Référentiels tarifs STEG (P2) | super-admin | Référentiels P2 | `/v2/super-admin/referentiels?onglet=tarifs-steg` | onglet tarifs STEG | 29 | 1 | 0 | 0/9 | 0 | 74 |
| 71 | Super Admin — Sources de mesure | super-admin | Sources de mesure P1 | `/v2/super-admin/sources` | — | 30 | 1 | 0 | 1/16 | 0 | 102 |
| 72 | Super Admin — Sous-traitants (W7) | super-admin | IA et conformité W7 | `/v2/super-admin/ia?onglet=sous-traitants` | onglet sous-traitants | 24 | 1 | 0 | 0/5 | 0 | 80 |
| 73 | Super Admin — Support niveau 2 (P2) | super-admin | Support niveau 2 P2 | `/v2/super-admin/support` | — | 22 | 1 | 0 | 0/10 | 0 | 100 |
| 74 | Super Admin — Tableau de bord plateforme | super-admin | Tableau de bord Super Admin | `/v2/super-admin` | — | 32 | 1 | 1 | 0/5 | 0 | 144 |
| 75 | Super Admin — Énergie (Bilan) | super-admin | Analyse énergétique | `/v2/super-admin/energie` | — | 29 | 0 | 0 | 8/18 | 2 | 122 |
| 76 | Technicien — Alarmes et tickets (P2) | technicien | Alarmes et tickets P2 | `/v2/technicien/alarmes` | — | 10 | 0 | 0 | 0/3 | 0 | 39 |
| 77 | Technicien — Changer d'organisation | technicien | Changer d'organisation | `/v2/technicien/plus?etat=organisation` | sélecteur d’organisation ouvert | 14 | 0 | 0 | 0/4 | 1 | 36 |
| 78 | Technicien — Intervention (P2, écran complet) | technicien | Défaut d'isolement onduleur | `/v2/technicien/interventions/int-2041` | — | 14 | 0 | 0 | 0/11 | 0 | 43 |
| 79 | Technicien — Mes tâches du jour | technicien | Mes tâches du jour | `/v2/technicien` | — | 9 | 0 | 0 | 0/2 | 1 | 35 |
| 80 | Technicien — Planning | technicien | Mon planning | `/v2/technicien/planning` | — | 8 | 0 | 0 | 0/1 | 0 | 60 |
| 81 | Technicien — Plus | technicien | Plus | `/v2/technicien/plus` | — | 18 | 0 | 0 | 0/10 | 0 | 41 |
| 82 | Technicien — Sites | technicien | Mes sites | `/v2/technicien/sites` | — | 15 | 0 | 1 | 0/8 | 0 | 43 |

## Totaux par rôle

| Rôle | Écrans | Éléments interactifs | Tables | Graphiques | Chaînes |
|---|---|---|---|---|---|
| admin | 20 | 733 | 15 | 6 | 1353 |
| client | 15 | 164 | 0 | 0 | 441 |
| commun | 2 | 14 | 0 | 0 | 51 |
| exploitant | 13 | 498 | 13 | 1 | 998 |
| installateur | 10 | 282 | 8 | 1 | 635 |
| technicien | 8 | 91 | 0 | 2 | 256 |
| super-admin | 14 | 580 | 11 | 1 | 1013 |

## Plan de routes

| Route | Rôle | Fichiers de conception (états) |
|---|---|---|
| `/login` | commun | Commun — Connexion · mobile 390 → état **mobile 390 px**<br>Commun — Connexion |
| `/v2/admin` | admin | Admin client — Tableau de bord entreprise |
| `/v2/admin/acces` | admin | Admin client — Historique d’accès |
| `/v2/admin/audit` | admin | Admin client — Journal d’audit |
| `/v2/admin/energie` | admin | Admin client — Énergie |
| `/v2/admin/explorateur` | admin | Mode expert — Explorateur de données (Admin client) |
| `/v2/admin/factures` | admin | Admin client — Factures à valider |
| `/v2/admin/ia` | admin | Admin client — IA de mon organisation |
| `/v2/admin/interventions` | admin | Admin client — Interventions |
| `/v2/admin/langues` | admin | Langues et RTL — règles + aperçu arabe |
| `/v2/admin/mode-expert` | admin | Mode expert — composants et règles |
| `/v2/admin/organisation` | admin | Admin client — Mon organisation |
| `/v2/admin/planning` | admin | Admin client — Planning MES MNT |
| `/v2/admin/rapports` | admin | Admin client — Rapports |
| `/v2/admin/sites` | admin | Admin client – Assistant IA (chatbot) → état **tiroir Assistant STARK ouvert**<br>Admin client — Sites, vue carte → état **vue carte**<br>Admin client — Sites |
| `/v2/admin/sites/villa-hammamet` | admin | Admin client — Fiche site |
| `/v2/admin/support` | admin | Admin client – Support |
| `/v2/admin/tickets` | admin | Admin client — Tickets et alarmes |
| `/v2/admin/utilisateurs` | admin | Admin client — Utilisateurs + inviter |
| `/v2/client` | client | Client — Accueil en arabe (RTL) → état **langue arabe (RTL)**<br>Client — Accueil |
| `/v2/client/alerte` | client | Client — Alerte avec guide (P2) |
| `/v2/client/assistant` | client | Client — Assistant IA (P2) |
| `/v2/client/compte` | client | Client — Mon compte et mes données (W7) |
| `/v2/client/demandes` | client | Client — Mes demandes (P2) |
| `/v2/client/energie` | client | Client — Mon énergie (3 étapes) |
| `/v2/client/facture` | client | Client — Facture, REPORT en attente de validation + confirmation → état **REPORT en attente + confirmation**<br>Client — Facture, chargement et erreur → état **chargement puis erreur**<br>Client — Facture, compte en lecture seule → état **compte en lecture seule**<br>Client — Facture, première fois (vide) → état **première fois (vide)**<br>Client — Ma facture STEG estimée (P2)<br>Client — Ma facture STEG, période comparée à la facture réelle → état **période comparée à la facture réelle** |
| `/v2/client/facture/report` | client | Client — Ajouter un REPORT |
| `/v2/client/maintenances` | client | Client — Maintenances (P2) |
| `/v2/exploitant` | exploitant | Exploitant — Tableau de bord |
| `/v2/exploitant/acces` | exploitant | Exploitant — Historique d’accès |
| `/v2/exploitant/controle-donnees` | exploitant | Exploitant — Contrôle des données |
| `/v2/exploitant/energie` | exploitant | Exploitant — Énergie |
| `/v2/exploitant/equipe` | exploitant | Exploitant — Mon équipe + inviter un technicien |
| `/v2/exploitant/factures` | exploitant | Exploitant — Factures à valider |
| `/v2/exploitant/interventions` | exploitant | Exploitant — Interventions |
| `/v2/exploitant/planning` | exploitant | Exploitant — Planning MES MNT |
| `/v2/exploitant/rapports` | exploitant | Exploitant — Rapports |
| `/v2/exploitant/sites` | exploitant | Exploitant — Sites |
| `/v2/exploitant/support` | exploitant | Exploitant – Support |
| `/v2/exploitant/tickets` | exploitant | Exploitant — Tickets et alarmes (P2) |
| `/v2/exploitant/validation-mes` | exploitant | Exploitant — Validation MES |
| `/v2/installateur` | installateur | Installateur — Tableau de bord |
| `/v2/installateur/clients` | installateur | Installateur — Mes clients + créer un accès |
| `/v2/installateur/energie` | installateur | Installateur — Énergie |
| `/v2/installateur/mise-en-service` | installateur | Installateur — Mise en service (P2) |
| `/v2/installateur/planning` | installateur | Installateur — Planning |
| `/v2/installateur/rapports` | installateur | Installateur — Rapports |
| `/v2/installateur/sites` | installateur | Installateur — Sites |
| `/v2/installateur/sites/nouveau` | installateur | Installateur — Créer un site (équipements) |
| `/v2/installateur/support` | installateur | Installateur – Support |
| `/v2/installateur/tickets` | installateur | Installateur — Tickets |
| `/v2/super-admin` | super-admin | Super Admin — Tableau de bord plateforme |
| `/v2/super-admin/acces` | super-admin | Super Admin — Historique d’accès |
| `/v2/super-admin/audit` | super-admin | Super Admin — Journal d’audit |
| `/v2/super-admin/energie` | super-admin | Super Admin — Énergie (Bilan) |
| `/v2/super-admin/factures` | super-admin | Super Admin — Factures estimées |
| `/v2/super-admin/ia` | super-admin | Super Admin — Configuration IA (W7) → état **onglet configuration IA**<br>Super Admin — Sous-traitants (W7) → état **onglet sous-traitants** |
| `/v2/super-admin/organisations` | super-admin | Super Admin — Organisations |
| `/v2/super-admin/organisations/cap-bon-energie` | super-admin | Super Admin — Fiche organisation + motif |
| `/v2/super-admin/organisations/nouvelle` | super-admin | Super Admin — Créer une organisation |
| `/v2/super-admin/referentiels` | super-admin | Super Admin — Référentiels codes défauts (P2) → état **onglet codes défauts**<br>Super Admin — Référentiels tarifs STEG (P2) → état **onglet tarifs STEG** |
| `/v2/super-admin/sources` | super-admin | Super Admin — Sources de mesure |
| `/v2/super-admin/support` | super-admin | Super Admin — Support niveau 2 (P2) |
| `/v2/technicien` | technicien | Technicien — Mes tâches du jour |
| `/v2/technicien/alarmes` | technicien | Technicien — Alarmes et tickets (P2) |
| `/v2/technicien/explorateur` | technicien | Mode expert — Explorateur mobile (Technicien) |
| `/v2/technicien/interventions/int-2041` | technicien | Technicien — Intervention (P2, écran complet) |
| `/v2/technicien/planning` | technicien | Technicien — Planning |
| `/v2/technicien/plus` | technicien | Technicien — Changer d'organisation → état **sélecteur d’organisation ouvert**<br>Technicien — Plus |
| `/v2/technicien/sites` | technicien | Technicien — Sites |

---

## Admin client – Assistant IA (chatbot)

- Fichier : `STARK — Conception design - Admin client – Assistant IA (chatbot).html`
- Rôle : **admin** · Titre : Sites 7 · Route : `/v2/admin/sites?assistant=ouvert` · État : **tiroir Assistant STARK ouvert** · Composant partagé : assistant-drawer
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 27 · toggle 1 · chip 1 · button 6 · input 2 · row-menu 7

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Sites 7]**

- « + Ajouter un site » — link
- « Rechercher un site » — input, type=search, placeholder « Rechercher un site, un client, une ville… », groupe 1/5
- « Statut : Tous ▾ » — button, groupe 2/5
- « Client ▾ » — button, groupe 3/5
- « Raccordement ▾ » — button, groupe 4/5
- « Exploitant ▾ » — button, groupe 5/5

**main[Sites 7] › section › table**

- « Villa Hammamet » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Villa Hammamet » — menu ⋯, déclencheur, action de ligne
- « Maison Korba » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Maison Korba » — menu ⋯, déclencheur, action de ligne
- « Résidence Nabeul Centre » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Résidence Nabeul Centre » — menu ⋯, déclencheur, action de ligne
- « Ferme Grombalia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Ferme Grombalia » — menu ⋯, déclencheur, action de ligne
- « Dar Kélibia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Dar Kélibia » — menu ⋯, déclencheur, action de ligne
- « Atelier Menzel Temime » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Atelier Menzel Temime » — menu ⋯, déclencheur, action de ligne
- « Kiosque Soliman » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Kiosque Soliman » — menu ⋯, déclencheur, action de ligne

**aside(dialog)[Assistant IA] › header**

- « Fermer l’assistant » — link, → AC-Sites.dc.html

**aside(dialog)[Assistant IA]**

- « Parler à un humain » — link, → AC-Support.dc.html
- « Ouvrir Villa Hammamet › » — link, → AC-FicheSite.dc.html
- « Voir le ticket » — link, → EX-Tickets.dc.html
- « Votre question➤ » — input, type=text, placeholder « Écrivez votre question… », groupe 1/2
- « Envoyer » — button, groupe 2/2

### Tables

- **table** — colonnes : Site | Client | Puissance | Raccordement | Statut | Production aujourd'hui | Dernière mesure | Données | Actions — 7 lignes — pagination « 1–7 sur 7 » 
  - actions de ligne : Villa Hammamet ×1 ; Actions pour Villa Hammamet ×1 ; Maison Korba ×1 ; Actions pour Maison Korba ×1 ; Résidence Nabeul Centre ×1 ; Actions pour Résidence Nabeul Centre ×1 ; Ferme Grombalia ×1 ; Actions pour Ferme Grombalia ×1 ; Dar Kélibia ×1 ; Actions pour Dar Kélibia ×1 ; Atelier Menzel Temime ×1 ; Actions pour Atelier Menzel Temime ×1 ; Kiosque Soliman ×1 ; Actions pour Kiosque Soliman ×1

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Actions pour Villa Hammamet » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Maison Korba » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Résidence Nabeul Centre » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Ferme Grombalia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Dar Kélibia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Atelier Menzel Temime » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Kiosque Soliman » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « + Ajouter un site », « Statut : Tous ▾ », « Client ▾ », « Raccordement ▾ », « Exploitant ▾ », « Envoyer »

### États conditionnels du gabarit (`sc-if`)

- `{{ r.open }}` — Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAffecter un exploitant — contrôles : Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : menuAt, notif

Régions ARIA : status, dialog « Assistant IA »

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « Villa Hammamet Données manquantes Aucune mesure depuis 11:35 » ; empty « Aucune mesure depuis 11:35 : la production manquante n’est p » ; empty « Factures à valider ce mois ? Interventions de demain Votre q » ; empty « L’assistant ne fait aucune action à votre place et ne voit q »

<details><summary>177 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Sites
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- 7
- Liste
- Carte · P2
- + Ajouter un site
- Statut : Tous ▾
- Client ▾
- Raccordement ▾
- Exploitant ▾
- Site
- Client
- Puissance
- Raccordement
- Statut
- Production aujourd'hui
- Dernière mesure
- Données
- Actions
- Villa Hammamet
- Hammamet
- Famille Gharbi
- 10
- kWc
- Triphasé
- Hors ligne
- 19,8 kWh
- 07/12 11:35
- Données manquantes
- ⋯
- Maison Korba
- Korba
- Famille Mabrouk
- En défaut
- 21,4 kWh
- 07/12 14:45
- Complètes
- Résidence Nabeul Centre
- Nabeul
- Syndic Ennour
- 15
- En service
- 58,2 kWh
- Ferme Grombalia
- Grombalia
- Ferme Ben Ammar
- 8
- 30,1 kWh
- Dar Kélibia
- Kélibia
- Famille Toumi
- 6
- Monophasé
- 24,6 kWh
- Estimées
- Atelier Menzel Temime
- Menzel Temime
- Atelier Sassi
- 22,9 kWh
- Kiosque Soliman
- Soliman
- Kiosque Hamdi
- En mise en service
- —
- 07/12 14:30
- 1–7 sur 7
- Assistant STARK
- Cap Bon Énergie · vos 7 sites
- Répond en quelques secondes
- ×
- Parler à un humain
- Aujourd’hui, 21:36
- Quels sites ont produit moins que prévu cette semaine ?
- ✦ Généré par IA
- Deux sites sont en dessous de leur production habituelle (30/11 – 06/12) :
- −18 %
- Alarme critique onduleur depuis 12:33 (défaut d’isolement).
- Aucune mesure depuis 11:35 : la production manquante n’est pas comptée.
- Ouvrir Villa Hammamet ›
- À vérifier avant toute décision.
- Crée un ticket pour Korba.
- Je ne peux pas créer de ticket moi-même. Un ticket existe déjà :
- TK-2026-1042
- , critique, non affecté depuis 2 h 14.
- Voir le ticket
- Prévenir l’exploitant
- Factures à valider ce mois ?
- Interventions de demain
- Votre question
- ➤
- L’assistant ne fait aucune action à votre place et ne voit que les données de votre entreprise.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Rechercher un site
- Rechercher un site, un client, une ville…
- Actions pour Villa Hammamet
- Actions pour Maison Korba
- Actions pour Résidence Nabeul Centre
- Actions pour Ferme Grombalia
- Actions pour Dar Kélibia
- Actions pour Atelier Menzel Temime
- Actions pour Kiosque Soliman
- Assistant IA
- Fermer l’assistant
- Écrivez votre question…
- Envoyer
- <!DOCTYPE html>
- Admin client – Assistant IA
- Ouvrir la fiche du site
- Voir l’énergie
- Tickets du site
- Vérifier les sources
- Modifier le site
- Affecter un exploitant
- Désactiver le site
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAffecter un exploitantDésactiver le site

</details>

---

## Admin client – Support

- Fichier : `STARK — Conception design - Admin client – Support.html`
- Rôle : **admin** · Titre : Support P2 · Route : `/v2/admin/support` · Composant partagé : support
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : link 18 · toggle 1 · chip 1 · button 6 · input 2 · select 2 · textarea 1 · disclosure 3

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Support P2]**

- « Aller aux tickets › » — link, → EX-Tickets.dc.html

**main[Support P2] › section[Parler à un humain]**

- « Démarrer la discussion » — button

**main[Support P2] › section[Écrire une demande]**

- « + Nouvelle demande » — link, → #nouvelle-demande

**main[Support P2] › section[Assistant IA]**

- « Poser une question › » — link, → AC-Assistant.dc.html

**main[Support P2] › section[Prolonger l’essai gratuit de 15 jours]**

- « RépondreEnvoyer » — input, type=text, placeholder « Répondre au support… », groupe 1/2
- « Envoyer » — button, groupe 2/2

**main[Support P2] › section[Nouvelle demande]**

- « Catégorie » — select, options : Compte et accès / Données et mesures / Rapports et exports / Factures estimées / Autre question
- « Site concerné (facultatif) » — select, options : Aucun site en particulier / Maison Korba / Villa Hammamet / Ferme Menzel Temime / Atelier Nabeul / Résidence Kélibia
- « Objet » — input, type=text, placeholder « Ex. : un utilisateur ne reçoit pas son e-mail »
- « Description » — textarea, placeholder « Décrivez ce qui se passe et depuis quand. »
- « + Ajouter une capture d’écran » — button
- « Annuler » — button, groupe 1/2
- « Envoyer la demande » — button, groupe 2/2

**main[Support P2] › section[Questions fréquentes]**

- « Pourquoi certaines valeurs affichent « Données manquantes » ? » — disclosure
- « Que se passe-t-il à la fin des 15 jours d’essai ? » — disclosure
- « L’assistant IA peut-il agir à ma place ? » — disclosure

### Tables

- **Mes demandes** — colonnes : Demande | Statut | Dernière activité — 3 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Démarrer la discussion », « Envoyer », « + Ajouter une capture d’écran », « Annuler », « Envoyer la demande », « Pourquoi certaines valeurs affichent « Données manquantes » ? », « Que se passe-t-il à la fin des 15 jours d’essai ? », « L’assistant IA peut-il agir à ma place ? »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; read-only « Support P2 Une question sur la plateforme ? L’équipe STARK v » ; read-only « Une question sur la plateforme ? L’équipe STARK vous répond. » ; waiting « Prolonger l’essai gratuit de 15 jours SUP-2026-0185 · Compte » ; waiting « Prolonger l’essai gratuit de 15 jours En attente STARK » ; waiting « En attente STARK » ; empty « Site concerné (facultatif) Aucun site en particulier Maison  » ; empty « Aucun site en particulier »

<details><summary>135 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Support
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Une question sur la plateforme ? L’équipe STARK vous répond. Le support reste disponible en lecture seule.
- Un problème sur une installation (panne, alarme, production en baisse) ? Il se traite par un ticket, pas par le support.
- Aller aux tickets ›
- Parler à un humain
- Discussion en direct avec un conseiller STARK. Du lundi au samedi, 08:00 – 18:00.
- 2 conseillers disponibles · attente estimée 5 min
- Démarrer la discussion
- Écrire une demande
- Réponse écrite sous 1 jour ouvré. Suivez-la dans « Mes demandes ».
- + Nouvelle demande
- Assistant IA
- Réponse immédiate sur vos données. Il ne remplace pas un conseiller.
- Poser une question ›
- ✦ Généré par IA · À vérifier avant toute décision
- Mes demandes
- 3 demandes · toute votre entreprise
- Demande
- Statut
- Dernière activité
- Prolonger l’essai gratuit de 15 jours
- SUP-2026-0185 · Compte et accès
- En attente STARK
- Aujourd’hui, 14:02
- Un utilisateur ne reçoit pas son e-mail d’invitation
- SUP-2026-0179 · Compte et accès
- Réponse reçue
- Hier, 17:30
- Écart entre facture estimée et facture STEG
- SUP-2026-0158 · Factures estimées
- Résolu
- 25/11
- SUP-2026-0185 · ouverte le 03/12 à 15:20
- Notre essai se termine demain. Nous avons besoin de quelques jours de plus pour terminer la mise en service.
- SK
- Sana K. · Support STARK
- Bien reçu. Votre demande est transmise au responsable STARK qui peut prolonger l’essai. Réponse sous 24 h.
- Répondre
- Envoyer
- Nouvelle demande
- Catégorie
- Compte et accès
- Données et mesures
- Rapports et exports
- Factures estimées
- Autre question
- Site concerné
- (facultatif)
- Aucun site en particulier
- Maison Korba
- Villa Hammamet
- Ferme Menzel Temime
- Atelier Nabeul
- Résidence Kélibia
- Objet
- Description
- + Ajouter une capture d’écran
- Annuler
- Envoyer la demande
- Copie envoyée à h.ayari@exemple.tn
- Questions fréquentes
- Pourquoi certaines valeurs affichent « Données manquantes » ?
- Quand un compteur n’envoie plus de mesures, la période n’est jamais comptée comme zéro. Elle apparaît hachurée et les totaux indiquent qu’ils sont incomplets.
- Que se passe-t-il à la fin des 15 jours d’essai ?
- Le compte passe en lecture seule : vous consultez et exportez vos données, mais vous ne pouvez plus rien modifier. Seul STARK peut changer ce statut ; écrivez au support.
- L’assistant IA peut-il agir à ma place ?
- Non. Il répond et propose des liens, mais ne crée, ne modifie et ne ferme rien. Ses réponses sont à vérifier.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Répondre au support…
- Ex. : un utilisateur ne reçoit pas son e-mail
- Décrivez ce qui se passe et depuis quand.
- <!DOCTYPE html>
- Admin client – Support
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Factures à valider

- Fichier : `STARK — Conception design - Admin client — Factures à valider.html`
- Rôle : **admin** · Titre : Factures estimées à valider P2 · Route : `/v2/admin/factures` · Composant partagé : estimated-bills
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 15 · toggle 1 · chip 3 · button 4 · segment 4 · clickable 144 · disclosure 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]**

- « Toutes 8 » — segment, groupe 1/4
- « À valider 3 » — segment, groupe 2/4
- « Données manquantes 2 » — segment, groupe 3/4
- « Validées 3 » — segment, groupe 4/4

**main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]**

- « Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 » — clickable, groupe 1/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026 » — clickable, groupe 2/8, action de ligne
- « Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 » — clickable, groupe 3/8, action de ligne
- « Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 » — clickable, groupe 4/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026 » — clickable, groupe 5/8, action de ligne
- « Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 » — clickable, groupe 6/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026 » — clickable, groupe 7/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026 » — clickable, groupe 8/8, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]**

- « Famille Gharbi » — clickable, groupe 1/7, action de ligne
- « Famille Gharbi » — clickable, action de ligne
- « Villa Hammamet Hammamet » — clickable, groupe 2/7, action de ligne
- « Villa Hammamet » — clickable, groupe 1/2, action de ligne
- « Hammamet » — clickable, groupe 2/2, action de ligne
- « Hammamet » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 3/7, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « Montant incomplet » — clickable, groupe 4/7, action de ligne
- « Montant incomplet » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ⚠ Non » — clickable, groupe 6/7, action de ligne
- « ⚠ Non » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 3/7, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « 10,255 DT » — clickable, groupe 4/7, action de ligne
- « 10,255 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]**

- « Syndic Ennour » — clickable, groupe 1/7, action de ligne
- « Syndic Ennour » — clickable, action de ligne
- « Résidence Nabeul Centre Nabeul » — clickable, groupe 2/7, action de ligne
- « Résidence Nabeul Centre » — clickable, groupe 1/2, action de ligne
- « Nabeul » — clickable, groupe 2/2, action de ligne
- « Nabeul » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 3/7, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « 68,184 DT » — clickable, groupe 4/7, action de ligne
- « 68,184 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]**

- « Famille Gharbi » — clickable, groupe 1/7, action de ligne
- « Famille Gharbi » — clickable, action de ligne
- « Villa Hammamet Hammamet » — clickable, groupe 2/7, action de ligne
- « Villa Hammamet » — clickable, groupe 1/2, action de ligne
- « Hammamet » — clickable, groupe 2/2, action de ligne
- « Hammamet » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 3/7, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « 25,651 DT » — clickable, groupe 4/7, action de ligne
- « 25,651 DT » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, groupe 5/7, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 3/7, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « Montant incomplet » — clickable, groupe 4/7, action de ligne
- « Montant incomplet » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ⚠ Non » — clickable, groupe 6/7, action de ligne
- « ⚠ Non » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]**

- « Syndic Ennour » — clickable, groupe 1/7, action de ligne
- « Syndic Ennour » — clickable, action de ligne
- « Résidence Nabeul Centre Nabeul » — clickable, groupe 2/7, action de ligne
- « Résidence Nabeul Centre » — clickable, groupe 1/2, action de ligne
- « Nabeul » — clickable, groupe 2/2, action de ligne
- « Nabeul » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 3/7, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « 157,833 DT » — clickable, groupe 4/7, action de ligne
- « 157,833 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/07/2026 – 31/08/2026 » — clickable, groupe 3/7, action de ligne
- « 01/07/2026 – 31/08/2026 » — clickable, action de ligne
- « 32,290 DT » — clickable, groupe 4/7, action de ligne
- « 32,290 DT » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, groupe 5/7, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/09/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/09/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/05/2026 – 30/06/2026 » — clickable, groupe 3/7, action de ligne
- « 01/05/2026 – 30/06/2026 » — clickable, action de ligne
- « 27,064 DT » — clickable, groupe 4/7, action de ligne
- « 27,064 DT » — clickable, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, groupe 5/7, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/07/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/07/2026 07:00 » — clickable, action de ligne

**aside(dialog)[Détail de l’estimation]**

- « Fermer » — button
- « Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026 » — disclosure
- « ✓ Valider ce REPORT » — chip, groupe 1/2
- « Refuser… » — chip, groupe 2/2
- « ⊘ Rejeter » — button
- « ✓ Valider l’estimation » — button

### Tables

- **Factures estimées à valider** — colonnes : Client | Site | Période ⇅ | Montant TTC | État | Données complètes | Calculée le — 8 lignes — pagination « 2026 – 31/12 » 

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « À valider 3 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Données manquantes 2 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Validées 3 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Villa Hammamet Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Villa Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « Résidence Nabeul Centre Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « Résidence Nabeul Centre » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « 68,184 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « 68,184 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → changement d’état : Syndic Ennour · Résidence Nabeul Centre / 640 kWh / 288 kWh / REPORT 0 kWh + injection / 352 kWh
- « Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Villa Hammamet Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Villa Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 25,651 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 25,651 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation] ; toast
- « Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « Résidence Nabeul Centre Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « Résidence Nabeul Centre » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « 157,833 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « 157,833 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
- « Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « 01/07/2026 – 31/08/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « 01/07/2026 – 31/08/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « 32,290 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « 32,290 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « 01/09/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « 01/09/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Toutes 8 », « Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026 », « Rania Toumi », « Rania Toumi », « Dar Kélibia Kélibia », « Dar Kélibia », « Kélibia », « Kélibia », « 01/11/2026 – 31/12/2026 », « 01/11/2026 – 31/12/2026 », « 10,255 DT », « 10,255 DT », « ◷ Calcul provisoire », « ◷ Calcul provisoire », « ◷ Calcul provisoire », « ✓ Oui », « ✓ Oui », « 08/12/2026 07:00 », « 08/12/2026 07:00 »

### États conditionnels du gabarit (`sc-if`)

- `{{ noRows }}` [empty] — Aucune estimation pour ce filtreEssayez « Toutes » pour revoir toute la liste.
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie
- `{{ open }}` [overlay, error, read-only] — {{ d.title }} {{ d.p }} {{ d.stLabel }} ⚠ Données manquantes Lecture seule × ESTIMATION {{ d.amount }} {{ d.am — contrôles : Fermer · ✓ Valider ce REPORT · Refuser… ·  · Annuler · Confirmer le rejet · ⊘ Rejeter · ✓ Valider l’estimation
- `{{ d.missing }}` — ⚠ Données manquantes
- `{{ d.hasRej }}` — {{ d.rej }}
- `{{ d.hasReal }}` — Facture réelle saisie par le client : {{ d.real }}
- `{{ d.complete }}` — Énergie importée{{ d.imp }} REPORT validé− {{ d.rep }} Énergie injectée− {{ d.inj }} Énergie nette facturable 
- `{{ d.missing }}` — Le détail n’est pas calculé : il manque des mesures sur cette période.{{ d.miss }} · {{ d.cov }}
- `{{ h.pending }}` — ✓ Valider ce REPORTRefuser…Un refus demande un motif, envoyé au client. — contrôles : ✓ Valider ce REPORT · Refuser…
- `{{ d.done }}` — ✓ Validée par {{ d.by }}
- `{{ d.rejecting }}` — Motif du rejet (obligatoire) Écrivez le motif du rejet. AnnulerConfirmer le rejet — contrôles :  · Annuler · Confirmer le rejet
- `{{ d.actions }}` [error] — ⊘ Rejeter ✓ Valider l’estimation ✓ Valider l’estimation Validation impossible : des mesures manquent sur cette — contrôles : ⊘ Rejeter · ✓ Valider l’estimation · ✓ Valider l’estimation
- `{{ d.cannot }}` — ✓ Valider l’estimation — contrôles : ✓ Valider l’estimation
- `{{ d.complete }}` — ✓ Valider l’estimation — contrôles : ✓ Valider l’estimation
- `{{ d.missing }}` [error] — Validation impossible : des mesures manquent sur cette période.
- `{{ d.missing }}` [error] — Validation impossible : des mesures manquent sur cette période.
- `{{ hasToast }}` [toast] — ✓{{ toast }}× — contrôles : Fermer

Clés d’état : done, filter, sel, repOk, rejecting, toast, notif

Régions ARIA : status, dialog « Détail de l’estimation »

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; read-only « Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul p » ; read-only « Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul p » ; read-only « 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule » ; read-only « Lecture seule » ; waiting « ◷ En attente de validation »

<details><summary>316 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Factures à valider
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Factures estimées à valider
- Estimations de vos clients. Vérifiez le détail puis validez ou rejetez.
- Toutes
- 8
- À valider
- Données manquantes
- 2
- Validées
- Client
- Site
- Période ↓
- Montant TTC
- État
- Données complètes
- Calculée le
- Famille Gharbi
- Villa Hammamet
- Hammamet
- 01/11/2026 – 31/12/2026
- Montant incomplet
- ◷ Calcul provisoire
- ⚠ Non
- 08/12/2026 07:00
- Rania Toumi
- Dar Kélibia
- Kélibia
- 10,255 DT
- ✓ Oui
- Syndic Ennour
- Résidence Nabeul Centre
- Nabeul
- 68,184 DT
- 01/09/2026 – 31/10/2026
- 25,651 DT
- ✓ Estimation validée
- 01/11/2026 07:00
- 157,833 DT
- 01/07/2026 – 31/08/2026
- 32,290 DT
- 01/09/2026 07:00
- 01/05/2026 – 30/06/2026
- 27,064 DT
- ⚖ Comparée à la facture réelle
- 01/07/2026 07:00
- Montants calculés avec la grille d’exemple EX-2026.1 (tarifs fictifs). Une estimation avec des mesures manquantes n’a pas de montant et ne peut pas être validée.
- Rania Toumi · Dar Kélibia
- Lecture seule
- ×
- ESTIMATION
- Toutes taxes comprises (TTC)
- ↓
- Énergie importée
- 236 kWh
- Achetée au réseau
- ↑
- Énergie injectée
- 151 kWh
- Envoyée au réseau
- ◎
- Crédit disponible
- 209 kWh
- REPORT 58 kWh + injection
- €
- Nette facturable
- 27 kWh
- max(import − crédit, 0)
- Détail du calcul
- · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026
- REPORT validé
- −
- 58 kWh
- Énergie nette facturable
- max(importée − crédit, 0)
- Tranche 1 · de 0 à 200 kWh
- 27 kWh × 0,120 DT / kWh
- 3,240 DT
- Tranche 2 · de 200 à 600 kWh
- 0 kWh × 0,190 DT / kWh
- 0,000 DT
- Tranche 3 · au-delà de 600 kWh
- 0 kWh × 0,290 DT / kWh
- Redevance fixe (exemple)
- 4,500 DT
- Location du compteur (exemple)
- 1,200 DT
- Taxe locale (exemple) · 0,005 DT / kWh
- 0,135 DT
- Sous-total hors taxes
- 9,075 DT
- TVA (exemple) 13 %
- 1,180 DT
- Total estimé TTC
- REPORT à transférer
- max(crédit − importée, 0) · reporté sur la période suivante
- 0 kWh
- Historique du REPORT
- Facture du 01/09 au 31/10/2026
- ·
- Version 2
- ◷ En attente de validation
- 61 kWh
- Correction envoyée par Rania Toumi le 08/12/2026 20:31 · la version 1 (58 kWh) reste utilisée en attendant
- ✓ Valider ce REPORT
- Refuser…
- Un refus demande un motif, envoyé au client.
- Version 1
- ✓ Validé
- Saisi par Rania Toumi le 11/11/2026 · justificatif joint
- Facture du 01/07 au 31/08/2026
- 95 kWh
- Saisi par l’exploitant Med Trabelsi le 15/09/2026 · « Cliente sans accès internet ce mois-là »
- Facture du 01/05 au 30/06/2026
- 102 kWh
- Version 1 (120 kWh) remplacée le 14/07/2026 · conservée dans l’historique
- ⊘ Rejeter
- ✓ Valider l’estimation
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Filtrer les estimations
- Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026
- Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026
- Détail de l’estimation
- Fermer
- <!DOCTYPE html>
- Admin client – Factures à valider
- Aucune estimation pour ce filtre
- Essayez « Toutes » pour revoir toute la liste.
- Notifications
- Tout marquer comme lu
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- ⚠ Données manquantes
- Facture réelle saisie par le client :
- Le détail n’est pas calculé : il manque des mesures sur cette période.
- Motif du rejet (obligatoire)
- Écrivez le motif du rejet.
- Annuler
- Confirmer le rejet
- Validation impossible : des mesures manquent sur cette période.
- Cap Bon Énergie
- 33 jours mesurés sur 37
- Sans mesure du 03/12/2026 au 07/12/2026
- Sana Ferchichi le 03/11/2026 11:05
- 58 jours mesurés sur 61
- Sans mesure du 14/09/2026 au 16/09/2026
- Rejetée par Sana Ferchichi le 04/11/2026 : « REPORT de septembre à confirmer avec le syndic. »
- Med Trabelsi le 02/09/2026 10:15
- Med Trabelsi le 02/07/2026 09:40
- 28,410 DT
- Atelier Sud
- Atelier Kairouan Sud
- Kairouan
- Kairouan PV Services
- 49 jours mesurés sur 61
- Sans mesure du 20/10/2026 au 31/10/2026
- Société Sfax Nord
- Centre commercial Sfax Nord
- Sfax
- Djerba Sun Install
- Tranche
- · au-delà de
- · de
- 92 kWh
- Saisi par Famille Gharbi le 09/11/2026
- 140 kWh
- Saisi par Famille Gharbi le 07/09/2026
- 210 kWh
- Saisi par Syndic Ennour le 06/09/2026
- Aucun REPORT
- ◷ À saisir
- Le crédit de nov.–déc. ne compte que l’injection.
- vous, à l’instant
- Validé à l’instant · remplace la version 1 (58 kWh)
- 10px 12px
- 1px solid #f3d7a6
- REPORT validé · Rania Toumi, 61 kWh
- Des mesures manquent : aucun montant n’est calculé avec des zéros.
- Partiel :
- Non calculé
- REPORT
- + injection
- Estimation validée ·
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- Famille Gharbi · Villa Hammamet
- 268 kWh
- Partiel : 33 jours mesurés sur 37
- 160 kWh
- Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manquantes Lecture seule × ESTIMATION Montant incomplet Des mesures manquent : aucun montant n’est calculé avec des zéros. ↓Énergie im
- Syndic Ennour · Résidence Nabeul Centre
- 640 kWh
- 288 kWh
- REPORT 0 kWh + injection
- 352 kWh
- 200 kWh × 0,120 DT / kWh
- 24,000 DT
- 152 kWh × 0,190 DT / kWh
- 28,880 DT
- 1,760 DT
- 60,340 DT
- 7,844 DT
- —
- 742 kWh
- 466 kWh
- 606 kWh
- REPORT 140 kWh + injection
- 136 kWh
- 136 kWh × 0,120 DT / kWh
- 16,320 DT
- 0,680 DT
- 22,700 DT
- 2,951 DT
- ✓ Validée par
- Famille Gharbi · Villa Hammamet 01/09/2026 – 31/10/2026 ✓ Estimation validée Lecture seule × ESTIMATION 25,651 DT Toutes taxes comprises (TTC) ↓Énergie importée742 kWhAchetée au réseau↑Énergie injectée466 kWhEnvoyée au r
- 598 kWh
- Partiel : 58 jours mesurés sur 61
- 351 kWh
- Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes Lecture seule × ESTIMATION Montant incomplet Des mesures manquent : aucun montant n’est calculé avec des zéros. ↓Énergie importée
- 1 820 kWh
- 905 kWh
- 1 115 kWh
- REPORT 210 kWh + injection
- 705 kWh
- 400 kWh × 0,190 DT / kWh
- 76,000 DT
- 105 kWh × 0,290 DT / kWh
- 30,450 DT
- 3,525 DT
- 139,675 DT
- 18,158 DT
- Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lecture seule × ESTIMATION 157,833 DT Toutes taxes comprises (TTC) Rejetée par Sana Ferchichi le 04/11/2026 : « REPORT de septembre à co
- 690 kWh
- 405 kWh
- 507 kWh
- REPORT 102 kWh + injection
- 183 kWh
- 183 kWh × 0,120 DT / kWh
- 21,960 DT
- 0,915 DT
- 28,575 DT
- 3,715 DT
- Rania Toumi · Dar Kélibia 01/07/2026 – 31/08/2026 ✓ Estimation validée Lecture seule × ESTIMATION 32,290 DT Toutes taxes comprises (TTC) ↓Énergie importée690 kWhAchetée au réseau↑Énergie injectée405 kWhEnvoyée au réseau◎
- 520 kWh
- 310 kWh
- 374 kWh
- REPORT 64 kWh + injection
- 146 kWh
- 64 kWh
- 146 kWh × 0,120 DT / kWh
- 17,520 DT
- 0,730 DT
- 23,950 DT
- 3,114 DT
- Rania Toumi · Dar Kélibia 01/05/2026 – 30/06/2026 ⚖ Comparée à la facture réelle Lecture seule × ESTIMATION 27,064 DT Toutes taxes comprises (TTC) Facture réelle saisie par le client : 28,410 DT ↓Énergie importée520 kWhA

</details>

---

## Admin client — Fiche site

- Fichier : `STARK — Conception design - Admin client — Fiche site.html`
- Rôle : **admin** · Titre : Villa Hammamet · Route : `/v2/admin/sites/villa-hammamet` · Composant partagé : site-file
- Canevas : 1440×1540 · langue fr · dir ltr
- Éléments par type : link 18 · toggle 1 · chip 1 · button 14 · tab 5 · segment 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Sites » — link, → AC-Sites.dc.html
- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**main[Villa Hammamet] › section[Villa Hammamet]**

- « Modifier » — button, groupe 1/2
- « Vérifier les sources » — button, groupe 2/2

**main[Villa Hammamet] › div(tablist)**

- « Aperçu » — tab, groupe 1/5
- « Équipements (4) » — tab, groupe 2/5
- « Sources de mesure (4) » — tab, groupe 3/5
- « Photos et documents (9) » — tab, groupe 4/5
- « Historique MES » — tab, groupe 5/5

**main[Villa Hammamet] › section[Informations]**

- « Famille Gharbi » — link

**main[Villa Hammamet] › section[Localisation] › div(group)[Type de carte]**

- « Plan » — segment, groupe 1/2
- « Satellite » — segment, groupe 2/2

**main[Villa Hammamet] › section[Localisation]**

- « Zoomer » — button, groupe 1/2
- « Dézoomer » — button, groupe 2/2
- « Plein écran » — button
- « Copier » — button
- « Itinéraire » — button, groupe 1/2
- « Voir tous mes sites » — link, → AC-Sites.dc.html, groupe 2/2

**main[Villa Hammamet] › section[Sources de mesure] › table**

- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne

**aside(dialog)[Résultat de la vérification]**

- « Fermer » — button
- « Relancer » — button, groupe 1/2
- « Créer un ticket » — link, → EX-Tickets.dc.html, groupe 2/2

### Tables

- **Sources de mesure** — colonnes : Équipement | N° de série | Mesure | Dernière mesure | Complétude 24 h | État |  — 4 lignes
  - actions de ligne : Vérifier ×4

### Graphiques

- **Aujourd'hui · Production et consommation** — type area (664×220) — séries : Production #3f65ae, Consommation #f6c344 — aria : Courbe du jour : production et consommation jusqu'à 11 h 35, puis données manquantes
- **graphique** — type bar+line (749×340) — séries : Production #3f65ae — légende : Villa Hammamet · Hors ligne — aria : Carte : Villa Hammamet, route touristique, à 300 m de la mer

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Satellite » (main[Villa Hammamet] › section[Localisation] › div(group)[Type de carte]) → panel
- « Vérifier » (main[Villa Hammamet] › section[Sources de mesure] › table) → changement d’état : Growatt MOD 10KTL3-X · GRT3A21045 / Villa Hammamet · Production / Complétude 24 h : 48%. Ces périodes ne sont pas comptées comme zéro.
- « Vérifier » (main[Villa Hammamet] › section[Sources de mesure] › table) → changement d’état : PZEM-004T · PZ-0192 / Villa Hammamet · Consommation · Phase 1 / Puissance mesurée entre 0 et 3,6 kW, cohérente avec l’installation. / Complétude 24 h : 48%. Ces périodes ne sont pas comptées comme zéro.
- « Vérifier » (main[Villa Hammamet] › section[Sources de mesure] › table) → changement d’état : PZEM-004T · PZ-0193 / Villa Hammamet · Consommation · Phase 2 / Puissance mesurée entre 0 et 3,6 kW, cohérente avec l’installation. / Complétude 24 h : 48%. Ces périodes ne sont pas comptées comme zéro.
- « Vérifier » (main[Villa Hammamet] › section[Sources de mesure] › table) → changement d’état : PZEM-004T · PZ-0194 / Villa Hammamet · Consommation · Phase 3 / Dernière mesure à 10:58 : retard de plus de 30 min. / Puissance mesurée entre 0 et 3,6 kW, cohérente avec l’installation. / Complétude 24 h : 45%. Ces périodes ne sont pas comptées comme zéro.

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Modifier », « Vérifier les sources », « Aperçu », « Équipements (4) », « Sources de mesure (4) », « Photos et documents (9) », « Historique MES », « Famille Gharbi », « Plan », « Zoomer », « Dézoomer », « Plein écran », « Copier », « Itinéraire », « Fermer »

### États conditionnels du gabarit (`sc-if`)

- `{{ isPlan }}` — Route touristique Parc Hammamet Golfe de Hammamet
- `{{ isSat }}` — 
- `{{ chkOpen }}` [overlay, empty, toast] — Vérification{{ chk.title }}{{ chk.sub }} × {{ chk.summary }}Vérifié à {{ chk.time }} {{ it.icon }}{{ it.label  — contrôles : Fermer · Relancer · Créer un ticket
- `{{ chk.hasIssue }}` — Créer un ticket — contrôles : Créer un ticket
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : chkRun, notif, map, chk

Régions ARIA : dialog « Résultat de la vérification », status

États détectés dans le texte : empty « ✕ Réception des mesures Aucune mesure depuis le 07/12/2026 1 » ; empty « Réception des mesures Aucune mesure depuis le 07/12/2026 11: » ; empty « Aucune mesure depuis le 07/12/2026 11:35. Vérifiez la passer » ; empty « ✓ Compteur d’énergie Index toujours croissant, aucune remise » ; empty « Compteur d’énergie Index toujours croissant, aucune remise à » ; empty « Index toujours croissant, aucune remise à zéro. » ; empty « La vérification lit les mesures reçues. Elle ne modifie aucu »

<details><summary>208 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- › Villa Hammamet
- Fiche site
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Villa Hammamet
- Hors ligne depuis 3 h 12
- 10 kWc · Triphasé · Route touristique, Hammamet · Client : Famille Gharbi · Exploitant : Med Trabelsi
- Modifier
- Vérifier les sources
- Aperçu
- Équipements (4)
- Sources de mesure (4)
- Photos et documents (9)
- Historique MES
- Aujourd'hui · Production et consommation
- ⚠ Données manquantes depuis 11:35
- Données manquantes
- 00:00
- 06:00
- 12:00
- 14:47
- 18:00
- 23:45
- Production
- 19,8 kWh
- Autoconsommation
- 6,9 kWh
- Injection
- 12,9 kWh
- Complément STEG
- 4,3 kWh
- Informations
- Client lié
- Famille Gharbi
- · accès client actif
- Mise en service
- 14/10/2026 · validée par Med Trabelsi
- Installateur
- Anis Bouzid
- Coordonnées
- 36,4002 · 10,6167
- Prochaine maintenance
- 14/04/2027
- Route touristique
- Parc
- Hammamet
- Golfe de Hammamet
- Villa Hammamet · Hors ligne
- Plan
- Satellite
- +
- −
- Carte illustrative · fournisseur de carte à choisir
- Localisation
- Route touristique, Hammamet
- Gouvernorat de Nabeul
- Copier
- Orientation des panneaux
- Sud · inclinaison 30°
- Accès technicien
- Portail côté route, clé chez le client
- Distance de l’exploitant
- 12 km · environ 20 min
- Itinéraire
- Voir tous mes sites
- Sources de mesure
- Équipement
- N° de série
- Mesure
- Dernière mesure
- Complétude 24 h
- État
- Growatt MOD 10KTL3-X
- GRT3A21045
- 07/12/2026 11:35
- 48%
- Hors ligne
- Vérifier
- PZEM-004T
- PZ-0192
- Consommation · Phase 1
- PZ-0193
- Consommation · Phase 2
- PZ-0194
- Consommation · Phase 3
- 07/12/2026 10:58
- 45%
- En retard
- Vérification
- Toutes les sources (4) · 10 kWc · Triphasé
- ×
- 2 points à traiter
- Vérifié à
- ✕
- Réception des mesures
- Aucune mesure depuis le 07/12/2026 11:35. Vérifiez la passerelle et la connexion internet.
- ✓
- Horodatage
- Heure de l’équipement alignée sur la plateforme (écart inférieur à 1 s).
- Compteur d’énergie
- Index toujours croissant, aucune remise à zéro.
- Valeurs plausibles
- Puissance mesurée entre 0 et 10,4 kW, cohérente avec l’installation.
- !
- Complétude sur 7 jours
- 2 trous de mesure : depuis 11:35 aujourd’hui, et la phase 3 le 03/12. Ces périodes ne sont pas comptées comme zéro.
- Phases
- Les 3 phases sont présentes.
- La vérification lit les mesures reçues. Elle ne modifie aucune donnée et n’agit pas sur l’équipement.
- Relancer
- Créer un ticket
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Courbe du jour : production et consommation jusqu'à 11 h 35, puis données manquantes
- Carte : Villa Hammamet, route touristique, à 300 m de la mer
- Type de carte
- Zoomer
- Dézoomer
- Plein écran
- Résultat de la vérification
- Fermer
- <!DOCTYPE html>
- Admin client – Fiche site Villa Hammamet
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- 2 trous de mesure : depuis 11:35 aujourd’hui, et la phase 3 le 03/12.
- 10,4 kW
- Aucune mesure depuis le
- . Vérifiez la passerelle et la connexion internet.
- Dernière mesure à
- : retard de plus de 30 min.
- Dernière mesure reçue il y a 4 min.
- Ces périodes ne sont pas comptées comme zéro.
- Elles restent signalées « Estimées ».
- 100 % des mesures attendues sont présentes.
- Puissance mesurée entre 0 et
- , cohérente avec l’installation.
- Aucun problème détecté
- points à traiter
- point à traiter
- Villa Hammamet ·
- Complétude 24 h :
- 3,6 kW
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- Growatt MOD 10KTL3-X · GRT3A21045
- Villa Hammamet · Production
- Complétude 24 h : 48%. Ces périodes ne sont pas comptées comme zéro.
- PZEM-004T · PZ-0192
- Villa Hammamet · Consommation · Phase 1
- Puissance mesurée entre 0 et 3,6 kW, cohérente avec l’installation.
- PZEM-004T · PZ-0193
- Villa Hammamet · Consommation · Phase 2
- PZEM-004T · PZ-0194
- Villa Hammamet · Consommation · Phase 3
- Dernière mesure à 10:58 : retard de plus de 30 min.
- Complétude 24 h : 45%. Ces périodes ne sont pas comptées comme zéro.

</details>

---

## Admin client — Historique d’accès

- Fichier : `STARK — Conception design - Admin client — Historique d’accès.html`
- Rôle : **admin** · Titre : Historique d’accès · Route : `/v2/admin/acces` · Composant partagé : access-history
- Canevas : 1440×960 · langue fr · dir ltr
- Éléments par type : link 15 · toggle 1 · chip 1 · button 5 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Historique d’accès]**

- « Exporter ▾ » — disclosure
- « Rechercher un utilisateur » — input, type=search, placeholder « Rechercher un utilisateur », groupe 1/5
- « Utilisateur ▾ » — button, groupe 2/5
- « Rôle ▾ » — button, groupe 3/5
- « Résultat ▾ » — button, groupe 4/5
- « 7 derniers jours ▾ » — button, groupe 5/5

**main[Historique d’accès] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

### Tables

- **table** — colonnes : Date et heure | Utilisateur | Rôle | Appareil | Adresse IP | Résultat — 8 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Historique d’accès]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Utilisateur ▾ », « Rôle ▾ », « Résultat ▾ », « 7 derniers jours ▾ »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man » ; error « Après 3 échecs, la connexion est bloquée 15 minutes. Les adr »

<details><summary>130 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Historique d’accès
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Connexions des utilisateurs de votre entreprise, sur les 90 derniers jours.
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Utilisateur ▾
- Rôle ▾
- Résultat ▾
- 7 derniers jours ▾
- Date et heure
- Utilisateur
- Rôle
- Appareil
- Adresse IP
- Résultat
- 08/12/2026 08:41
- Sana Ferchichi
- s.ferchichi@exemple.tn
- Admin client
- Chrome · Windows
- 196.203.•••.12
- Réussie
- 08/12/2026 07:58
- Rami Jlassi
- r.jlassi@exemple.tn
- Technicien
- Application · Android
- 41.226.•••.87
- 07/12/2026 22:13
- Inconnu
- k.ayed@exemple.tn
- —
- Firefox · Linux
- 102.157.•••.4
- Échouée
- 07/12/2026 22:12
- Bloquée
- 07/12/2026 18:05
- Med Trabelsi
- m.trabelsi@exemple.tn
- Exploitant
- Safari · macOS
- 196.203.•••.40
- 07/12/2026 09:30
- Anis Bouzid
- a.bouzid@exemple.tn
- Installateur
- Chrome · Android
- 197.14.•••.221
- 06/12/2026 19:47
- Famille Gharbi
- gharbi@exemple.tn
- Client final
- Application · iOS
- 41.62.•••.9
- Après 3 échecs, la connexion est bloquée 15 minutes. Les adresses IP sont masquées en partie.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Rechercher un utilisateur
- <!DOCTYPE html>
- Admin client – Historique d’accès
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Admin client — IA de mon organisation

- Fichier : `STARK — Conception design - Admin client — IA de mon organisation.html`
- Rôle : **admin** · Titre : IA de mon organisation W7 · Route : `/v2/admin/ia`
- Canevas : 1440×1100 · langue fr · dir ltr
- Éléments par type : link 15 · toggle 11 · chip 1 · button 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[IA de mon organisation W7] › section[Accès à l’assistant]**

- (sans libellé) — toggle
- (sans libellé) — toggle
- (sans libellé) — toggle
- (sans libellé) — toggle
- (sans libellé) — toggle
- (sans libellé) — toggle

**main[IA de mon organisation W7] › section[Règles fixes]**

- (sans libellé) — toggle
- (sans libellé) — toggle
- (sans libellé) — toggle
- (sans libellé) — toggle

**main[IA de mon organisation W7] › section**

- « Voir les conversations récentes » — button

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « toggle », « toggle », « toggle », « toggle », « toggle », « toggle », « toggle », « toggle », « toggle », « toggle », « Voir les conversations récentes »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « Aucune action technique par l’IA Elle ne crée, ne modifie et » ; empty « Aucune action technique par l’IA Elle ne crée, ne modifie et » ; empty « Aucune action technique par l’IA »

<details><summary>108 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › IA de mon organisation
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Réglez l’assistant IA pour votre entreprise. Certaines règles sont fixées par STARK et ne peuvent pas être changées.
- Questions ce mois
- 214
- par 9 utilisateurs
- Transmises à un humain
- 11
- 5 % des conversations
- Clients ayant refusé l’IA
- sur 26 clients
- Accès à l’assistant
- Assistant activé
- Pour toute l’organisation
- Admin client
- Vous
- Exploitants
- Med Trabelsi, Ines Gharsalli
- Techniciens
- Dans l’application mobile
- Installateurs
- Anis Bouzid
- Clients finaux
- Chaque client peut refuser l’IA dans son compte
- Règles fixes
- Mention « Généré par IA » sur chaque réponse
- Imposé par STARK
- Rappel « À vérifier avant toute décision »
- Bouton « Parler à un humain » toujours visible
- Aucune action technique par l’IA
- Elle ne crée, ne modifie et ne ferme rien
- Ce que l’IA peut lire
- Uniquement les données de Cap Bon Énergie
- Mesures et bilans de vos 7 sites
- Tickets, interventions et planning
- Factures estimées
- Jamais les données d’une autre entreprise
- Voir les conversations récentes
- Langue des réponses
- Français
- العربية
- English
- Par défaut, l’IA répond dans la langue de l’utilisateur.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Admin client – IA de mon organisation
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Interventions

- Fichier : `STARK — Conception design - Admin client — Interventions.html`
- Rôle : **admin** · Titre : Interventions P2 · Route : `/v2/admin/interventions` · Composant partagé : interventions
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 18 · toggle 1 · chip 3 · button 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Interventions P2] › div(tablist)**

- « À venir (3) » — link, groupe 1/3
- « En cours (1) » — link, groupe 2/3
- « Terminées (18) » — link, groupe 3/3

**main[Interventions P2] › section[Rapport d’intervention]**

- « Voir les photos (4) » — chip, groupe 1/2
- « Télécharger le PDF » — chip, export PDF, groupe 2/2

### Tables

- **table** — colonnes : Date | Site | Motif | Technicien | Statut — 4 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « À venir (3) », « En cours (1) », « Terminées (18) », « Voir les photos (4) », « Télécharger le PDF »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>109 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Interventions
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Interventions des techniciens sur vos sites : planifiées, en cours et terminées.
- À venir (3)
- En cours (1)
- Terminées (18)
- Date
- Site
- Motif
- Technicien
- Statut
- Aujourd’hui
- 14:00 – 16:00
- Villa Hammamet
- Site hors ligne · passerelle
- Rami Jlassi
- En route
- 09/12
- 09:00 – 11:00
- Phase 3 sans réponse
- Planifiée
- 10/12
- 08:30 – 12:00
- Kiosque Soliman
- Fin de mise en service
- Anis Bouzid
- 15/12
- à confirmer
- Maison Korba
- Défaut d’isolement onduleur
- Non affecté
- À planifier
- Rapport d’intervention
- Terminée
- INT-2026-0318 · Ferme Grombalia · 04/12 · Sami Ben Salem
- Nettoyage des panneaux et contrôle des connecteurs
- Constat
- Poussière importante, 2 connecteurs MC4 serrés
- Durée sur place
- 1 h 40
- Résultat
- Production +6 % le lendemain
- Voir les photos (4)
- Télécharger le PDF
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Admin client – Interventions
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Journal d’audit

- Fichier : `STARK — Conception design - Admin client — Journal d’audit.html`
- Rôle : **admin** · Titre : Journal d’audit · Route : `/v2/admin/audit` · Composant partagé : audit
- Canevas : 1440×960 · langue fr · dir ltr
- Éléments par type : link 15 · toggle 1 · chip 1 · button 5 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Journal d’audit]**

- « Exporter ▾ » — disclosure
- « Rechercher dans le journal » — input, type=search, placeholder « Rechercher dans le journal », groupe 1/5
- « Utilisateur ▾ » — button, groupe 2/5
- « Type d’action ▾ » — button, groupe 3/5
- « Objet ▾ » — button, groupe 4/5
- « 30 derniers jours ▾ » — button, groupe 5/5

**main[Journal d’audit] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

### Tables

- **table** — colonnes : Date et heure | Utilisateur | Action | Objet | Détail — 8 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Journal d’audit]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Utilisateur ▾ », « Type d’action ▾ », « Objet ▾ », « 30 derniers jours ▾ »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>129 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Journal d’audit
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Toutes les modifications faites dans votre entreprise : qui, quand, quoi. Le journal ne peut pas être modifié.
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Utilisateur ▾
- Type d’action ▾
- Objet ▾
- 30 derniers jours ▾
- Date et heure
- Utilisateur
- Action
- Objet
- Détail
- 08/12/2026 08:52
- Sana Ferchichi
- Modification
- Site · Dar Kélibia
- Puissance :
- 5 kWc
- →
- 6 kWc
- 07/12/2026 16:20
- Med Trabelsi
- Affectation
- Ticket TK-2026-1043
- Technicien :
- —
- Rami Jlassi
- 07/12/2026 15:02
- Invitation
- Invitation envoyée à k.ayed@exemple.tn (Technicien)
- 06/12/2026 11:15
- Validation
- MES · Atelier Menzel Temime
- Mise en service validée
- 05/12/2026 10:41
- Paramètre
- Installateurs :
- activé
- désactivé
- 04/12/2026 17:30
- Statut
- Organisation
- Essai gratuit : fin le
- 04/12
- 08/12
- 03/12/2026 09:12
- Anis Bouzid
- Création
- Site · Kiosque Soliman
- Site créé, 3 kWc, monophasé
- 01/12/2026 06:00
- Système
- Automatique
- Bilan mensuel de novembre généré
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Rechercher dans le journal
- <!DOCTYPE html>
- Admin client – Journal d’audit
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Admin client — Mon organisation

- Fichier : `STARK — Conception design - Admin client — Mon organisation.html`
- Rôle : **admin** · Titre : Votre essai se termine demain, le 08/12/2026 · Route : `/v2/admin/organisation`
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 16 · toggle 1 · chip 1 · button 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**main[Votre essai se termine demain, le 08/12/2026] › section[Comment activer mon compte ?]**

- « Écrire à STARK » — link, → mailto:support@stark.tn, groupe 1/2
- « +216 71 000 000 » — link, → tel:+21671000000, groupe 2/2

**main[Votre essai se termine demain, le 08/12/2026] › section[Et si l'essai se termine ?]**

- « + Ajouter un site » — button, désactivé

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

États détectés dans le texte : empty « Pour continuer à créer et modifier, demandez l'activation de » ; read-only « Votre compte passe en lecture seule : vos sites, mesures et  » ; read-only « lecture seule » ; read-only « Exemple : + Ajouter un site Compte en lecture seule » ; read-only « Compte en lecture seule »

<details><summary>95 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Mon organisation
- lun. 07/12/2026
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- 1
- jour restant
- Essai gratuit
- Votre essai se termine demain, le 08/12/2026
- Pour continuer à créer et modifier, demandez l'activation de votre compte à STARK. L'activation est faite par l'équipe STARK, aucun paiement ne se fait sur la plateforme.
- Comment activer mon compte ?
- Contactez l'équipe STARK par e-mail ou par téléphone.
- STARK vous indique les modalités et confirme votre activation.
- Votre statut passe à « Actif » : toutes les fonctions restent disponibles.
- Écrire à STARK
- +216 71 000 000
- support@stark.tn · du lundi au vendredi, 8:30 – 17:30
- (coordonnées à confirmer)
- Et si l'essai se termine ?
- Votre compte passe en
- lecture seule
- : vos sites, mesures et historiques restent visibles, mais les boutons créer, modifier et supprimer sont désactivés.
- Exemple :
- + Ajouter un site
- Compte en lecture seule
- Mon entreprise
- Raison sociale
- Cap Bon Énergie SARL · B2B
- Matricule fiscal
- 1532478/B/M/000
- Adresse
- Rue Habib Bourguiba, Nabeul
- Essai
- du 23/11/2026 au 08/12/2026
- Usage
- 7 sites · 12 utilisateurs
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- 14 jours écoulés sur 15
- <!DOCTYPE html>
- Admin client – Mon organisation
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Planning MES MNT

- Fichier : `STARK — Conception design - Admin client — Planning MES MNT.html`
- Rôle : **admin** · Titre : Planning MES/MNT P2 · Route : `/v2/admin/planning` · Composant partagé : planning
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 15 · toggle 1 · chip 4 · button 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Planning MES/MNT P2]**

- « ‹ Semaine précédente » — chip, groupe 1/3
- « Aujourd’hui » — chip, groupe 2/3
- « Semaine suivante › » — chip, groupe 3/3

### Tables

- **À planifier** — colonnes : Site | Type | Motif | Souhaité avant — 2 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « ‹ Semaine précédente », « Aujourd’hui », « Semaine suivante › »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>108 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Planning MES/MNT
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Mises en service (MES) et maintenances (MNT) de vos sites. L’exploitant planifie ; vous voyez tout.
- ‹ Semaine précédente
- Aujourd’hui
- Semaine suivante ›
- Semaine du 07 au 13 décembre 2026
- Mise en service
- Maintenance
- Lun 07
- MNT · 14:00
- Villa Hammamet
- Dépannage
- Mar 08
- MNT · 09:00
- Résidence Nabeul Centre
- Contrôle annuel
- Mer 09
- Phase 3
- Jeu 10
- MES · 08:30
- Kiosque Soliman
- Fin de MES
- Dar Kélibia
- Nettoyage
- Ven 11
- MES · 09:00
- Atelier Menzel Temime
- Extension 2 kWc
- Sam 12
- Dim 13
- À planifier
- 2 demandes
- Site
- Type
- Motif
- Souhaité avant
- Maison Korba
- MNT
- Défaut d’isolement onduleur
- 15/12
- Maintenance semestrielle
- 31/12
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Admin client – Planning MES/MNT
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Rapports

- Fichier : `STARK — Conception design - Admin client — Rapports.html`
- Rôle : **admin** · Titre : Rapports P2 · Route : `/v2/admin/rapports` · Composant partagé : reports
- Canevas : 1440×960 · langue fr · dir ltr
- Éléments par type : link 19 · toggle 1 · chip 1 · button 2 · select 3 · checkbox 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Rapports P2] › section[Rapports générés] › table**

- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne

**main[Rapports P2] › section[Créer un rapport]**

- « Type » — select, options : Bilan énergétique / Disponibilité des sites / Tickets et interventions / Export des mesures
- « Sites » — select, options : Tous mes sites (7)
- « Période » — select, options : Novembre 2026
- « Envoyer automatiquement chaque mois » — checkbox
- « Créer le rapport » — button

### Tables

- **Rapports générés** — colonnes : Rapport | Période | Sites | Créé le |  — 4 lignes — pagination « 01 – 30/11 » 
  - actions de ligne : Télécharger ×4
- **Envois automatiques** — colonnes : Rapport | Fréquence | Destinataires | État — 2 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Télécharger », « Télécharger », « Télécharger », « Télécharger », « Envoyer automatiquement chaque mois », « Créer le rapport »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>109 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Rapports
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Rapports de vos sites, prêts à télécharger ou envoyés automatiquement.
- Rapports générés
- Rapport
- Période
- Créé le
- Bilan mensuel
- PDF · 12 pages
- Novembre 2026
- 7 sites
- 01/12 06:00
- Télécharger
- Disponibilité des sites
- PDF · 4 pages
- Export mesures journalières
- CSV
- 01 – 30/11
- Villa Hammamet
- 28/11 17:42
- Octobre 2026
- 6 sites
- 01/11 06:00
- Envois automatiques
- Fréquence
- Destinataires
- État
- Le 1er de chaque mois
- Sana Ferchichi, Med Trabelsi
- Actif
- Disponibilité
- Chaque lundi
- Med Trabelsi
- Créer un rapport
- Type
- Bilan énergétique
- Tickets et interventions
- Export des mesures
- Tous mes sites (7)
- Format
- PDF
- Excel (.xlsx)
- Envoyer automatiquement chaque mois
- Créer le rapport
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Admin client – Rapports
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Sites, vue carte

- Fichier : `STARK — Conception design - Admin client — Sites, vue carte.html`
- Rôle : **admin** · Titre : Sites 7 · Route : `/v2/admin/sites?vue=carte` · État : **vue carte** · Composant partagé : sites
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 18 · toggle 1 · chip 8 · button 7 · segment 9 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Sites 7] › div(group)[Affichage]**

- « Liste » — segment, groupe 1/2
- « Carte » — segment, groupe 2/2

**main[Sites 7]**

- « Exporter ▾ » — disclosure
- « + Ajouter un site » — link
- « Rechercher un site » — input, type=search, placeholder « Rechercher un site, un client, une ville… », groupe 1/5
- « Statut : Tous ▾ » — button, groupe 2/5
- « Client ▾ » — button, groupe 3/5
- « Raccordement ▾ » — button, groupe 4/5
- « Exploitant ▾ » — button, groupe 5/5

**main[Sites 7] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Sites 7] › section**

- « Villa Hammamet, Hors ligne » — segment, groupe 1/7
- « Maison Korba, En défaut » — segment, groupe 2/7
- « Résidence Nabeul Centre, En service » — segment, groupe 3/7
- « Ferme Grombalia, En service » — segment, groupe 4/7
- « Dar Kélibia, En service » — segment, groupe 5/7
- « Atelier Menzel Temime, En service » — segment, groupe 6/7
- « Kiosque Soliman, En mise en service » — segment, groupe 7/7
- « Zoomer » — button, groupe 1/2
- « Dézoomer » — button, groupe 2/2

**main[Sites 7] › aside[Maison Korba] › section[Maison Korba]**

- « Ouvrir la fiche » — link, → AC-FicheSite.dc.html, groupe 1/2
- « Voir l’énergie » — link, → AC-Energie.dc.html, groupe 2/2

**main[Sites 7] › aside[Maison Korba] › section**

- « Villa Hammamet Hammamet » — chip, groupe 1/7
- « Maison Korba Korba » — chip, groupe 2/7
- « Résidence Nabeul Centre Nabeul » — chip, groupe 3/7
- « Ferme Grombalia Grombalia » — chip, groupe 4/7
- « Dar Kélibia Kélibia » — chip, groupe 5/7
- « Atelier Menzel Temime Menzel Temime » — chip, groupe 6/7
- « Kiosque Soliman Soliman » — chip, groupe 7/7

### Graphiques

- **graphique** — type area (742×590) — séries : — — légende : En service 4 / En défaut 1 / Hors ligne 1 / En mise en service 1

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Liste » (main[Sites 7] › div(group)[Affichage]) → panel [Villa Hammamet · Actions pour Villa Hammamet · Maison Korba · Actions pour Maison Korba · Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site · Résidence Nabeul Centre · Actions pour Résidence Nabeul Centre · Ferme Grombalia]
  - « Actions pour Villa Hammamet » → menu : Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAf
  - « Actions pour Maison Korba » → changement d’état
  - « Modifier le site » → panel ; dialog « Modifier le site » : Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) Raccorde
  - « Affecter un exploitant » → panel ; dialog « Affecter un exploitant » : Affecter un exploitantMaison Korba · Korba× Med TrabelsiExploitant · 5 sites suivis · expl
  - « Désactiver le site » → panel ; dialog « Désactiver le site ? » : Désactiver le site ?Maison Korba · Korba× Le site ne remontera plus d’alarmes et ne compte
  - « Actions pour Résidence Nabeul Centre » → menu : Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAf
  - « Actions pour Ferme Grombalia » → menu : Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAf
  - « Actions pour Dar Kélibia » → menu : Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAf
  - « Actions pour Atelier Menzel Temime » → menu : Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAf
  - « Actions pour Kiosque Soliman » → menu : Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAf
- « Exporter ▾ » (main[Sites 7]) → changement d’état
- « Villa Hammamet, Hors ligne » (main[Sites 7] › section) → changement d’état : Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Maison Korba Korba » → Famille Mabrouk / 21,4 kWh / 07/12 14:45 / Complètes
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / 58,2 kWh / 07/12 14:45
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / 30,1 kWh / 07/12 14:45
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
- « Résidence Nabeul Centre, En service » (main[Sites 7] › section) → changement d’état : Syndic Ennour / 15 / 58,2 kWh
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / 19,8 kWh / 07/12 11:35
  - « Maison Korba Korba » → Famille Mabrouk / 10 / 21,4 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
- « Ferme Grombalia, En service » (main[Sites 7] › section) → changement d’état : Ferme Ben Ammar / 8 / 30,1 kWh
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / 19,8 kWh / 07/12 11:35
  - « Maison Korba Korba » → Famille Mabrouk / 10 / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / 58,2 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
- « Dar Kélibia, En service » (main[Sites 7] › section) → changement d’état : Famille Toumi / 6 / Monophasé / 24,6 kWh / Estimées
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / Triphasé / 19,8 kWh
  - « Maison Korba Korba » → Famille Mabrouk / 10 / Triphasé / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / Triphasé / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / Triphasé / 30,1 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 22,9 kWh / Complètes
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / — / 07/12 14:30 / Données manquantes
- « Atelier Menzel Temime, En service » (main[Sites 7] › section) → changement d’état : Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / Triphasé / 19,8 kWh
  - « Maison Korba Korba » → Famille Mabrouk / 10 / Triphasé / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / Triphasé / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / Triphasé / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 24,6 kWh / Estimées
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / — / 07/12 14:30 / Données manquantes
- « Kiosque Soliman, En mise en service » (main[Sites 7] › section) → changement d’état : Kiosque Hamdi / Monophasé / — / 07/12 14:30 / Données manquantes
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / Triphasé / 19,8 kWh
  - « Maison Korba Korba » → Famille Mabrouk / 10 / Triphasé / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / Triphasé / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / Triphasé / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / 24,6 kWh / 07/12 14:45
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / 22,9 kWh / 07/12 14:45
- « Villa Hammamet Hammamet » (main[Sites 7] › aside[Maison Korba] › section) → changement d’état : Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Maison Korba Korba » → Famille Mabrouk / 21,4 kWh / 07/12 14:45 / Complètes
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / 58,2 kWh / 07/12 14:45
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / 30,1 kWh / 07/12 14:45
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
- « Résidence Nabeul Centre Nabeul » (main[Sites 7] › aside[Maison Korba] › section) → changement d’état : Syndic Ennour / 15 / 58,2 kWh
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / 19,8 kWh / 07/12 11:35
  - « Maison Korba Korba » → Famille Mabrouk / 10 / 21,4 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
- « Ferme Grombalia Grombalia » (main[Sites 7] › aside[Maison Korba] › section) → changement d’état : Ferme Ben Ammar / 8 / 30,1 kWh
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / 19,8 kWh / 07/12 11:35
  - « Maison Korba Korba » → Famille Mabrouk / 10 / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / 58,2 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
- « Dar Kélibia Kélibia » (main[Sites 7] › aside[Maison Korba] › section) → changement d’état : Famille Toumi / 6 / Monophasé / 24,6 kWh / Estimées
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / Triphasé / 19,8 kWh
  - « Maison Korba Korba » → Famille Mabrouk / 10 / Triphasé / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / Triphasé / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / Triphasé / 30,1 kWh
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 22,9 kWh / Complètes
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / — / 07/12 14:30 / Données manquantes
- « Atelier Menzel Temime Menzel Temime » (main[Sites 7] › aside[Maison Korba] › section) → changement d’état : Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / Triphasé / 19,8 kWh
  - « Maison Korba Korba » → Famille Mabrouk / 10 / Triphasé / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / Triphasé / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / Triphasé / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 24,6 kWh / Estimées
  - « Kiosque Soliman Soliman » → Kiosque Hamdi / — / 07/12 14:30 / Données manquantes
- « Kiosque Soliman Soliman » (main[Sites 7] › aside[Maison Korba] › section) → changement d’état : Kiosque Hamdi / Monophasé / — / 07/12 14:30 / Données manquantes
  - « Villa Hammamet Hammamet » → Famille Gharbi / 10 / Triphasé / 19,8 kWh
  - « Maison Korba Korba » → Famille Mabrouk / 10 / Triphasé / 21,4 kWh
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / Triphasé / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / Triphasé / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / 24,6 kWh / 07/12 14:45
  - « Atelier Menzel Temime Menzel Temime » → Atelier Sassi / 6 / 22,9 kWh / 07/12 14:45

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Carte », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « + Ajouter un site », « Statut : Tous ▾ », « Client ▾ », « Raccordement ▾ », « Exploitant ▾ », « Maison Korba, En défaut », « Zoomer », « Dézoomer », « Maison Korba Korba »

### États conditionnels du gabarit (`sc-if`)

- `{{ isList }}` — SiteClientPuissanceRaccordementStatutProduction aujourd'huiDernière mesureDonnéesActions {{ r.name }}{{ r.city — contrôles : {{ r.name }} · Actions pour {{ r.name }} · Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant
- `{{ r.open }}` — Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAffecter un exploitant — contrôles : Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site
- `{{ isMap }}` — Tunis →Golfe de TunisGolfe de HammametCap Bon {{ p.name }} +− {{ l.label }} {{ l.n }} Carte illustrative · fou — contrôles : {{ p.label }} · Zoomer · Dézoomer · Ouvrir la fiche · Voir l’énergie · {{ p.name }}{{ p.city }}
- `{{ isEdit }}` [overlay] — Modifier le site{{ mSite }} · {{ mCity }}× Nom du site Ville Puissance installée (kWc) Raccordement{{ mPhase } — contrôles : Fermer ·  ·  ·  ·  · Annuler · Enregistrer
- `{{ isAssign }}` [overlay] — Affecter un exploitant{{ mSite }} · {{ mCity }}× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelIn — contrôles : Fermer · radio · radio · radio · checkbox · Annuler · Affecter
- `{{ isOff }}` [overlay, toast] — Désactiver le site ?{{ mSite }} · {{ mCity }}× Le site ne remontera plus d’alarmes et ne comptera plus dans vo — contrôles : Fermer · Annuler · Désactiver le site
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : menuAt, sel, view, notif, modal, m

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>222 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Sites
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- 7
- Liste
- Carte
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- + Ajouter un site
- Statut : Tous ▾
- Client ▾
- Raccordement ▾
- Exploitant ▾
- Tunis →
- Golfe de Tunis
- Golfe de Hammamet
- Cap Bon
- Villa Hammamet
- Maison Korba
- Résidence Nabeul Centre
- Ferme Grombalia
- Dar Kélibia
- Atelier Menzel Temime
- Kiosque Soliman
- +
- −
- En service
- 4
- En défaut
- 1
- Hors ligne
- En mise en service
- Carte illustrative · fournisseur de carte à choisir
- Korba
- ·
- Famille Mabrouk
- Puissance
- 10
- kWc ·
- Triphasé
- Production aujourd’hui
- 21,4 kWh
- Dernière mesure
- 07/12 14:45
- Données
- Complètes
- Ouvrir la fiche
- Voir l’énergie
- Hammamet
- Nabeul
- Grombalia
- Kélibia
- Menzel Temime
- Soliman
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Affichage
- Rechercher un site
- Rechercher un site, un client, une ville…
- Villa Hammamet, Hors ligne
- Maison Korba, En défaut
- Résidence Nabeul Centre, En service
- Ferme Grombalia, En service
- Dar Kélibia, En service
- Atelier Menzel Temime, En service
- Kiosque Soliman, En mise en service
- Zoomer
- Dézoomer
- <!DOCTYPE html>
- Admin client – Sites (carte)
- Site
- Client
- Raccordement
- Statut
- Production aujourd'hui
- Actions
- ⋯
- Ouvrir la fiche du site
- Tickets du site
- Vérifier les sources
- Modifier le site
- Affecter un exploitant
- Désactiver le site
- 1–7 sur 7
- ×
- Nom du site
- Ville
- Puissance installée (kWc)
- Monophasé
- Client lié
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d’audit.
- Annuler
- Enregistrer
- Med Trabelsi
- Exploitant · 5 sites suivis · exploitant actuel
- Ines Gharsalli
- Exploitante · 2 sites suivis
- Sahel Maintenance
- Sous-traitant · contrat jusqu’au 31/12/2026
- Prévenir l’exploitant par e-mail
- Les tickets ouverts du site passent au nouvel exploitant.
- Affecter
- Désactiver le site ?
- Le site ne remontera plus d’alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- Autre
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- Famille Gharbi
- 19,8 kWh
- Données manquantes
- Syndic Ennour
- 58,2 kWh
- Ferme Ben Ammar
- 30,1 kWh
- Famille Toumi
- 24,6 kWh
- Estimées
- Atelier Sassi
- 22,9 kWh
- Kiosque Hamdi
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- kWc
- 07/12 11:35
- 15
- 8
- 6
- SiteClientPuissanceRaccordementStatutProduction aujourd'huiDernière mesureDonnéesActions Villa HammametHammamet Famille Gharbi 10 kWc Triphasé Hors ligne 19,8 kWh 07/12 11:35 Données manquantes ⋯ Maison KorbaKorba Famill
- Actions pour Villa Hammamet
- Actions pour Maison Korba
- Actions pour Résidence Nabeul Centre
- Actions pour Ferme Grombalia
- Actions pour Dar Kélibia
- Actions pour Atelier Menzel Temime
- Actions pour Kiosque Soliman
- Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAffecter un exploitantDésactiver le site
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification es
- Fermer
- Affecter un exploitantMaison Korba · Korba× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelInes GharsalliExploitante · 2 sites suivisSahel MaintenanceSous-traitant · contrat jusqu’au 31/12/2026 Prévenir l’exp
- Med TrabelsiExploitant · 5 sites suivis · exploitant actuel
- Med Trabelsi Exploitant · 5 sites suivis · exploitant actuel
- Ines GharsalliExploitante · 2 sites suivis
- Ines Gharsalli Exploitante · 2 sites suivis
- Sahel MaintenanceSous-traitant · contrat jusqu’au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu’au 31/12/2026
- Désactiver le site ?Maison Korba · Korba× Le site ne remontera plus d’alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.MotifContrat terminéInstallation démontéeA
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »
- Villa Hammamet Hammamet
- Maison Korba Korba
- Résidence Nabeul Centre Nabeul
- Ferme Grombalia Grombalia
- Dar Kélibia Kélibia
- Atelier Menzel Temime Menzel Temime
- Kiosque Soliman Soliman
- —
- 07/12 14:30

</details>

---

## Admin client — Sites

- Fichier : `STARK — Conception design - Admin client — Sites.html`
- Rôle : **admin** · Titre : Sites 7 · Route : `/v2/admin/sites` · Composant partagé : sites
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 23 · toggle 1 · chip 1 · button 5 · segment 2 · disclosure 1 · menu-item 9 · input 1 · row-menu 7

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Sites 7] › div(group)[Affichage]**

- « Liste » — segment, groupe 1/2
- « Carte » — segment, groupe 2/2

**main[Sites 7]**

- « Exporter ▾ » — disclosure
- « + Ajouter un site » — link
- « Rechercher un site » — input, type=search, placeholder « Rechercher un site, un client, une ville… », groupe 1/5
- « Statut : Tous ▾ » — button, groupe 2/5
- « Client ▾ » — button, groupe 3/5
- « Raccordement ▾ » — button, groupe 4/5
- « Exploitant ▾ » — button, groupe 5/5

**main[Sites 7] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Sites 7] › section › table**

- « Villa Hammamet » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Villa Hammamet » — menu ⋯, déclencheur, action de ligne
- « Maison Korba » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Maison Korba » — menu ⋯, déclencheur, action de ligne
- « Résidence Nabeul Centre » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Résidence Nabeul Centre » — menu ⋯, déclencheur, action de ligne
- « Ferme Grombalia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Ferme Grombalia » — menu ⋯, déclencheur, action de ligne
- « Dar Kélibia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Dar Kélibia » — menu ⋯, déclencheur, action de ligne
- « Atelier Menzel Temime » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Atelier Menzel Temime » — menu ⋯, déclencheur, action de ligne
- « Kiosque Soliman » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Kiosque Soliman » — menu ⋯, déclencheur, action de ligne

**section › table › div(menu)**

- « Ouvrir la fiche du site » — menu-item, → AC-FicheSite.dc.html, groupe 1/7, action de ligne
- « Voir l’énergie » — menu-item, → AC-Energie.dc.html, groupe 2/7, action de ligne
- « Tickets du site » — menu-item, → AC-Tickets.dc.html, groupe 3/7, action de ligne
- « Vérifier les sources » — menu-item, → AC-FicheSite.dc.html, groupe 4/7, action de ligne
- « Modifier le site » — menu-item, groupe 5/7, action de ligne
- « Affecter un exploitant » — menu-item, groupe 6/7, action de ligne
- « Désactiver le site » — menu-item, groupe 7/7, action de ligne

### Tables

- **table** — colonnes : Site | Client | Puissance | Raccordement | Statut | Production aujourd'hui | Dernière mesure | Données | Actions — 7 lignes — pagination « 1–7 sur 7 » 
  - actions de ligne : Villa Hammamet ×1 ; Actions pour Villa Hammamet ×1 ; Maison Korba ×1 ; Actions pour Maison Korba ×1 ; Ouvrir la fiche du site ×1 ; Voir l’énergie ×1 ; Tickets du site ×1 ; Vérifier les sources ×1 ; Modifier le site ×1 ; Affecter un exploitant ×1 ; Désactiver le site ×1 ; Résidence Nabeul Centre ×1 ; Actions pour Résidence Nabeul Centre ×1 ; Ferme Grombalia ×1 ; Actions pour Ferme Grombalia ×1 ; Dar Kélibia ×1 ; Actions pour Dar Kélibia ×1 ; Atelier Menzel Temime ×1 ; Actions pour Atelier Menzel Temime ×1 ; Kiosque Soliman ×1 ; Actions pour Kiosque Soliman ×1

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Carte » (main[Sites 7] › div(group)[Affichage]) → panel « Maison Korba » [Villa Hammamet, Hors ligne · Maison Korba, En défaut · Résidence Nabeul Centre, En service · Ferme Grombalia, En service · Dar Kélibia, En service · Atelier Menzel Temime, En service · Kiosque Soliman, En mise en service · Zoomer · Dézoomer · Ouvrir la fiche · Voir l’énergie · Villa HammametHammamet · Maison KorbaKorba · Résidence Nabeul CentreNabeul]
  - « Villa Hammamet, Hors ligne » → Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Résidence Nabeul Centre, En service » → Syndic Ennour / 15 / 58,2 kWh
  - « Ferme Grombalia, En service » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia, En service » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime, En service » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman, En mise en service » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
  - « Villa Hammamet Hammamet » → Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
- « Exporter ▾ » (main[Sites 7]) → changement d’état
- « Actions pour Villa Hammamet » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Maison Korba » (main[Sites 7] › section › table) → changement d’état
- « Modifier le site » (section › table › div(menu)) → panel ; dialog « Modifier le site » [Fermer · TriphaséMonophaséTriphasé · Annuler · Enregistrer]
- « Affecter un exploitant » (section › table › div(menu)) → panel ; dialog « Affecter un exploitant » [Fermer · Annuler · Affecter]
- « Désactiver le site » (section › table › div(menu)) → panel ; dialog « Désactiver le site ? » [Fermer · Contrat terminéInstallation démontéeAutre · Annuler · Désactiver le site]
- « Actions pour Résidence Nabeul Centre » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Ferme Grombalia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Dar Kélibia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Atelier Menzel Temime » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]
- « Actions pour Kiosque Soliman » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Liste », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « + Ajouter un site », « Statut : Tous ▾ », « Client ▾ », « Raccordement ▾ », « Exploitant ▾ », « Ouvrir la fiche du site », « Voir l’énergie », « Tickets du site », « Vérifier les sources »

### États conditionnels du gabarit (`sc-if`)

- `{{ isList }}` — SiteClientPuissanceRaccordementStatutProduction aujourd'huiDernière mesureDonnéesActions {{ r.name }}{{ r.city — contrôles : {{ r.name }} · Actions pour {{ r.name }} · Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant
- `{{ r.open }}` — Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAffecter un exploitant — contrôles : Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Affecter un exploitant · Désactiver le site
- `{{ isMap }}` — Tunis →Golfe de TunisGolfe de HammametCap Bon {{ p.name }} +− {{ l.label }} {{ l.n }} Carte illustrative · fou — contrôles : {{ p.label }} · Zoomer · Dézoomer · Ouvrir la fiche · Voir l’énergie · {{ p.name }}{{ p.city }}
- `{{ isEdit }}` [overlay] — Modifier le site{{ mSite }} · {{ mCity }}× Nom du site Ville Puissance installée (kWc) Raccordement{{ mPhase } — contrôles : Fermer ·  ·  ·  ·  · Annuler · Enregistrer
- `{{ isAssign }}` [overlay] — Affecter un exploitant{{ mSite }} · {{ mCity }}× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelIn — contrôles : Fermer · radio · radio · radio · checkbox · Annuler · Affecter
- `{{ isOff }}` [overlay, toast] — Désactiver le site ?{{ mSite }} · {{ mCity }}× Le site ne remontera plus d’alarmes et ne comptera plus dans vo — contrôles : Fermer · Annuler · Désactiver le site
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : menuAt, sel, view, notif, modal, m

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>222 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Sites
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- 7
- Liste
- Carte
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- + Ajouter un site
- Statut : Tous ▾
- Client ▾
- Raccordement ▾
- Exploitant ▾
- Site
- Client
- Puissance
- Raccordement
- Statut
- Production aujourd'hui
- Dernière mesure
- Données
- Actions
- Villa Hammamet
- Hammamet
- Famille Gharbi
- 10
- kWc
- Triphasé
- Hors ligne
- 19,8 kWh
- 07/12 11:35
- Données manquantes
- ⋯
- Maison Korba
- Korba
- Famille Mabrouk
- En défaut
- 21,4 kWh
- 07/12 14:45
- Complètes
- Ouvrir la fiche du site
- Voir l’énergie
- Tickets du site
- Vérifier les sources
- Modifier le site
- Affecter un exploitant
- Désactiver le site
- Résidence Nabeul Centre
- Nabeul
- Syndic Ennour
- 15
- En service
- 58,2 kWh
- Ferme Grombalia
- Grombalia
- Ferme Ben Ammar
- 8
- 30,1 kWh
- Dar Kélibia
- Kélibia
- Famille Toumi
- 6
- Monophasé
- 24,6 kWh
- Estimées
- Atelier Menzel Temime
- Menzel Temime
- Atelier Sassi
- 22,9 kWh
- Kiosque Soliman
- Soliman
- Kiosque Hamdi
- En mise en service
- —
- 07/12 14:30
- 1–7 sur 7
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Affichage
- Rechercher un site
- Rechercher un site, un client, une ville…
- Actions pour Villa Hammamet
- Actions pour Maison Korba
- Actions pour Résidence Nabeul Centre
- Actions pour Ferme Grombalia
- Actions pour Dar Kélibia
- Actions pour Atelier Menzel Temime
- Actions pour Kiosque Soliman
- <!DOCTYPE html>
- Admin client – Sites
- Tunis →
- Golfe de Tunis
- Golfe de Hammamet
- Cap Bon
- +
- −
- Carte illustrative · fournisseur de carte à choisir
- Production aujourd’hui
- Ouvrir la fiche
- ×
- Nom du site
- Ville
- Puissance installée (kWc)
- Client lié
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d’audit.
- Annuler
- Enregistrer
- Med Trabelsi
- Exploitant · 5 sites suivis · exploitant actuel
- Ines Gharsalli
- Exploitante · 2 sites suivis
- Sahel Maintenance
- Sous-traitant · contrat jusqu’au 31/12/2026
- Prévenir l’exploitant par e-mail
- Les tickets ouverts du site passent au nouvel exploitant.
- Affecter
- Désactiver le site ?
- Le site ne remontera plus d’alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- Autre
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- 4
- 1
- ·
- kWc ·
- Tunis →Golfe de TunisGolfe de HammametCap Bon Villa Hammamet Maison Korba Résidence Nabeul Centre Ferme Grombalia Dar Kélibia Atelier Menzel Temime Kiosque Soliman +− En service 4En défaut 1Hors ligne 1En mise en service
- Villa Hammamet, Hors ligne
- Maison Korba, En défaut
- Résidence Nabeul Centre, En service
- Ferme Grombalia, En service
- Dar Kélibia, En service
- Atelier Menzel Temime, En service
- Kiosque Soliman, En mise en service
- Zoomer
- Dézoomer
- Villa Hammamet Hammamet
- Maison Korba Korba
- Résidence Nabeul Centre Nabeul
- Ferme Grombalia Grombalia
- Dar Kélibia Kélibia
- Atelier Menzel Temime Menzel Temime
- Kiosque Soliman Soliman
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »
- Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteAffecter un exploitantDésactiver le site
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification es
- Fermer
- Affecter un exploitantMaison Korba · Korba× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelInes GharsalliExploitante · 2 sites suivisSahel MaintenanceSous-traitant · contrat jusqu’au 31/12/2026 Prévenir l’exp
- Med TrabelsiExploitant · 5 sites suivis · exploitant actuel
- Med Trabelsi Exploitant · 5 sites suivis · exploitant actuel
- Ines GharsalliExploitante · 2 sites suivis
- Ines Gharsalli Exploitante · 2 sites suivis
- Sahel MaintenanceSous-traitant · contrat jusqu’au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu’au 31/12/2026
- Désactiver le site ?Maison Korba · Korba× Le site ne remontera plus d’alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.MotifContrat terminéInstallation démontéeA

</details>

---

## Admin client — Tableau de bord entreprise

- Fichier : `STARK — Conception design - Admin client — Tableau de bord entreprise.html`
- Rôle : **admin** · Titre : Bonjour Sana, · Route : `/v2/admin`
- Canevas : 1440×1180 · langue fr · dir ltr
- Éléments par type : link 25 · toggle 1 · chip 1 · button 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/3
- « SF Sana Ferchichi Admin client ▾ » — button, groupe 3/3

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Évolution énergétique] › section[Alertes récentes]**

- « Voir tout → » — link, → AC-Tickets.dc.html
- « ! Données manquantes Villa Hammamet · depuis 11:35 Attention » — link, → AC-FicheSite.dc.html, groupe 1/3
- « ! Alarme critique onduleur Maison Korba · défaut d’isolement Critique » — link, → AC-FicheSite.dc.html, groupe 2/3
- « ! Mise en service en cours Kiosque Soliman · mesures partielles Info » — link, → AC-FicheSite.dc.html, groupe 3/3

**main[Évolution énergétique] › section[Mes sites]**

- « Voir tous → » — link, → AC-Sites.dc.html
- « En service Résidence Nabeul Centre 15 kWc · 58,2 kWh » — link, → AC-FicheSite.dc.html, groupe 1/3
- « En défaut Maison Korba 10 kWc · 21,4 kWh » — link, → AC-FicheSite.dc.html, groupe 2/3
- « En service Ferme Grombalia 8 kWc · 30,1 kWh » — link, → AC-FicheSite.dc.html, groupe 3/3

**main[Évolution énergétique] › section[Assistant IA P2]**

- « ▸ Discuter maintenant » — link, → AC-Assistant.dc.html

**(page)**

- « Ouvrir l’assistant » — link, → AC-Assistant.dc.html

### Graphiques

- **Évolution énergétique** — type area (663×230) — séries : Production #3f65ae, Consommation #f6c344, Autoconsommation #168760 — légende : Production / Consommation / Autoconsommation / 151050 / 151050 / 151050 — aria : Courbe du jour par quart d'heure jusqu'à 14 h 45, tous sites

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « SF Sana Ferchichi Admin client ▾ »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>150 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Sana Ferchichi
- Admin client
- ▾
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Bonjour Sana,
- Voici la performance de vos 7 installations aujourd'hui.
- Production aujourd’hui
- 211,0
- kWh
- ▲ 6,4 % vs hier
- à 14:47
- Autoconsommation
- 84,6
- ▲ 2,1 % vs hier
- Taux d’autoconsommation 40,1 %
- Injection réseau
- 126,4
- ▲ 9,3 % vs hier
- surplus envoyé au réseau
- Complément STEG
- 54,6
- ▼ 3,9 % vs hier
- Taux de couverture 60,8 %
- Évolution énergétique
- Jour
- Semaine
- Mois
- Année
- Personnalisé
- Production
- Consommation
- 15
- 10
- 5
- 0
- 00h
- 04h
- 08h
- 12h
- 16h
- 20h
- 24h
- kWh par quart d'heure · 7 sites · Villa Hammamet sans mesure depuis 11:35 (non comptée)
- Couverture de la consommation
- 60,8 %
- couverture
- 84,6 kWh
- 54,6 kWh
- 126,4 kWh
- Alertes récentes
- Voir tout →
- !
- Données manquantes
- Villa Hammamet · depuis 11:35
- Attention
- Alarme critique onduleur
- Maison Korba · défaut d’isolement
- Critique
- Mise en service en cours
- Kiosque Soliman · mesures partielles
- Info
- Mes sites
- Voir tous →
- En service
- Résidence Nabeul Centre
- kWc ·
- 58,2 kWh
- En défaut
- Maison Korba
- 21,4 kWh
- Ferme Grombalia
- 8
- 30,1 kWh
- Qualité des données
- 96,4 %
- de mesures reçues sur 30 jours
- 1 site avec données manquantes · 1 site avec valeurs estimées
- Assistant IA
- Posez vos questions sur vos sites, vos tickets ou vos factures estimées.
- ▸ Discuter maintenant
- ✦ Généré par IA · À vérifier avant toute décision
- Assistant
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Courbe du jour par quart d'heure jusqu'à 14 h 45, tous sites
- 60,8 % de la consommation couverte par le solaire, 39,2 % par la STEG
- Ouvrir l’assistant
- <!DOCTYPE html>
- Admin client – Tableau de bord entreprise
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Tickets et alarmes

- Fichier : `STARK — Conception design - Admin client — Tickets et alarmes.html`
- Rôle : **admin** · Titre : Tickets et alarmes P2 · Route : `/v2/admin/tickets` · Composant partagé : tickets
- Canevas : 1440×1160 · langue fr · dir ltr
- Éléments par type : link 24 · toggle 1 · chip 1 · button 5 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Tickets et alarmes P2]**

- « Exporter ▾ » — disclosure
- « + Signaler un problème » — button
- « Rechercher un ticket ou un site » — input, type=search, placeholder « Rechercher un ticket ou un site », groupe 1/4
- « Site ▾ » — button, groupe 2/4
- « Sévérité ▾ » — button, groupe 3/4
- « Exploitant ▾ » — button, groupe 4/4

**main[Tickets et alarmes P2] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Tickets et alarmes P2] › div(tablist)**

- « Ouverts (4) » — link, groupe 1/5
- « Non affectés (1) » — link, groupe 2/5
- « En cours (2) » — link, groupe 3/5
- « Résolus (12) » — link, groupe 4/5
- « Tous » — link, groupe 5/5

**main[Tickets et alarmes P2] › section › table**

- « Ouvrir › » — link, action de ligne
- « Ouvrir › » — link, action de ligne
- « Ouvrir › » — link, action de ligne
- « Ouvrir › » — link, action de ligne

### Tables

- **table** — colonnes : Sévérité | Ticket | Site | Ouvert | Statut | Affecté à |  — 4 lignes
  - actions de ligne : Ouvrir › ×4

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Tickets et alarmes P2]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « + Signaler un problème », « Ouverts (4) », « Non affectés (1) », « En cours (2) », « Résolus (12) », « Tous », « Site ▾ », « Sévérité ▾ », « Exploitant ▾ », « Ouvrir › », « Ouvrir › », « Ouvrir › », « Ouvrir › »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>135 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Tickets et alarmes
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Chaque alarme ouvre un ticket. L’exploitant les affecte à un technicien ; vous suivez et commentez.
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- + Signaler un problème
- Ouverts
- 4
- dont 1 critique
- Non affectés
- 1
- depuis 2 h 14
- En intervention
- 2
- technicien sur place ou planifié
- Résolus ce mois
- 12
- délai moyen 1 j 6 h
- Ouverts (4)
- Non affectés (1)
- En cours (2)
- Résolus (12)
- Tous
- Site ▾
- Sévérité ▾
- Exploitant ▾
- Sévérité
- Ticket
- Site
- Ouvert
- Statut
- Affecté à
- Critique
- Défaut d’isolement onduleur
- TK-2026-1042 · alarme automatique
- Maison Korba
- 07/12 12:33
- il y a 2 h 14
- Non affecté
- —
- Ouvrir ›
- Majeure
- Site hors ligne
- TK-2026-1043 · plus de mesures
- Villa Hammamet
- 07/12 11:50
- En cours
- Rami Jlassi
- Mineure
- Phase 3 sans réponse
- TK-2026-1039 · compteur
- 03/12 00:15
- Intervention planifiée
- Rami Jlassi · 09/12
- Info
- Mise en service à terminer
- TK-2026-1031 · demande
- Kiosque Soliman
- 30/11 08:00
- Anis Bouzid
- L’assistant IA ne peut ni créer ni fermer un ticket critique.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Rechercher un ticket ou un site
- <!DOCTYPE html>
- Admin client – Tickets et alarmes
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Admin client — Utilisateurs + inviter

- Fichier : `STARK — Conception design - Admin client — Utilisateurs + inviter.html`
- Rôle : **admin** · Titre : Utilisateurs 12 · Route : `/v2/admin/utilisateurs`
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 22 · toggle 1 · chip 7 · button 5 · input 4 · radio 4 · select 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**main[Utilisateurs 12]**

- « + Inviter un utilisateur » — button
- « Tous 12 » — chip, groupe 1/7
- « Exploitants 1 » — chip, groupe 2/7
- « Installateurs 2 » — chip, groupe 3/7
- « Techniciens 3 » — chip, groupe 4/7
- « Clients 5 » — chip, groupe 5/7
- « Invitations 1 » — chip, groupe 6/7
- « Rechercher un utilisateur » — input, type=search, placeholder « Rechercher un nom, un e-mail… », groupe 7/7

**main[Utilisateurs 12] › section › table**

- « — » — link, action de ligne
- « Désactiver » — link, action de ligne
- « Désactiver » — link, action de ligne
- « Renvoyer » — link, action de ligne
- « Désactiver » — link, action de ligne
- « Réactiver » — link, action de ligne
- « Désactiver » — link, action de ligne
- « Désactiver » — link, action de ligne

**aside(dialog)[Inviter un utilisateur]**

- « Fermer » — button
- « Adresse e-mail * » — input, type=email
- « Prénom » — input, type=text
- « Nom » — input, type=text
- « Rattaché à * » — select, options : Med Trabelsi (Exploitant)
- « Annuler » — button, groupe 1/2
- « Envoyer l'invitation » — button, groupe 2/2

**aside(dialog)[Inviter un utilisateur] › fieldset[Rôle *]**

- « Exploitant » — radio
- « Installateur » — radio
- « Technicien » — radio
- « Client » — radio

### Tables

- **table** — colonnes : Utilisateur | Rôle | Rattaché à | État | Dernière connexion | Actions — 8 lignes
  - actions de ligne : — ×1 ; Désactiver ×5 ; Renvoyer ×1 ; Réactiver ×1

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « + Inviter un utilisateur », « Tous 12 », « Exploitants 1 », « Installateurs 2 », « Techniciens 3 », « Clients 5 », « Invitations 1 », « — », « Désactiver », « Désactiver », « Renvoyer », « Désactiver », « Réactiver », « Désactiver », « Désactiver », « Fermer »

### États conditionnels du gabarit (`sc-if`)

- `{{ isOpen }}` [overlay] — Inviter un utilisateur× Adresse e-mail * Ce technicien travaille déjà pour une autre entreprise. Il recevra un — contrôles : Fermer · email ·  ·  · radio · radio · radio · radio
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif, isOpen

Régions ARIA : dialog « Inviter un utilisateur »

<details><summary>136 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Utilisateurs
- lun. 07/12/2026
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- 12
- + Inviter un utilisateur
- Tous
- Exploitants
- 1
- Installateurs
- 2
- Techniciens
- Clients
- 5
- Invitations
- Utilisateur
- Rôle
- Rattaché à
- État
- Dernière connexion
- Actions
- Sana Ferchichi
- s.ferchichi@capbon-energie.tn
- Admin client
- —
- Actif
- à l’instant
- MT
- Med Trabelsi
- m.trabelsi@capbon-energie.tn
- Exploitant
- 07/12 09:12
- Désactiver
- AB
- Anis Bouzid
- a.bouzid@capbon-energie.tn
- Installateur
- 06/12 17:40
- LH
- Leila Hammami
- l.hammami@capbon-energie.tn
- Invitation en attente
- Renvoyer
- KJ
- Karim Jebali
- k.jebali@exemple.tn
- Technicien
- 07/12 08:05
- NB
- Nizar Belhaj
- n.belhaj@exemple.tn
- Désactivé
- 12/11 15:22
- Réactiver
- FG
- Famille Gharbi
- gharbi.f@exemple.tn
- Client
- 05/12 20:31
- FM
- Famille Mabrouk
- mabrouk.h@exemple.tn
- 07/12 13:02
- Inviter un utilisateur
- ×
- Adresse e-mail *
- Ce technicien travaille déjà pour une autre entreprise. Il recevra une invitation à rejoindre Cap Bon Énergie, sans créer de nouveau compte.
- Prénom
- Nom
- Rôle *
- Rattaché à *
- Med Trabelsi (Exploitant)
- Annuler
- Envoyer l'invitation
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Rechercher un utilisateur
- Rechercher un nom, un e-mail…
- Fermer
- <!DOCTYPE html>
- Admin client – Utilisateurs
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Admin client — Énergie

- Fichier : `STARK — Conception design - Admin client — Énergie.html`
- Rôle : **admin** · Titre : Énergie · Route : `/v2/admin/energie` · Composant partagé : energy
- Canevas : 1440×1500 · langue fr · dir ltr
- Éléments par type : link 16 · toggle 1 · chip 1 · button 1 · select 3 · disclosure 1 · menu-item 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | AC-Energie.dc.html |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | AC-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | AC-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | AC-Planning.dc.html | P2 |  |
| Menu principal | Factures à valider | AC-Factures.dc.html | P2 |  |
| Menu principal | Rapports | AC-Rapports.dc.html | P2 |  |
| Menu principal | Support | AC-Support.dc.html | P2 |  |
| Menu principal | IA de mon organisation | AC-IA.dc.html | W7 |  |
| Menu principal | Historique d’accès | AC-Historique.dc.html |  |  |
| Menu principal | Journal d’audit | AC-Audit.dc.html |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → AC-MonOrganisation.dc.html

**main[Énergie] › section**

- « Sites » — select, options : Tous mes sites (7)
- « Période » — select, options : Semaine du 30/11 au 06/12
- « Pas de temps » — select, options : Jour

**main[Énergie] › section[Par site]**

- « Exporter ▾ » — disclosure

**main[Énergie] › section[Par site] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Énergie] › section[Par site] › table**

- « Villa Hammamet » — link, → AC-FicheSite.dc.html, action de ligne

### Tables

- **Par site** — colonnes : Site | Production | Consommation | Autoconsommation | Injection | Complément STEG | Données — 7 lignes
  - actions de ligne : Villa Hammamet ×1

### Graphiques

- **Production et consommation par jour** — type bar (1089×416) — séries : Autoconsommation #168760, Injection #7f64c5, Complément STEG #c3454e — légende : Production / Consommation / Autoconsommation / Injection / Complément STEG — aria : Production et consommation par jour, du 30/11 au 06/12

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Énergie] › section[Par site]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>170 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Cap Bon Énergie › Énergie
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- SF
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Bilan de vos 7 sites. Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.
- 1
- Action
- Bilan
- Production
- Consommation
- Autoconsommation
- Injection
- Complément STEG
- 2
- Filtre
- Tous mes sites (7)
- Période
- Semaine du 30/11 au 06/12
- Pas de temps
- Jour
- Phase
- Toutes les phases
- Phase 1
- Phase 2
- Phase 3
- 1 459 kWh
- Incomplet : 1 jour manquant
- 1 812 kWh
- 7 sites
- 836 kWh
- 57 % de la production
- 623 kWh
- vers le réseau
- 976 kWh
- acheté au réseau
- Production et consommation par jour
- 0
- 100
- 200
- 300
- 30/11
- 01/12
- 02/12
- Incomplet
- 03/12
- 04/12
- 05/12
- 06/12
- kWh
- Barre de gauche : production (autoconsommation + injection). Barre de droite : consommation (autoconsommation + complément STEG). Le 03/12, Villa Hammamet n’a envoyé aucune mesure de phase 3 : le total du jour est incomplet.
- Par site
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Site
- Données
- Villa Hammamet
- 148 kWh
- 196 kWh
- 92 kWh
- 56 kWh
- 104 kWh
- Données manquantes
- Maison Korba
- 166 kWh
- 210 kWh
- 101 kWh
- 65 kWh
- 109 kWh
- Complètes
- Résidence Nabeul Centre
- 402 kWh
- 488 kWh
- 231 kWh
- 171 kWh
- 257 kWh
- Ferme Grombalia
- 211 kWh
- 246 kWh
- 118 kWh
- 93 kWh
- 128 kWh
- Dar Kélibia
- 228 kWh
- 96 kWh
- 75 kWh
- 132 kWh
- Estimées
- Atelier Menzel Temime
- 160 kWh
- 214 kWh
- 95 kWh
- 119 kWh
- Kiosque Soliman
- 201 kWh
- 230 kWh
- 103 kWh
- 98 kWh
- 127 kWh
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Production et consommation par jour, du 30/11 au 06/12
- <!DOCTYPE html>
- Admin client – Énergie
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Client — Accueil en arabe (RTL)

- Fichier : `STARK — Conception design - Client — Accueil en arabe (RTL).html`
- Rôle : **client** · Titre : منشأتكتعمل بشكل جيد · Route : `/v2/client?lang=ar` · État : **langue arabe (RTL)**
- Canevas : 390×1120 · langue ar · dir ltr
- Éléments par type : link 10

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| التنقل | الرئيسية | CL-Accueil.dc.html |  |  |
| التنقل | الطاقة | CL-Energie.dc.html |  |  |
| التنقل | الفاتورة | CL-Facture.dc.html |  |  |
| التنقل | الطلبات | CL-Demandes.dc.html |  |  |
| التنقل | الحساب | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[منشأتك تعمل بشكل جيد]**

- « دار قليبية · منشأتان ▾ » — link, groupe 1/2
- « الإشعارات، إشعار جديد » — link, groupe 2/2
- « فاتورة الستاغ التقديرية · نوفمبر–ديسمبر 92,300 د.ت −122,300 د.ت بفضل الشمس ‹ » — link, → CL-Facture.dc.html, groupe 1/2
- « الصيانة القادمة الأربعاء 14/04/2027 » — link, → CL-Maintenances.dc.html, groupe 2/2

**(page)**

- « المساعد » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « دار قليبية · منشأتان ▾ », « الإشعارات، إشعار جديد »

<details><summary>39 chaînes (clés i18n)</summary>

- دار قليبية
- · منشأتان ▾
- مرحبًا رانيا،
- منشأتك
- تعمل بشكل جيد
- في الخدمة ·
- 2,4 kW
- حاليًا
- 62 %
- شمسي
- اليوم، تغطي الشمس 62 % من استهلاكك.
- على الساعة 14:47 · بعض القيم تقديرية
- أنتجته ألواحك
- 17,2
- kWh
- استُعمل مباشرة في منزلك
- 6,1
- أُرسل إلى الشبكة
- 11,1
- اشتريته من الستاغ
- 3,7
- فاتورة الستاغ التقديرية · نوفمبر–ديسمبر
- 92,300 د.ت
- −122,300
- د.ت بفضل الشمس
- ‹
- الصيانة القادمة
- الأربعاء 14/04/2027
- الرئيسية
- الطاقة
- الفاتورة
- الطلبات
- الحساب
- الإشعارات، إشعار جديد
- 62 % من استهلاكك تغطيه الشمس اليوم
- المساعد
- التنقل
- <!DOCTYPE html>
- العميل – الرئيسية

</details>

---

## Client — Accueil

- Fichier : `STARK — Conception design - Client — Accueil.html`
- Rôle : **client** · Titre : Votre installationfonctionne bien · Route : `/v2/client`
- Canevas : 390×1120 · langue fr · dir ltr
- Éléments par type : link 10

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Votre installation fonctionne bien]**

- « Dar Kélibia · 2 installations ▾ » — link, groupe 1/2
- « Notifications, 1 nouvelle » — link, groupe 2/2
- « Facture STEG estimée · nov.–déc. 92,300 DT −122,300 DT grâce au soleil › » — link, → CL-Facture.dc.html, groupe 1/2
- « Prochain entretien Mercredi 14/04/2027 » — link, → CL-Maintenances.dc.html, groupe 2/2

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Dar Kélibia · 2 installations ▾ », « Notifications, 1 nouvelle »

<details><summary>36 chaînes (clés i18n)</summary>

- Dar Kélibia
- · 2 installations ▾
- Bonjour Rania,
- Votre installation
- fonctionne bien
- En service · 2,4 kW en ce moment
- 62 %
- solaire
- Aujourd'hui, le soleil couvre 62 % de ce que vous consommez.
- à 14:47 · quelques valeurs estimées
- Produit par vos panneaux
- 17,2
- kWh
- Utilisé directement chez vous
- 6,1
- Envoyé au réseau
- 11,1
- Acheté à la STEG
- 3,7
- Facture STEG estimée · nov.–déc.
- 92,300 DT
- −122,300 DT grâce au soleil
- ›
- Prochain entretien
- Mercredi 14/04/2027
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Notifications, 1 nouvelle
- 62 % de votre consommation couverte par le soleil aujourd'hui
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Accueil

</details>

---

## Client — Ajouter un REPORT

- Fichier : `STARK — Conception design - Client — Ajouter un REPORT.html`
- Rôle : **client** · Titre : Ma facture STEG · Route : `/v2/client/facture/report`
- Canevas : 390×844 · langue fr · dir ltr
- Éléments par type : link 2 · input 5 · button 1

### Éléments interactifs

**div(dialog)[Ajouter un REPORT]**

- « Fermer » — link, → CL-Facture.dc.html
- « Valeur du REPORT (kWh) » — input, type=text
- « Début de la période » — input, type=text
- « Fin de la périodeCe champ est obligatoire. » — input, type=text
- « Annuler » — link, → CL-Facture.dc.html, groupe 1/2
- « Enregistrer » — button, groupe 2/2

**div(dialog)[Ajouter un REPORT] › fieldset[RECOMMANDÉ]**

- « Numéro de facture » — input, type=text, placeholder « EX-… »
- « Date d’émission » — input, type=text, placeholder « jj/mm/aaaa »

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Enregistrer »

Régions ARIA : dialog

<details><summary>24 chaînes (clés i18n)</summary>

- Ma facture STEG
- Ajouter un REPORT
- Recopiez la valeur du REPORT écrite sur votre facture STEG.
- ×
- Valeur du REPORT (kWh)
- Début de la période
- Fin de la période
- Ce champ est obligatoire.
- RECOMMANDÉ
- Numéro de facture
- Date d’émission
- Justificatif (photo ou PDF)
- PDF
- facture-nov-dec.pdf
- PDF · 412 Ko
- Le REPORT sera compté dans votre crédit une fois validé. Une correction crée une nouvelle version, l’ancienne reste visible.
- Annuler
- Enregistrer
- Fermer
- EX-…
- jj/mm/aaaa
- Retirer
- <!DOCTYPE html>
- Client – Ajouter un REPORT

</details>

---

## Client — Alerte avec guide (P2)

- Fichier : `STARK — Conception design - Client — Alerte avec guide (P2).html`
- Rôle : **client** · Titre : Votre installation produit moins que d'habitude · Route : `/v2/client/alerte`
- Canevas : 390×1100 · langue fr · dir ltr
- Éléments par type : link 1 · button 2

### Éléments interactifs

**main[Votre installation produit moins que d'habitude]**

- « ‹ Accueil » — link, → CL-Accueil.dc.html
- « Problème résolu » — button, groupe 1/2
- « J'ai besoin d'un technicien » — button, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Problème résolu », « J'ai besoin d'un technicien »

<details><summary>25 chaînes (clés i18n)</summary>

- ‹ Accueil
- ALERTE · MINEURE
- Votre installation produit moins que d'habitude
- Depuis ce matin, Dar Kélibia produit environ 30 % de moins qu'un jour ensoleillé. Ce n'est pas grave. Essayez ces étapes simples.
- Lundi 07/12/2026 · 11:05 · demande n° TK-2026-1044
- Que faire ?
- ✦ Généré par IA
- 1
- Regardez le ciel
- Des nuages ou de la poussière de sable réduisent la production. Attendez une journée de soleil.
- 2
- Vérifiez l’écran de l’onduleur
- Le voyant doit être vert. S’il est rouge, choisissez « J’ai besoin d’un technicien ».
- 3
- Regardez vos panneaux depuis le sol
- Une ombre nouvelle (antenne, linge, arbre) peut gêner. Ne montez pas sur le toit.
- 4
- Revenez demain
- Si la production reste basse 2 jours de suite, demandez un technicien.
- À vérifier avant toute décision. Ne touchez jamais aux câbles ni à l'onduleur ouvert.
- Problème résolu
- J'ai besoin d'un technicien
- « Problème résolu » ferme votre demande. Pour une alerte critique, ce bouton n'apparaît pas : un technicien intervient toujours.
- <!DOCTYPE html>
- Client – Alerte avec guide

</details>

---

## Client — Assistant IA (P2)

- Fichier : `STARK — Conception design - Client — Assistant IA (P2).html`
- Rôle : **client** · Titre : Client – Assistant · Route : `/v2/client/assistant`
- Canevas : 390×844 · langue fr · dir ltr
- Éléments par type : link 3 · input 1 · button 1

### Éléments interactifs

**header**

- « Retour » — link, → CL-Accueil.dc.html

**(page)**

- « Parler à un humain » — link
- « Votre question➤ » — input, type=text, placeholder « Écrivez votre question… », groupe 1/2
- « Envoyer » — button, groupe 2/2

**main**

- « Voir ma facture estimée › » — link, → CL-Facture.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Parler à un humain », « Envoyer »

<details><summary>25 chaînes (clés i18n)</summary>

- ‹
- Assistant STARK
- P2 · répond en quelques secondes
- Parler à un humain
- Aujourd'hui, 15:02
- Pourquoi ma production a baissé le 4 décembre ?
- ✦ Généré par IA
- Le 4 décembre, vos panneaux ont produit
- 12,8 kWh
- , contre environ 21 kWh les autres jours. Le ciel était très nuageux à Kélibia ce jour-là. Aucune alarme n'a été enregistrée : votre installation a fonctionné normalement.
- À vérifier avant toute décision.
- Et ma facture, elle va augmenter ?
- Non, l'effet est très faible : votre facture estimée de novembre–décembre reste à
- 92,300 DT
- .
- Voir ma facture estimée ›
- Ma production est-elle normale ?
- Quand est le prochain entretien ?
- Votre question
- ➤
- Retour
- Écrivez votre question…
- Envoyer
- <!DOCTYPE html>
- Client – Assistant

</details>

---

## Client — Facture, REPORT en attente de validation + confirmation

- Fichier : `STARK — Conception design - Client — Facture, REPORT en attente de validation + confirmation.html`
- Rôle : **client** · Titre : Ma facture STEG · Route : `/v2/client/facture?etat=report-en-attente` · État : **REPORT en attente + confirmation**
- Canevas : 390×2310 · langue fr · dir ltr
- Éléments par type : button 3 · disclosure 1 · link 7 · chip 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Période de facturation | Période précédente |  |  |  |
| Période de facturation | Période suivante |  |  |  |
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Ma facture STEG]**

- « Détail du calcul ▾ » — disclosure

**main[Ma facture STEG] › section[Mon REPORT]**

- « + Ajouter » — link, → CL-FactureReport.dc.html

**main[Ma facture STEG] › section[Aide]**

- « Demander à l’assistant » — chip, → CL-Assistant.dc.html, groupe 1/2
- « Parler à un humain » — chip, → CL-Demandes.dc.html, groupe 2/2

**main[Ma facture STEG] › section[Ma facture réelle]**

- « Montant TTC de la factureDT » — input, type=text
- « Enregistrer et comparer » — button

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Détail du calcul ▾ », « Enregistrer et comparer »

### États conditionnels du gabarit (`sc-if`)

- `{{ p.missing }}` — ⚠ Données manquantes
- `{{ p.missing }}` — {{ p.miss }} · {{ p.cov }}
- `{{ p.current }}` — Période en cours · calcul au 08/12/2026
- `{{ p.complete }}` — {{ l.label }}{{ l.sub }}{{ l.value }} Total estimé TTC{{ p.amount }} REPORT à transférermax(crédit − importée,
- `{{ p.missing }}` — Le détail n’est pas calculé : il manque des mesures sur cette période.
- `{{ p.hasReal }}` — Estimation et facture réelle Estimation{{ p.amount }} Facture réelle28,410 DT Écart (réel − estimation) : +1,3
- `{{ p.noReal }}` — Montant TTC de la factureDT Début{{ p.start }}Fin{{ p.end }} + Photo, PDF ou vidéo50 Mo au maximum Enregistrer — contrôles : Montant TTC de la facture · Enregistrer et comparer

Clés d’état : i

Régions ARIA : status, live

États détectés dans le texte : waiting « ✓ REPORT enregistré En attente de validation par votre explo » ; waiting « REPORT enregistré En attente de validation par votre exploit » ; waiting « VERSION 2 · ◷ En attente de validation » ; waiting « ◷ En attente de validation » ; empty « Pas encore comptée : votre crédit utilise la version 1 (58 k » ; error « Facture du 01/05 au 30/06/2026 VERSION 2 · ✓ Validé 102 kWh  » ; error « VERSION 2 · ✓ Validé 102 kWh Erreur de saisie corrigée · 14/ » ; error « Erreur de saisie corrigée · 14/07/2026 »

<details><summary>147 chaînes (clés i18n)</summary>

- ✓
- REPORT enregistré
- En attente de validation par votre exploitant.
- ×
- Dar Kélibia · P2
- Ma facture STEG
- Ce que votre prochaine facture devrait coûter.
- ESTIMATION
- ◷ Calcul provisoire
- Montant estimé ·
- 01/11/2026 – 31/12/2026
- 10,255 DT
- Toutes taxes comprises (TTC)
- Période en cours · calcul au 08/12/2026
- Cette facture est une simulation, elle ne remplace pas votre facture STEG officielle.
- ‹
- Période de facturation
- ›
- ↓
- Énergie importée
- 236 kWh
- Achetée au réseau
- ↑
- Énergie injectée
- 151 kWh
- Envoyée au réseau
- ◎
- Crédit disponible
- 209 kWh
- REPORT 58 kWh + injection
- ≡
- Énergie nette facturable
- 27 kWh
- Ce qui reste à payer
- Détail du calcul
- ▾
- Grille EX-2026.1 · en vigueur depuis le 01/01/2026
- Tarifs d’exemple fictifs, pas les tarifs officiels de la STEG.
- REPORT validé
- − 58 kWh
- − 151 kWh
- max(importée − crédit, 0)
- Tranche 1 · de 0 à 200 kWh
- 27 kWh × 0,120 DT
- 3,240 DT
- Tranche 2 · de 200 à 600 kWh
- 0 kWh × 0,190 DT
- 0,000 DT
- Tranche 3 · au-delà de 600 kWh
- 0 kWh × 0,290 DT
- Redevance fixe (exemple)
- 4,500 DT
- Location du compteur (exemple)
- 1,200 DT
- Taxe locale (exemple)
- 0,005 DT par kWh facturable
- 0,135 DT
- Sous-total hors taxes
- 9,075 DT
- TVA (exemple) 13 %
- 1,180 DT
- Total estimé TTC
- REPORT à transférer
- max(crédit − importée, 0) · période suivante
- 0 kWh
- Mon REPORT
- + Ajouter
- Le REPORT est l’énergie que la STEG vous doit, écrite sur votre facture. Ajoutez-le pour qu’il compte dans votre crédit.
- Facture du 01/09 au 31/10/2026
- VERSION 2 ·
- ◷ En attente de validation
- 61 kWh
- Correction envoyée aujourd’hui à 20:31 · justificatif : facture-sept-oct.pdf
- Pas encore comptée : votre crédit utilise la version 1 (58 kWh) jusqu’à la validation.
- VERSION 1 ·
- ✓ Validé · utilisée pour le calcul
- 58 kWh
- Saisi le 11/11/2026 · sera remplacée si la version 2 est validée
- Facture du 01/07 au 31/08/2026
- ✓ Validé
- ·
- ⚙ Saisi par l’exploitant
- 95 kWh
- « Cliente sans accès internet ce mois-là : facture lue au téléphone. »
- Saisi par Med Trabelsi le 15/09/2026
- Facture du 01/05 au 30/06/2026
- 102 kWh
- Erreur de saisie corrigée · 14/07/2026
- VERSION 1 · ⟲ Remplacée par la version 2
- 120 kWh
- Saisi le 12/07/2026 · conservée dans l’historique
- Une question sur cette estimation ?
- Demander à l’assistant
- Parler à un humain
- Les réponses de l’assistant sont générées par IA, à vérifier avant toute décision.
- Ma facture réelle
- Saisissez le montant de votre facture STEG pour le comparer à l’estimation.
- Montant TTC de la facture
- DT
- Début
- 01/11/2026
- Fin
- 31/12/2026
- + Photo, PDF ou vidéo
- 50 Mo au maximum
- Enregistrer et comparer
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Fermer
- Période précédente
- Période suivante
- Aide
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Ma facture STEG (REPORT en attente)
- ⚠ Données manquantes
- Le détail n’est pas calculé : il manque des mesures sur cette période.
- Estimation et facture réelle
- Estimation
- Facture réelle
- 28,410 DT
- Écart (réel − estimation) :
- +1,346 DT
- (+4,7 %)
- Justificatif : facture-steg-mai-juin.jpg
- Bilan gain / perte
- Montant de référence (facture STEG)
- ↗ Perte : vous avez payé 1,346 DT de plus que l’estimation
- REPORT restant
- Reporté sur la période suivante, en plus de ce bilan.
- ⚖ Comparée à la facture réelle
- ✓ Estimation validée
- Sans mesure du 14/09 au 16/09/2026
- 58 jours mesurés sur 61
- Tranche
- · au-delà de
- · de
- Partiel :
- Montant incomplet
- Des mesures manquent : nous ne calculons pas de montant avec des zéros.
- Non calculé
- REPORT
- + injection

</details>

---

## Client — Facture, chargement et erreur

- Fichier : `STARK — Conception design - Client — Facture, chargement et erreur.html`
- Rôle : **client** · Titre : Ma facture STEG · Route : `/v2/client/facture?etat=chargement` · État : **chargement puis erreur**
- Canevas : 820×874 · langue fr · dir ltr
- Éléments par type : link 13 · button 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html
- « Assistant » — link, → CL-Assistant.dc.html

**main[Ma facture STEG] › section(alert)[Impossible d’afficher votre estimation]**

- « Réessayer » — button, groupe 1/2
- « Parler à un humain » — link, → CL-Demandes.dc.html, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Réessayer »

Régions ARIA : busy « Chargement de votre estimation », alert

États détectés dans le texte : loading « Chargement Dar Kélibia · P2 Ma facture STEG Calcul de votre  » ; loading « Chargement » ; error « Erreur » ; error « Code de l’erreur : EST-503 · à donner au support si besoin »

<details><summary>20 chaînes (clés i18n)</summary>

- Chargement
- Dar Kélibia · P2
- Ma facture STEG
- Calcul de votre estimation…
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Erreur
- Impossible d’afficher votre estimation
- Le service ne répond pas pour le moment. Vos données ne sont pas perdues.
- Réessayer
- Parler à un humain
- Code de l’erreur : EST-503 · à donner au support si besoin
- Chargement de votre estimation
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Ma facture STEG (chargement et erreur)

</details>

---

## Client — Facture, compte en lecture seule

- Fichier : `STARK — Conception design - Client — Facture, compte en lecture seule.html`
- Rôle : **client** · Titre : Ma facture STEG · Route : `/v2/client/facture?etat=lecture-seule` · État : **compte en lecture seule**
- Canevas : 390×2280 · langue fr · dir ltr
- Éléments par type : link 7 · button 4 · disclosure 1 · chip 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Période de facturation | Période précédente |  |  |  |
| Période de facturation | Période suivante |  |  |  |
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Ma facture STEG] › div(status)**

- « Contacter le support » — link, → CL-Demandes.dc.html

**main[Ma facture STEG]**

- « Détail du calcul ▾ » — disclosure

**main[Ma facture STEG] › section[Mon REPORT]**

- « Ajouter » — button

**main[Ma facture STEG] › section[Aide]**

- « Demander à l’assistant » — chip, → CL-Assistant.dc.html, groupe 1/2
- « Parler à un humain » — chip, → CL-Demandes.dc.html, groupe 2/2

**main[Ma facture STEG] › section[Ma facture réelle]**

- « Montant TTC de la factureDT » — input, type=text
- « Enregistrer et comparer » — button, désactivé

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Détail du calcul ▾ », « Ajouter »

### États conditionnels du gabarit (`sc-if`)

- `{{ p.missing }}` — ⚠ Données manquantes
- `{{ p.missing }}` — {{ p.miss }} · {{ p.cov }}
- `{{ p.current }}` — Période en cours · calcul au 08/12/2026
- `{{ p.complete }}` — {{ l.label }}{{ l.sub }}{{ l.value }} Total estimé TTC{{ p.amount }} REPORT à transférermax(crédit − importée,
- `{{ p.missing }}` — Le détail n’est pas calculé : il manque des mesures sur cette période.
- `{{ p.hasReal }}` — Estimation et facture réelle Estimation{{ p.amount }} Facture réelle28,410 DT Écart (réel − estimation) : +1,3
- `{{ p.noReal }}` [read-only] — Montant TTC de la factureDT Début{{ p.start }}Fin{{ p.end }} + Photo, PDF ou vidéo50 Mo au maximum Enregistrer — contrôles : Montant TTC de la facture · Enregistrer et comparer

Clés d’état : i

Régions ARIA : status, live

États détectés dans le texte : read-only « Compte en lecture seule L’essai gratuit est terminé. Vous po » ; read-only « Compte en lecture seule » ; read-only « Mon REPORT Ajouter Compte en lecture seule » ; read-only « Ajouter Compte en lecture seule » ; error « Facture du 01/05 au 30/06/2026 VERSION 2 · ✓ Validé 102 kWh  » ; error « VERSION 2 · ✓ Validé 102 kWh Erreur de saisie corrigée · 14/ » ; error « Erreur de saisie corrigée · 14/07/2026 » ; read-only « Compte en lecture seule : la saisie est désactivée. »

<details><summary>142 chaînes (clés i18n)</summary>

- Dar Kélibia · P2
- Ma facture STEG
- Ce que votre prochaine facture devrait coûter.
- Compte en lecture seule
- L’essai gratuit est terminé. Vous pouvez consulter et exporter vos estimations, mais plus rien ajouter ni modifier.
- Contacter le support
- ESTIMATION
- ◷ Calcul provisoire
- Montant estimé ·
- 01/11/2026 – 31/12/2026
- 10,255 DT
- Toutes taxes comprises (TTC)
- Période en cours · calcul au 08/12/2026
- Cette facture est une simulation, elle ne remplace pas votre facture STEG officielle.
- ‹
- Période de facturation
- ›
- ↓
- Énergie importée
- 236 kWh
- Achetée au réseau
- ↑
- Énergie injectée
- 151 kWh
- Envoyée au réseau
- ◎
- Crédit disponible
- 209 kWh
- REPORT 58 kWh + injection
- ≡
- Énergie nette facturable
- 27 kWh
- Ce qui reste à payer
- Détail du calcul
- ▾
- Grille EX-2026.1 · en vigueur depuis le 01/01/2026
- Tarifs d’exemple fictifs, pas les tarifs officiels de la STEG.
- REPORT validé
- − 58 kWh
- − 151 kWh
- max(importée − crédit, 0)
- Tranche 1 · de 0 à 200 kWh
- 27 kWh × 0,120 DT
- 3,240 DT
- Tranche 2 · de 200 à 600 kWh
- 0 kWh × 0,190 DT
- 0,000 DT
- Tranche 3 · au-delà de 600 kWh
- 0 kWh × 0,290 DT
- Redevance fixe (exemple)
- 4,500 DT
- Location du compteur (exemple)
- 1,200 DT
- Taxe locale (exemple)
- 0,005 DT par kWh facturable
- 0,135 DT
- Sous-total hors taxes
- 9,075 DT
- TVA (exemple) 13 %
- 1,180 DT
- Total estimé TTC
- REPORT à transférer
- max(crédit − importée, 0) · période suivante
- 0 kWh
- Mon REPORT
- Ajouter
- Le REPORT est l’énergie que la STEG vous doit, écrite sur votre facture. Ajoutez-le pour qu’il compte dans votre crédit.
- Facture du 01/09 au 31/10/2026
- VERSION 1 ·
- ✓ Validé
- 58 kWh
- N° EX-1026-41502 · émise le 10/11/2026 · justificatif : facture-sept-oct.pdf
- Corriger
- Facture du 01/07 au 31/08/2026
- ·
- ⚙ Saisi par l’exploitant
- 95 kWh
- « Cliente sans accès internet ce mois-là : facture lue au téléphone. »
- Saisi par Med Trabelsi le 15/09/2026
- Facture du 01/05 au 30/06/2026
- VERSION 2 ·
- 102 kWh
- Erreur de saisie corrigée · 14/07/2026
- VERSION 1 · ⟲ Remplacée par la version 2
- 120 kWh
- Saisi le 12/07/2026 · conservée dans l’historique
- Une question sur cette estimation ?
- Demander à l’assistant
- Parler à un humain
- Les réponses de l’assistant sont générées par IA, à vérifier avant toute décision.
- Ma facture réelle
- Saisissez le montant de votre facture STEG pour le comparer à l’estimation.
- Montant TTC de la facture
- DT
- Début
- 01/11/2026
- Fin
- 31/12/2026
- + Photo, PDF ou vidéo
- 50 Mo au maximum
- Enregistrer et comparer
- Compte en lecture seule : la saisie est désactivée.
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Période précédente
- Période suivante
- Aide
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Ma facture STEG (lecture seule)
- ⚠ Données manquantes
- Le détail n’est pas calculé : il manque des mesures sur cette période.
- Estimation et facture réelle
- Estimation
- Facture réelle
- 28,410 DT
- Écart (réel − estimation) :
- +1,346 DT
- (+4,7 %)
- Justificatif : facture-steg-mai-juin.jpg
- Bilan gain / perte
- Montant de référence (facture STEG)
- ↗ Perte : vous avez payé 1,346 DT de plus que l’estimation
- REPORT restant
- Reporté sur la période suivante, en plus de ce bilan.
- ⚖ Comparée à la facture réelle
- ✓ Estimation validée
- Sans mesure du 14/09 au 16/09/2026
- 58 jours mesurés sur 61
- Tranche
- · au-delà de
- · de
- Partiel :
- Montant incomplet
- Des mesures manquent : nous ne calculons pas de montant avec des zéros.
- Non calculé
- REPORT
- + injection

</details>

---

## Client — Facture, première fois (vide)

- Fichier : `STARK — Conception design - Client — Facture, première fois (vide).html`
- Rôle : **client** · Titre : Ma facture STEG · Route : `/v2/client/facture?etat=vide` · État : **première fois (vide)**
- Canevas : 390×1140 · langue fr · dir ltr
- Éléments par type : link 7

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Ma facture STEG] › section[Mon REPORT]**

- « + Ajouter mon premier REPORT » — link, → CL-FactureReport.dc.html

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

États détectés dans le texte : empty « Vous n’avez pas encore saisi de REPORT. »

<details><summary>32 chaînes (clés i18n)</summary>

- Maison Sidi Bou Saïd · P2
- Ma facture STEG
- Ce que votre prochaine facture devrait coûter.
- ESTIMATION
- Votre première estimation arrive bientôt
- Votre installation est en service depuis le 05/12/2026. Il nous faut quelques jours de mesures pour calculer une estimation fiable.
- Première période de facturation
- 01/12/2026 – 31/01/2027
- 3 jours mesurés sur 62
- Cette facture est une simulation, elle ne remplacera pas votre facture STEG officielle.
- Mon REPORT
- Vous n’avez pas encore saisi de REPORT.
- Où le trouver ?
- Sur votre dernière facture STEG, cherchez la ligne
- « REPORT »
- : c’est l’énergie que la STEG vous doit. Recopiez sa valeur en kWh.
- Exemple de facture
- REPORT ………
- 64 kWh
- + Ajouter mon premier REPORT
- Pas de facture sous la main ? Vous pourrez l’ajouter plus tard.
- Ma facture réelle
- Vous pourrez la comparer à l’estimation quand la première période sera terminée, après le 31/01/2027.
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Ma facture STEG (première fois)

</details>

---

## Client — Ma facture STEG estimée (P2)

- Fichier : `STARK — Conception design - Client — Ma facture STEG estimée (P2).html`
- Rôle : **client** · Titre : Ma facture STEG · Route : `/v2/client/facture` · Composant partagé : estimated-bills
- Canevas : 390×2200 · langue fr · dir ltr
- Éléments par type : button 3 · disclosure 1 · link 8 · chip 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Période de facturation | Période précédente |  |  |  |
| Période de facturation | Période suivante |  |  |  |
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Ma facture STEG]**

- « Détail du calcul ▾ » — disclosure

**main[Ma facture STEG] › section[Mon REPORT]**

- « + Ajouter » — link, → CL-FactureReport.dc.html
- « Corriger » — link, → CL-FactureReport.dc.html

**main[Ma facture STEG] › section[Aide]**

- « Demander à l’assistant » — chip, → CL-Assistant.dc.html, groupe 1/2
- « Parler à un humain » — chip, → CL-Demandes.dc.html, groupe 2/2

**main[Ma facture STEG] › section[Ma facture réelle]**

- « Montant TTC de la factureDT » — input, type=text
- « Enregistrer et comparer » — button

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Détail du calcul ▾ », « Enregistrer et comparer »

### États conditionnels du gabarit (`sc-if`)

- `{{ p.missing }}` — ⚠ Données manquantes
- `{{ p.missing }}` — {{ p.miss }} · {{ p.cov }}
- `{{ p.current }}` — Période en cours · calcul au 08/12/2026
- `{{ p.complete }}` — {{ l.label }}{{ l.sub }}{{ l.value }} Total estimé TTC{{ p.amount }} REPORT à transférermax(crédit − importée,
- `{{ p.missing }}` — Le détail n’est pas calculé : il manque des mesures sur cette période.
- `{{ p.hasReal }}` — Estimation et facture réelle Estimation{{ p.amount }} Facture réelle28,410 DT Écart (réel − estimation) : +1,3
- `{{ p.noReal }}` — Montant TTC de la factureDT Début{{ p.start }}Fin{{ p.end }} + Photo, PDF ou vidéo50 Mo au maximum Enregistrer — contrôles : Montant TTC de la facture · Enregistrer et comparer

Clés d’état : i

Régions ARIA : live

États détectés dans le texte : error « Facture du 01/05 au 30/06/2026 VERSION 2 · ✓ Validé 102 kWh  » ; error « VERSION 2 · ✓ Validé 102 kWh Erreur de saisie corrigée · 14/ » ; error « Erreur de saisie corrigée · 14/07/2026 »

<details><summary>138 chaînes (clés i18n)</summary>

- Dar Kélibia · P2
- Ma facture STEG
- Ce que votre prochaine facture devrait coûter.
- ESTIMATION
- ◷ Calcul provisoire
- Montant estimé ·
- 01/11/2026 – 31/12/2026
- 10,255 DT
- Toutes taxes comprises (TTC)
- Période en cours · calcul au 08/12/2026
- Cette facture est une simulation, elle ne remplace pas votre facture STEG officielle.
- ‹
- Période de facturation
- ›
- ↓
- Énergie importée
- 236 kWh
- Achetée au réseau
- ↑
- Énergie injectée
- 151 kWh
- Envoyée au réseau
- ◎
- Crédit disponible
- 209 kWh
- REPORT 58 kWh + injection
- ≡
- Énergie nette facturable
- 27 kWh
- Ce qui reste à payer
- Détail du calcul
- ▾
- Grille EX-2026.1 · en vigueur depuis le 01/01/2026
- Tarifs d’exemple fictifs, pas les tarifs officiels de la STEG.
- REPORT validé
- − 58 kWh
- − 151 kWh
- max(importée − crédit, 0)
- Tranche 1 · de 0 à 200 kWh
- 27 kWh × 0,120 DT
- 3,240 DT
- Tranche 2 · de 200 à 600 kWh
- 0 kWh × 0,190 DT
- 0,000 DT
- Tranche 3 · au-delà de 600 kWh
- 0 kWh × 0,290 DT
- Redevance fixe (exemple)
- 4,500 DT
- Location du compteur (exemple)
- 1,200 DT
- Taxe locale (exemple)
- 0,005 DT par kWh facturable
- 0,135 DT
- Sous-total hors taxes
- 9,075 DT
- TVA (exemple) 13 %
- 1,180 DT
- Total estimé TTC
- REPORT à transférer
- max(crédit − importée, 0) · période suivante
- 0 kWh
- Mon REPORT
- + Ajouter
- Le REPORT est l’énergie que la STEG vous doit, écrite sur votre facture. Ajoutez-le pour qu’il compte dans votre crédit.
- Facture du 01/09 au 31/10/2026
- VERSION 1 ·
- ✓ Validé
- 58 kWh
- N° EX-1026-41502 · émise le 10/11/2026 · justificatif : facture-sept-oct.pdf
- Corriger
- Facture du 01/07 au 31/08/2026
- ·
- ⚙ Saisi par l’exploitant
- 95 kWh
- « Cliente sans accès internet ce mois-là : facture lue au téléphone. »
- Saisi par Med Trabelsi le 15/09/2026
- Facture du 01/05 au 30/06/2026
- VERSION 2 ·
- 102 kWh
- Erreur de saisie corrigée · 14/07/2026
- VERSION 1 · ⟲ Remplacée par la version 2
- 120 kWh
- Saisi le 12/07/2026 · conservée dans l’historique
- Une question sur cette estimation ?
- Demander à l’assistant
- Parler à un humain
- Les réponses de l’assistant sont générées par IA, à vérifier avant toute décision.
- Ma facture réelle
- Saisissez le montant de votre facture STEG pour le comparer à l’estimation.
- Montant TTC de la facture
- DT
- Début
- 01/11/2026
- Fin
- 31/12/2026
- + Photo, PDF ou vidéo
- 50 Mo au maximum
- Enregistrer et comparer
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Période précédente
- Période suivante
- Aide
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Ma facture STEG
- ⚠ Données manquantes
- Le détail n’est pas calculé : il manque des mesures sur cette période.
- Estimation et facture réelle
- Estimation
- Facture réelle
- 28,410 DT
- Écart (réel − estimation) :
- +1,346 DT
- (+4,7 %)
- Justificatif : facture-steg-mai-juin.jpg
- Bilan gain / perte
- Montant de référence (facture STEG)
- ↗ Perte : vous avez payé 1,346 DT de plus que l’estimation
- REPORT restant
- Reporté sur la période suivante, en plus de ce bilan.
- ⚖ Comparée à la facture réelle
- ✓ Estimation validée
- Sans mesure du 14/09 au 16/09/2026
- 58 jours mesurés sur 61
- Tranche
- · au-delà de
- · de
- Partiel :
- Montant incomplet
- Des mesures manquent : nous ne calculons pas de montant avec des zéros.
- Non calculé
- REPORT
- + injection

</details>

---

## Client — Ma facture STEG, période comparée à la facture réelle

- Fichier : `STARK — Conception design - Client — Ma facture STEG, période comparée à la facture réelle.html`
- Rôle : **client** · Titre : Ma facture STEG · Route : `/v2/client/facture?etat=comparee` · État : **période comparée à la facture réelle**
- Canevas : 390×2200 · langue fr · dir ltr
- Éléments par type : button 2 · disclosure 1 · link 8 · chip 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Période de facturation | Période précédente |  |  |  |
| Période de facturation | Période suivante |  |  |  |
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Ma facture STEG]**

- « Détail du calcul ▾ » — disclosure

**main[Ma facture STEG] › section[Mon REPORT]**

- « + Ajouter » — link, → CL-FactureReport.dc.html
- « Corriger » — link, → CL-FactureReport.dc.html

**main[Ma facture STEG] › section[Aide]**

- « Demander à l’assistant » — chip, → CL-Assistant.dc.html, groupe 1/2
- « Parler à un humain » — chip, → CL-Demandes.dc.html, groupe 2/2

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Détail du calcul ▾ »

### États conditionnels du gabarit (`sc-if`)

- `{{ p.missing }}` — ⚠ Données manquantes
- `{{ p.missing }}` — {{ p.miss }} · {{ p.cov }}
- `{{ p.current }}` — Période en cours · calcul au 08/12/2026
- `{{ p.complete }}` — {{ l.label }}{{ l.sub }}{{ l.value }} Total estimé TTC{{ p.amount }} REPORT à transférermax(crédit − importée,
- `{{ p.missing }}` — Le détail n’est pas calculé : il manque des mesures sur cette période.
- `{{ p.hasReal }}` — Estimation et facture réelle Estimation{{ p.amount }} Facture réelle28,410 DT Écart (réel − estimation) : +1,3
- `{{ p.noReal }}` — Montant TTC de la factureDT Début{{ p.start }}Fin{{ p.end }} + Photo, PDF ou vidéo50 Mo au maximum Enregistrer — contrôles : Montant TTC de la facture · Enregistrer et comparer

Clés d’état : i

Régions ARIA : live

États détectés dans le texte : error « Facture du 01/05 au 30/06/2026 VERSION 2 · ✓ Validé 102 kWh  » ; error « VERSION 2 · ✓ Validé 102 kWh Erreur de saisie corrigée · 14/ » ; error « Erreur de saisie corrigée · 14/07/2026 »

<details><summary>136 chaînes (clés i18n)</summary>

- Dar Kélibia · P2
- Ma facture STEG
- Ce que votre prochaine facture devrait coûter.
- ESTIMATION
- ⚖ Comparée à la facture réelle
- Montant estimé ·
- 01/05/2026 – 30/06/2026
- 27,064 DT
- Toutes taxes comprises (TTC)
- Cette facture est une simulation, elle ne remplace pas votre facture STEG officielle.
- ‹
- Période de facturation
- ›
- ↓
- Énergie importée
- 520 kWh
- Achetée au réseau
- ↑
- Énergie injectée
- 310 kWh
- Envoyée au réseau
- ◎
- Crédit disponible
- 374 kWh
- REPORT 64 kWh + injection
- ≡
- Énergie nette facturable
- 146 kWh
- Ce qui reste à payer
- Détail du calcul
- ▾
- Grille EX-2026.1 · en vigueur depuis le 01/01/2026
- Tarifs d’exemple fictifs, pas les tarifs officiels de la STEG.
- REPORT validé
- − 64 kWh
- − 310 kWh
- max(importée − crédit, 0)
- Tranche 1 · de 0 à 200 kWh
- 146 kWh × 0,120 DT
- 17,520 DT
- Tranche 2 · de 200 à 600 kWh
- 0 kWh × 0,190 DT
- 0,000 DT
- Tranche 3 · au-delà de 600 kWh
- 0 kWh × 0,290 DT
- Redevance fixe (exemple)
- 4,500 DT
- Location du compteur (exemple)
- 1,200 DT
- Taxe locale (exemple)
- 0,005 DT par kWh facturable
- 0,730 DT
- Sous-total hors taxes
- 23,950 DT
- TVA (exemple) 13 %
- 3,114 DT
- Total estimé TTC
- REPORT à transférer
- max(crédit − importée, 0) · période suivante
- 0 kWh
- Mon REPORT
- + Ajouter
- Le REPORT est l’énergie que la STEG vous doit, écrite sur votre facture. Ajoutez-le pour qu’il compte dans votre crédit.
- Facture du 01/09 au 31/10/2026
- VERSION 1 ·
- ✓ Validé
- 58 kWh
- N° EX-1026-41502 · émise le 10/11/2026 · justificatif : facture-sept-oct.pdf
- Corriger
- Facture du 01/07 au 31/08/2026
- ·
- ⚙ Saisi par l’exploitant
- 95 kWh
- « Cliente sans accès internet ce mois-là : facture lue au téléphone. »
- Saisi par Med Trabelsi le 15/09/2026
- Facture du 01/05 au 30/06/2026
- VERSION 2 ·
- 102 kWh
- Erreur de saisie corrigée · 14/07/2026
- VERSION 1 · ⟲ Remplacée par la version 2
- 120 kWh
- Saisi le 12/07/2026 · conservée dans l’historique
- Une question sur cette estimation ?
- Demander à l’assistant
- Parler à un humain
- Les réponses de l’assistant sont générées par IA, à vérifier avant toute décision.
- Ma facture réelle
- Saisissez le montant de votre facture STEG pour le comparer à l’estimation.
- Estimation et facture réelle
- Estimation
- Facture réelle
- 28,410 DT
- Écart (réel − estimation) :
- +1,346 DT
- (+4,7 %)
- Justificatif : facture-steg-mai-juin.jpg
- Bilan gain / perte
- Montant de référence (facture STEG)
- ↗ Perte : vous avez payé 1,346 DT de plus que l’estimation
- REPORT restant
- Reporté sur la période suivante, en plus de ce bilan.
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Période précédente
- Période suivante
- Aide
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Ma facture STEG (comparée)
- ⚠ Données manquantes
- Période en cours · calcul au 08/12/2026
- Le détail n’est pas calculé : il manque des mesures sur cette période.
- Montant TTC de la facture
- DT
- Début
- Fin
- + Photo, PDF ou vidéo
- 50 Mo au maximum
- Enregistrer et comparer
- ✓ Estimation validée
- ◷ Calcul provisoire
- Sans mesure du 14/09 au 16/09/2026
- 58 jours mesurés sur 61
- Tranche
- · au-delà de
- · de
- Partiel :
- Montant incomplet
- Des mesures manquent : nous ne calculons pas de montant avec des zéros.
- Non calculé
- REPORT
- + injection

</details>

---

## Client — Maintenances (P2)

- Fichier : `STARK — Conception design - Client — Maintenances (P2).html`
- Rôle : **client** · Titre : Maintenances · Route : `/v2/client/maintenances`
- Canevas : 390×900 · langue fr · dir ltr
- Éléments par type : button 2 · link 9

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Maintenances] › section**

- « Ajouter à mon agenda » — button, groupe 1/2
- « Changer la date » — button, groupe 2/2

**main[Maintenances] › article**

- « Rapport » — link
- « Rapport » — link
- « Rapport » — link

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Ajouter à mon agenda », « Changer la date », « Rapport », « Rapport », « Rapport »

États détectés dans le texte : empty « 12 avr. 26 Entretien annuel Contrôle complet · aucune anomal » ; empty « Entretien annuel Contrôle complet · aucune anomalie » ; empty « Contrôle complet · aucune anomalie »

<details><summary>30 chaînes (clés i18n)</summary>

- Dar Kélibia · P2
- Maintenances
- Prochain entretien
- Mer. 14/04/2027
- Entretien annuel : nettoyage des panneaux, contrôle de l'onduleur et des câbles. Durée environ 1 h 30.
- Ajouter à mon agenda
- Changer la date
- Historique
- 07
- déc. 26
- Entretien préventif
- Karim J. · panneaux nettoyés, tout est normal
- Rapport
- 03
- nov. 26
- Dépannage
- Onduleur redémarré après coupure
- 12
- avr. 26
- Entretien annuel
- Contrôle complet · aucune anomalie
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Maintenances

</details>

---

## Client — Mes demandes (P2)

- Fichier : `STARK — Conception design - Client — Mes demandes (P2).html`
- Rôle : **client** · Titre : Mes demandes · Route : `/v2/client/demandes`
- Canevas : 390×960 · langue fr · dir ltr
- Éléments par type : button 1 · link 9

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Mes demandes]**

- « + Nouvelle demande » — button, groupe 1/3
- « Question sur la facture estimée 22/11/2026 · réponse de Cap Bon Énergie Clôturée » — link, groupe 2/3
- « Onduleur éteint après coupure 03/11/2026 · résolu par vous Résolue » — link, groupe 3/3

**main[Mes demandes] › section[Production plus faible que d'habitude]**

- « Revoir le guide › » — link, → CL-Alerte.dc.html

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « + Nouvelle demande », « Question sur la facture estimée 22/11/2026 · réponse de Cap Bon Énergie Clôturée », « Onduleur éteint après coupure 03/11/2026 · résolu par vous Résolue »

<details><summary>31 chaînes (clés i18n)</summary>

- Dar Kélibia · P2
- Mes demandes
- + Nouvelle demande
- TK-2026-1044 · aujourd'hui
- En cours
- Production plus faible que d'habitude
- Nouvelle
- 11:05 · alerte reçue
- Guide envoyé
- 11:05 · 4 étapes simples
- Affectée
- 11:40 · technicien : Karim J.
- 14:10 · analyse à distance
- Résolue
- —
- Clôturée
- Revoir le guide ›
- Demandes précédentes
- Question sur la facture estimée
- 22/11/2026 · réponse de Cap Bon Énergie
- Onduleur éteint après coupure
- 03/11/2026 · résolu par vous
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Mes demandes

</details>

---

## Client — Mon compte et mes données (W7)

- Fichier : `STARK — Conception design - Client — Mon compte et mes données (W7).html`
- Rôle : **client** · Titre : Rania Toumi · Route : `/v2/client/compte`
- Canevas : 390×1100 · langue fr · dir ltr
- Éléments par type : link 13

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Mon compte | Langue · Français › | # |  |  |
| Mon compte | Mes informations › | # |  |  |
| Mon compte | Mot de passe › | # |  |  |
| Mon compte | Mes sessions › | # |  |  |
| Mon compte | Télécharger mes données › | # |  |  |
| Mon compte | Déconnexion › | # |  |  |
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Rania Toumi] › section[L'assistant IA]**

- « En savoir plus sur l'IA et mes données › » — link

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « En savoir plus sur l'IA et mes données › »

<details><summary>30 chaînes (clés i18n)</summary>

- RT
- Rania Toumi
- toumi.r@exemple.tn · 2 installations
- L'assistant IA
- W7
- Utiliser l'assistant IA
- Réponses à vos questions et guides en cas d'alerte
- L'assistant lit les mesures de votre installation et vos demandes. Il ne voit pas les autres clients. Si vous le désactivez, vos demandes sont traitées uniquement par des personnes.
- En savoir plus sur l'IA et mes données ›
- Notifications
- Alertes de mon installation
- Facture estimée disponible
- Bilan mensuel par e-mail
- Langue · Français
- ›
- Mes informations
- Mot de passe
- Mes sessions
- Télécharger mes données
- Déconnexion
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Mon compte
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Mon compte et mes données

</details>

---

## Client — Mon énergie (3 étapes)

- Fichier : `STARK — Conception design - Client — Mon énergie (3 étapes).html`
- Rôle : **client** · Titre : Mon énergie · Route : `/v2/client/energie` · Composant partagé : energy
- Canevas : 390×1240 · langue fr · dir ltr
- Éléments par type : chip 10 · link 6

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Accueil | CL-Accueil.dc.html |  |  |
| Navigation | Énergie | CL-Energie.dc.html |  |  |
| Navigation | Facture | CL-Facture.dc.html |  |  |
| Navigation | Demandes | CL-Demandes.dc.html |  |  |
| Navigation | Compte | CL-Compte.dc.html |  |  |

### Éléments interactifs

**main[Mon énergie] › section**

- « Production » — chip, groupe 1/8
- « Consommation » — chip, groupe 2/8
- « Utilisé chez vous » — chip, groupe 3/8
- « Envoyé au réseau » — chip, groupe 4/8
- « Acheté à la STEG » — chip, groupe 5/8
- « Bilan » — chip, groupe 6/8
- « Facture estimée » — chip, groupe 7/8
- « Qualité des données » — chip, groupe 8/8
- « Semaine précédente » — chip, groupe 1/2
- « Semaine suivante » — chip, groupe 2/2

**(page)**

- « Assistant » — link, → CL-Assistant.dc.html

### Interactions découvertes (clic → effet)

- « Production » (main[Mon énergie] › section) → panel
- « Consommation » (main[Mon énergie] › section) → panel
- « Utilisé chez vous » (main[Mon énergie] › section) → panel
- « Envoyé au réseau » (main[Mon énergie] › section) → panel
- « Acheté à la STEG » (main[Mon énergie] › section) → panel
- « Facture estimée » (main[Mon énergie] › section) → panel
- « Qualité des données » (main[Mon énergie] › section) → panel

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Bilan », « Semaine précédente », « Semaine suivante »

### États conditionnels du gabarit (`sc-if`)

- `{{ d.bilan }}` — 
- `{{ d.single }}` — 

Clés d’état : action

<details><summary>74 chaînes (clés i18n)</summary>

- Dar Kélibia · 6 kWc
- Mon énergie
- 1
- Que voulez-vous voir ?
- Production
- Consommation
- Utilisé chez vous
- Envoyé au réseau
- Acheté à la STEG
- Bilan
- Facture estimée
- Qualité des données
- À gauche ce que vous avez produit, à droite ce que vous avez consommé, et d’où vient chaque part.
- 2
- Sur quelle période ?
- Jour
- Semaine
- Mois
- Année
- Autre
- 3
- Détail par phase : non disponible, votre installation est monophasée.
- ‹
- 30/11 – 06/12/2026
- ›
- 30
- 01
- 02
- 03
- 04
- 05
- 06
- Pointillés : valeurs estimées (02/12, 03/12, 06/12)
- Produit
- 137,2
- kWh
- ▲ 4,1 % vs semaine passée
- 43,4
- ▲ 1,8 %
- 31,6 % de votre production
- 93,8
- ▲ 5,3 %
- 36,6
- ▼ 2,9 %
- Soleil : 54,3 % de vos besoins
- Accueil
- Énergie
- Facture
- Demandes
- Compte
- Semaine précédente
- Semaine suivante
- 30/11 · produit 20,4 kWh · consommé 10,6 kWh
- 01/12 · produit 18,1 kWh · consommé 11,8 kWh
- 02/12 · produit 21,6 kWh · consommé 10,9 kWh · estimées
- 03/12 · produit 22,0 kWh · consommé 11,2 kWh · estimées
- 04/12 · produit 12,8 kWh · consommé 12,4 kWh
- 05/12 · produit 20,9 kWh · consommé 12,9 kWh
- 06/12 · produit 21,4 kWh · consommé 10,2 kWh · estimées
- Assistant
- Navigation
- <!DOCTYPE html>
- Client – Mon énergie
- Ce que vos panneaux ont produit.
- Ce que votre maison a utilisé.
- La part du soleil utilisée directement chez vous (autoconsommation).
- Le surplus que vous n’avez pas utilisé, envoyé au réseau STEG (injection).
- Ce qui manquait quand le soleil ne suffisait pas (complément STEG).
- Votre facture STEG estimée avec le solaire.
- Les jours où des mesures manquent ou sont estimées.
- 2px dashed #ffe39a
- · produit
- kWh · consommé
- · estimées

</details>

---

## Commun — Connexion · mobile 390

- Fichier : `STARK — Conception design - Commun — Connexion · mobile 390.html`
- Rôle : **commun** · Titre : Connexion · Route : `/login` · État : **mobile 390 px**
- Canevas : 390×844 · langue fr · dir ltr
- Éléments par type : input 2 · checkbox 1 · button 1 · link 1

### Éléments interactifs

**main[Connexion]**

- « Adresse e-mail » — input, type=email
- « Mot de passe » — input, type=password
- « Rester connecté » — checkbox
- « Se connecter » — button, groupe 1/2
- « Mot de passe oublié ? » — link, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Rester connecté », « Se connecter », « Mot de passe oublié ? »

Régions ARIA : alert

<details><summary>12 chaînes (clés i18n)</summary>

- S
- STARK
- Pilotez vos installations solaires
- Connexion
- L'accès de votre entreprise est suspendu. Contactez STARK : support@stark.tn · +216 71 000 000.
- Adresse e-mail
- Mot de passe
- Rester connecté
- Se connecter
- Mot de passe oublié ?
- <!DOCTYPE html>
- Connexion mobile

</details>

---

## Commun — Connexion

- Fichier : `STARK — Conception design - Commun — Connexion.html`
- Rôle : **commun** · Titre : Pilotez vos installations solaires en toute clarté · Route : `/login`
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : segment 3 · input 2 · button 1 · checkbox 1 · link 2

### Éléments interactifs

**section[Pilotez vos installations solaires en toute clar] › div(group)[Langue / اللغة / Language]**

- « Français » — segment, groupe 1/3
- « العربية » — segment, groupe 2/3
- « English » — segment, groupe 3/3

**main[Connexion] › form**

- « Adresse e-mail » — input, type=email
- « Mot de passe Afficher » — input, type=password, groupe 1/2
- « Afficher » — button, groupe 2/2
- « Rester connecté » — checkbox
- « Mot de passe oublié ? » — link
- « Se connecter → » — link, → AC-Dashboard.dc.html

### Interactions découvertes (clic → effet)

- « العربية » (section[Pilotez vos installations solaires en toute clar] › div(group)[Langue / اللغة / Language]) → changement d’état : تابع منشآتك الشمسية بكل وضوح / الإنتاج والاستهلاك والإنذارات والتدخلات لكل مواقعك، في مكان واحد. / تسجيل الدخول / ادخل إلى فضاء STARK الخاص بك. / البريد الإلكتروني أو كلمة المرور غير صحيحة.
  - « Français » → Pilotez vos installations solaires en toute clarté / Production, consommation, alarmes et interventions de tous vos sites, au même endroit. / Connexion / Accédez à votre espace STARK.
  - « English » → Monitor your solar installations with clarity / Production, consumption, alarms and interventions for all your sites, in one place. / Sign in / Access your STARK space.
- « English » (section[Pilotez vos installations solaires en toute clar] › div(group)[Langue / اللغة / Language]) → changement d’état : Monitor your solar installations with clarity / Production, consumption, alarms and interventions for all your sites, in one place. / Sign in / Access your STARK space. / Incorrect e-mail or password.
  - « Français » → Pilotez vos installations solaires en toute clarté / Production, consommation, alarmes et interventions de tous vos sites, au même endroit. / Connexion / Accédez à votre espace STARK.
  - « العربية » → تابع منشآتك الشمسية بكل وضوح / الإنتاج والاستهلاك والإنذارات والتدخلات لكل مواقعك، في مكان واحد. / تسجيل الدخول / ادخل إلى فضاء STARK الخاص بك.

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Français », « Afficher », « Rester connecté », « Mot de passe oublié ? »

Clés d’état : lang

Régions ARIA : alert

<details><summary>47 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Pilotez vos installations solaires en toute clarté
- Production, consommation, alarmes et interventions de tous vos sites, au même endroit.
- Français
- العربية
- English
- Connexion
- Accédez à votre espace STARK.
- E-mail ou mot de passe incorrect.
- Adresse e-mail
- Mot de passe
- Afficher
- Rester connecté
- Mot de passe oublié ?
- Se connecter
- →
- Après connexion, vous êtes dirigé vers l’espace de votre rôle. Vous avez reçu une invitation ? Utilisez le lien reçu par e-mail pour activer votre compte.
- Langue / اللغة / Language
- <!DOCTYPE html>
- تابع منشآتك الشمسية بكل وضوح
- الإنتاج والاستهلاك والإنذارات والتدخلات لكل مواقعك، في مكان واحد.
- تسجيل الدخول
- ادخل إلى فضاء STARK الخاص بك.
- البريد الإلكتروني أو كلمة المرور غير صحيحة.
- البريد الإلكتروني
- كلمة المرور
- إظهار
- تذكّرني
- نسيت كلمة المرور؟
- دخول
- بعد تسجيل الدخول، يتم توجيهك إلى فضاء دورك. وصلتك دعوة؟ استعمل الرابط المرسل إلى بريدك الإلكتروني لتفعيل حسابك.
- Monitor your solar installations with clarity
- Production, consumption, alarms and interventions for all your sites, in one place.
- Sign in
- Access your STARK space.
- Incorrect e-mail or password.
- E-mail address
- Password
- Show
- Keep me signed in
- Forgot password?
- After signing in, you go straight to your role’s space. Received an invitation? Use the link in your e-mail to activate your account.
- كلمة المرور إظهار
- دخول →
- Password Show
- Sign in →

</details>

---

## Exploitant – Support

- Fichier : `STARK — Conception design - Exploitant – Support.html`
- Rôle : **exploitant** · Titre : Support P2 · Route : `/v2/exploitant/support` · Composant partagé : support
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : link 16 · toggle 1 · chip 1 · button 7 · input 2 · select 2 · textarea 1 · disclosure 3

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Support P2]**

- « Aller aux tickets › » — link, → EX-Tickets.dc.html

**main[Support P2] › section[Parler à un humain]**

- « Démarrer la discussion » — button

**main[Support P2] › section[Écrire une demande]**

- « + Nouvelle demande » — link, → #nouvelle-demande

**main[Support P2] › section[Assistant IA]**

- « Poser une question › » — link

**main[Support P2] › section[Un technicien ne voit pas ses tâches]**

- « RépondreEnvoyer » — input, type=text, placeholder « Répondre au support… », groupe 1/2
- « Envoyer » — button, groupe 2/2

**main[Support P2] › section[Nouvelle demande]**

- « Catégorie » — select, options : Compte et accès / Données et mesures / Rapports et exports / Factures estimées / Autre question
- « Site concerné (facultatif) » — select, options : Aucun site en particulier / Maison Korba / Villa Hammamet / Ferme Menzel Temime / Atelier Nabeul
- « Objet » — input, type=text, placeholder « Ex. : un utilisateur ne reçoit pas son e-mail »
- « Description » — textarea, placeholder « Décrivez ce qui se passe et depuis quand. »
- « + Ajouter une capture d’écran » — button
- « Annuler » — button, groupe 1/2
- « Envoyer la demande » — button, groupe 2/2

**main[Support P2] › section[Questions fréquentes]**

- « Pourquoi certaines valeurs affichent « Données manquantes » ? » — disclosure
- « Que se passe-t-il à la fin des 15 jours d’essai ? » — disclosure
- « L’assistant IA peut-il agir à ma place ? » — disclosure

### Tables

- **Mes demandes** — colonnes : Demande | Statut | Dernière activité — 3 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ », « Démarrer la discussion », « Poser une question › », « Envoyer », « + Ajouter une capture d’écran », « Annuler », « Envoyer la demande », « Pourquoi certaines valeurs affichent « Données manquantes » ? », « Que se passe-t-il à la fin des 15 jours d’essai ? », « L’assistant IA peut-il agir à ma place ? »

États détectés dans le texte : read-only « Support P2 Une question sur la plateforme ? L’équipe STARK v » ; read-only « Une question sur la plateforme ? L’équipe STARK vous répond. » ; empty « Rami (technicien) ne voit aucune tâche depuis ce matin alors » ; empty « Site concerné (facultatif) Aucun site en particulier Maison  » ; empty « Aucun site en particulier » ; read-only « Le compte passe en lecture seule : vous consultez et exporte »

<details><summary>101 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Support
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- MT
- Med Trabelsi
- Exploitant · Cap Bon Énergie
- ▾
- Une question sur la plateforme ? L’équipe STARK vous répond. Le support reste disponible en lecture seule.
- Un problème sur une installation (panne, alarme, production en baisse) ? Il se traite par un ticket, pas par le support.
- Aller aux tickets ›
- Parler à un humain
- Discussion en direct avec un conseiller STARK. Du lundi au samedi, 08:00 – 18:00.
- 2 conseillers disponibles · attente estimée 5 min
- Démarrer la discussion
- Écrire une demande
- Réponse écrite sous 1 jour ouvré. Suivez-la dans « Mes demandes ».
- + Nouvelle demande
- Assistant IA
- Réponse immédiate sur vos données. Il ne remplace pas un conseiller.
- Poser une question ›
- ✦ Généré par IA · À vérifier avant toute décision
- Mes demandes
- 3 demandes · vos demandes et celles de votre équipe
- Demande
- Statut
- Dernière activité
- Un technicien ne voit pas ses tâches
- SUP-2026-0188 · Compte et accès
- Réponse reçue
- Aujourd’hui, 16:40
- Export CSV incomplet pour Maison Korba
- SUP-2026-0181 · Rapports et exports
- En cours
- Hier, 11:05
- Code défaut inconnu sur un onduleur
- SUP-2026-0163 · Données et mesures
- Résolu
- 28/11
- SUP-2026-0188 · ouverte le 04/12 à 10:12
- Rami (technicien) ne voit aucune tâche depuis ce matin alors que je lui en ai affecté deux.
- SK
- Sana K. · Support STARK
- Son accès était limité à un seul site. C’est corrigé côté STARK : il voit maintenant ses 2 tâches. Pouvez-vous confirmer ?
- Répondre
- Envoyer
- Nouvelle demande
- Catégorie
- Compte et accès
- Données et mesures
- Rapports et exports
- Factures estimées
- Autre question
- Site concerné
- (facultatif)
- Aucun site en particulier
- Maison Korba
- Villa Hammamet
- Ferme Menzel Temime
- Atelier Nabeul
- Objet
- Description
- + Ajouter une capture d’écran
- Annuler
- Envoyer la demande
- Copie envoyée à m.trabelsi@exemple.tn
- Questions fréquentes
- Pourquoi certaines valeurs affichent « Données manquantes » ?
- Quand un compteur n’envoie plus de mesures, la période n’est jamais comptée comme zéro. Elle apparaît hachurée et les totaux indiquent qu’ils sont incomplets.
- Que se passe-t-il à la fin des 15 jours d’essai ?
- Le compte passe en lecture seule : vous consultez et exportez vos données, mais vous ne pouvez plus rien modifier. Seul STARK peut changer ce statut ; écrivez au support.
- L’assistant IA peut-il agir à ma place ?
- Non. Il répond et propose des liens, mais ne crée, ne modifie et ne ferme rien. Ses réponses sont à vérifier.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- Répondre au support…
- Ex. : un utilisateur ne reçoit pas son e-mail
- Décrivez ce qui se passe et depuis quand.
- <!DOCTYPE html>
- Exploitant – Support

</details>

---

## Exploitant — Contrôle des données

- Fichier : `STARK — Conception design - Exploitant — Contrôle des données.html`
- Rôle : **exploitant** · Titre : Contrôle des données · Route : `/v2/exploitant/controle-donnees`
- Canevas : 1440×1120 · langue fr · dir ltr
- Éléments par type : link 16 · toggle 1 · chip 1 · button 9

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table**

- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne

**main[Contrôle des données] › section[Trous de mesure à traiter] › table**

- « Créer un ticket » — link, action de ligne
- « Créer un ticket » — link, action de ligne
- « Voir la MES » — link, action de ligne

### Tables

- **Complétude par site · 30/11 – 06/12/2026** — colonnes : Site | Sources | 30/11 | 01/12 | 02/12 | 03/12 | 04/12 | 05/12 | 06/12 | Complétude | État |  — 7 lignes — pagination « 11 – 06/12 » 
  - actions de ligne : Vérifier ×7
- **Trous de mesure à traiter** — colonnes : Site | Source | Début | Durée | Cause probable | Action — 3 lignes
  - actions de ligne : Créer un ticket ×2 ; Voir la MES ×1

### Interactions découvertes (clic → effet)

- « Vérifier » (main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table) → panel ; dialog « Villa Hammamet » [Fermer · Relancer · Créer un ticket]
  - « Relancer » → 14:51
- « Vérifier » (main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table) → panel ; dialog « Maison Korba » [Fermer · Relancer]
  - « Relancer » → 14:51
- « Vérifier » (main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table) → panel ; dialog « Résidence Nabeul Centre » [Fermer · Relancer]
  - « Relancer » → 14:51
- « Vérifier » (main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table) → panel ; dialog « Ferme Grombalia » [Fermer · Relancer]
  - « Relancer » → 14:51
- « Vérifier » (main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table) → panel ; dialog « Dar Kélibia » [Fermer · Relancer · Créer un ticket]
  - « Relancer » → 14:51
- « Vérifier » (main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table) → panel ; dialog « Atelier Menzel Temime » [Fermer · Relancer]
  - « Relancer » → 14:51
- « Vérifier » (main[Contrôle des données] › section[Complétude par site · 30/11 – 06/12/2026] › table) → panel ; dialog « Kiosque Soliman » [Fermer · Relancer · Créer un ticket]
  - « Relancer » → 14:51

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ », « Créer un ticket », « Créer un ticket », « Voir la MES »

### États conditionnels du gabarit (`sc-if`)

- `{{ chkOpen }}` [overlay, empty, toast] — Vérification{{ chk.title }}{{ chk.sub }} × {{ chk.summary }}Vérifié à {{ chk.time }} {{ it.icon }}{{ it.label  — contrôles : Fermer · Relancer · Créer un ticket
- `{{ chk.hasIssue }}` — Créer un ticket — contrôles : Créer un ticket

Clés d’état : chkRun, chk

États détectés dans le texte : empty « Sites complets 4 / 7 aucun intervalle manquant » ; empty « aucun intervalle manquant »

<details><summary>153 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Contrôle des données
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- MT
- Med Trabelsi
- Exploitant · Cap Bon Énergie
- ▾
- Les mesures manquantes ne sont jamais comptées comme zéro : repérez-les ici.
- 24 h
- 7 jours
- 30 jours
- Complétude moyenne
- 96,4 %
- sur 7 jours, 26 sources
- Sites complets
- 4 / 7
- aucun intervalle manquant
- Sources en retard
- 4
- toutes sur Villa Hammamet
- Valeurs estimées
- 1,2 %
- Dar Kélibia principalement
- Complétude par site · 30/11 – 06/12/2026
- Complètes
- Estimées
- Données manquantes
- Site
- Sources
- 30/11
- 01/12
- 02/12
- 03/12
- 04/12
- 05/12
- 06/12
- Complétude
- État
- Villa Hammamet
- Triphasé
- 85,7 %
- Vérifier
- Maison Korba
- 100 %
- Résidence Nabeul Centre
- Ferme Grombalia
- Dar Kélibia
- Monophasé
- 2
- Atelier Menzel Temime
- Kiosque Soliman
- 57,1 %
- Trous de mesure à traiter
- Source
- Début
- Durée
- Cause probable
- Action
- Toutes les sources (4)
- 07/12/2026 11:35
- 3 h 12 (en cours)
- Passerelle hors ligne ou coupure internet
- Créer un ticket
- PZEM-004T · Phase 3
- 03/12/2026 00:00
- Compteur sans réponse
- Toutes les sources (2)
- 30/11/2026 08:00
- 3 jours
- Mise en service en cours
- Voir la MES
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- <!DOCTYPE html>
- Exploitant – Contrôle des données
- Vérification
- ×
- La vérification lit les mesures reçues. Elle ne modifie aucune donnée et n’agit pas sur l’équipement.
- Relancer
- Réception des mesures
- Aucune mesure depuis le
- . Vérifiez la passerelle et la connexion internet.
- Dernière mesure à
- : retard de plus de 30 min.
- Dernière mesure reçue il y a 4 min.
- Complétude sur 7 jours
- Ces périodes ne sont pas comptées comme zéro.
- Elles restent signalées « Estimées ».
- 100 % des mesures attendues sont présentes.
- Horodatage
- Heure de l’équipement alignée sur la plateforme (écart inférieur à 1 s).
- Compteur d’énergie
- Index toujours croissant, aucune remise à zéro.
- Valeurs plausibles
- Puissance mesurée entre 0 et
- , cohérente avec l’installation.
- Phases
- Les 3 phases sont présentes.
- Aucun problème détecté
- points à traiter
- point à traiter
- repeating-linear-gradient(45deg,#c9d2e3 0 3px,#fff 3px 6px)
- sources ·
- 3 jours complétés par estimation.
- Complétude 7 jours :
- 10,4 kW
- 6,2 kW
- 4 sources · Triphasé
- 2 points à traiter
- Vérifié à
- 14:47
- ✕
- Aucune mesure depuis le 07/12/2026 11:35. Vérifiez la passerelle et la connexion internet.
- ✓
- Puissance mesurée entre 0 et 10,4 kW, cohérente avec l’installation.
- !
- Complétude 7 jours : 85,7 %. Ces périodes ne sont pas comptées comme zéro.
- VérificationVilla Hammamet4 sources · Triphasé × 2 points à traiterVérifié à 14:47 ✕Réception des mesuresAucune mesure depuis le 07/12/2026 11:35. Vérifiez la passerelle et la connexion internet. ✓HorodatageHeure de l’éq
- Fermer
- 14:51
- VérificationMaison Korba4 sources · Triphasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure de l’équipement alignée sur la plateforme (écart inférieur à
- VérificationRésidence Nabeul Centre4 sources · Triphasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure de l’équipement alignée sur la plateforme (écart
- VérificationFerme Grombalia4 sources · Triphasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure de l’équipement alignée sur la plateforme (écart inférieu
- 2 sources · Monophasé
- 1 point à traiter
- Puissance mesurée entre 0 et 6,2 kW, cohérente avec l’installation.
- 3 jours complétés par estimation. Elles restent signalées « Estimées ».
- VérificationDar Kélibia2 sources · Monophasé × 1 point à traiterVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure de l’équipement alignée sur la plateforme (écart inférieur à 1 s)
- VérificationAtelier Menzel Temime2 sources · Monophasé × Aucun problème détectéVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure de l’équipement alignée sur la plateforme (écart i
- Complétude 7 jours : 57,1 %. Ces périodes ne sont pas comptées comme zéro.
- VérificationKiosque Soliman2 sources · Monophasé × 1 point à traiterVérifié à 14:47 ✓Réception des mesuresDernière mesure reçue il y a 4 min. ✓HorodatageHeure de l’équipement alignée sur la plateforme (écart inférieur à

</details>

---

## Exploitant — Factures à valider

- Fichier : `STARK — Conception design - Exploitant — Factures à valider.html`
- Rôle : **exploitant** · Titre : Factures estimées à valider P2 · Route : `/v2/exploitant/factures` · Composant partagé : estimated-bills
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 14 · toggle 1 · chip 1 · button 5 · segment 4 · clickable 144 · disclosure 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]**

- « Toutes 8 » — segment, groupe 1/4
- « À valider 3 » — segment, groupe 2/4
- « Données manquantes 2 » — segment, groupe 3/4
- « Validées 3 » — segment, groupe 4/4

**main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]**

- « Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 » — clickable, groupe 1/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026 » — clickable, groupe 2/8, action de ligne
- « Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 » — clickable, groupe 3/8, action de ligne
- « Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 » — clickable, groupe 4/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026 » — clickable, groupe 5/8, action de ligne
- « Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 » — clickable, groupe 6/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026 » — clickable, groupe 7/8, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026 » — clickable, groupe 8/8, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]**

- « Famille Gharbi » — clickable, groupe 1/7, action de ligne
- « Famille Gharbi » — clickable, action de ligne
- « Villa Hammamet Hammamet » — clickable, groupe 2/7, action de ligne
- « Villa Hammamet » — clickable, groupe 1/2, action de ligne
- « Hammamet » — clickable, groupe 2/2, action de ligne
- « Hammamet » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 3/7, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « Montant incomplet » — clickable, groupe 4/7, action de ligne
- « Montant incomplet » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ⚠ Non » — clickable, groupe 6/7, action de ligne
- « ⚠ Non » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 3/7, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « 10,255 DT » — clickable, groupe 4/7, action de ligne
- « 10,255 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]**

- « Syndic Ennour » — clickable, groupe 1/7, action de ligne
- « Syndic Ennour » — clickable, action de ligne
- « Résidence Nabeul Centre Nabeul » — clickable, groupe 2/7, action de ligne
- « Résidence Nabeul Centre » — clickable, groupe 1/2, action de ligne
- « Nabeul » — clickable, groupe 2/2, action de ligne
- « Nabeul » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 3/7, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « 68,184 DT » — clickable, groupe 4/7, action de ligne
- « 68,184 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]**

- « Famille Gharbi » — clickable, groupe 1/7, action de ligne
- « Famille Gharbi » — clickable, action de ligne
- « Villa Hammamet Hammamet » — clickable, groupe 2/7, action de ligne
- « Villa Hammamet » — clickable, groupe 1/2, action de ligne
- « Hammamet » — clickable, groupe 2/2, action de ligne
- « Hammamet » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 3/7, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « 25,651 DT » — clickable, groupe 4/7, action de ligne
- « 25,651 DT » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, groupe 5/7, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 3/7, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « Montant incomplet » — clickable, groupe 4/7, action de ligne
- « Montant incomplet » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ⚠ Non » — clickable, groupe 6/7, action de ligne
- « ⚠ Non » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]**

- « Syndic Ennour » — clickable, groupe 1/7, action de ligne
- « Syndic Ennour » — clickable, action de ligne
- « Résidence Nabeul Centre Nabeul » — clickable, groupe 2/7, action de ligne
- « Résidence Nabeul Centre » — clickable, groupe 1/2, action de ligne
- « Nabeul » — clickable, groupe 2/2, action de ligne
- « Nabeul » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 3/7, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « 157,833 DT » — clickable, groupe 4/7, action de ligne
- « 157,833 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 5/7, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/07/2026 – 31/08/2026 » — clickable, groupe 3/7, action de ligne
- « 01/07/2026 – 31/08/2026 » — clickable, action de ligne
- « 32,290 DT » — clickable, groupe 4/7, action de ligne
- « 32,290 DT » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, groupe 5/7, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/09/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/09/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]**

- « Rania Toumi » — clickable, groupe 1/7, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/7, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « 01/05/2026 – 30/06/2026 » — clickable, groupe 3/7, action de ligne
- « 01/05/2026 – 30/06/2026 » — clickable, action de ligne
- « 27,064 DT » — clickable, groupe 4/7, action de ligne
- « 27,064 DT » — clickable, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, groupe 5/7, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 6/7, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/07/2026 07:00 » — clickable, groupe 7/7, action de ligne
- « 01/07/2026 07:00 » — clickable, action de ligne

**aside(dialog)[Détail de l’estimation]**

- « Fermer » — button
- « Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026 » — disclosure
- « + Saisir un REPORT pour le client » — button
- « ⊘ Rejeter » — button
- « ✓ Valider l’estimation » — button, désactivé

### Tables

- **Factures estimées à valider** — colonnes : Client | Site | Période ⇅ | Montant TTC | État | Données complètes | Calculée le — 8 lignes — pagination « 2026 – 31/12 » 

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « À valider 3 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Données manquantes 2 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Validées 3 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 10,255 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 10,255 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Résidence Nabeul Centre Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Résidence Nabeul Centre » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 68,184 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 68,184 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « Villa Hammamet Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « Villa Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « 25,651 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « 25,651 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client]
- « Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Résidence Nabeul Centre Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Résidence Nabeul Centre » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 157,833 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 157,833 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ⊘ Rejeter · ✓ Valider l’estimation]
- « Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/07/2026 – 31/08/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/07/2026 – 31/08/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 32,290 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 32,290 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/09/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/09/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]) → drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Toutes 8 », « Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 », « Famille Gharbi », « Famille Gharbi », « Villa Hammamet Hammamet », « Villa Hammamet », « Hammamet », « Hammamet », « 01/11/2026 – 31/12/2026 », « 01/11/2026 – 31/12/2026 », « Montant incomplet », « Montant incomplet », « ◷ Calcul provisoire », « ◷ Calcul provisoire », « ◷ Calcul provisoire », « ⚠ Non », « ⚠ Non », « 08/12/2026 07:00 », « 08/12/2026 07:00 »

### États conditionnels du gabarit (`sc-if`)

- `{{ noRows }}` [empty] — Aucune estimation pour ce filtreEssayez « Toutes » pour revoir toute la liste.
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie
- `{{ open }}` [overlay, error, read-only] — {{ d.title }} {{ d.p }} {{ d.stLabel }} ⚠ Données manquantes Lecture seule × ESTIMATION {{ d.amount }} {{ d.am — contrôles : Fermer · + Saisir un REPORT pour le client · ✓ Valider ce REPORT · Refuser… ·  · Annuler · Confirmer le rejet · ⊘ Rejeter
- `{{ d.missing }}` — ⚠ Données manquantes
- `{{ d.hasRej }}` — {{ d.rej }}
- `{{ d.hasReal }}` — Facture réelle saisie par le client : {{ d.real }}
- `{{ d.complete }}` — Énergie importée{{ d.imp }} REPORT validé− {{ d.rep }} Énergie injectée− {{ d.inj }} Énergie nette facturable 
- `{{ d.missing }}` — Le détail n’est pas calculé : il manque des mesures sur cette période.{{ d.miss }} · {{ d.cov }}
- `{{ h.pending }}` — ✓ Valider ce REPORTRefuser…Un refus demande un motif, envoyé au client. — contrôles : ✓ Valider ce REPORT · Refuser…
- `{{ d.done }}` — ✓ Validée par {{ d.by }}
- `{{ d.rejecting }}` — Motif du rejet (obligatoire) Écrivez le motif du rejet. AnnulerConfirmer le rejet — contrôles :  · Annuler · Confirmer le rejet
- `{{ d.actions }}` [error] — ⊘ Rejeter ✓ Valider l’estimation ✓ Valider l’estimation Validation impossible : des mesures manquent sur cette — contrôles : ⊘ Rejeter · ✓ Valider l’estimation · ✓ Valider l’estimation
- `{{ d.cannot }}` — ✓ Valider l’estimation — contrôles : ✓ Valider l’estimation
- `{{ d.complete }}` — ✓ Valider l’estimation — contrôles : ✓ Valider l’estimation
- `{{ d.missing }}` [error] — Validation impossible : des mesures manquent sur cette période.
- `{{ d.missing }}` [error] — Validation impossible : des mesures manquent sur cette période.
- `{{ hasToast }}` [toast] — ✓{{ toast }}× — contrôles : Fermer

Clés d’état : done, filter, sel, repOk, rejecting, toast, notif

Régions ARIA : status, dialog « Détail de l’estimation »

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; read-only « Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Ca » ; read-only « Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Ca » ; read-only « Lecture seule » ; empty « ESTIMATION Montant incomplet Des mesures manquent : aucun mo » ; empty « Des mesures manquent : aucun montant n’est calculé avec des  »

<details><summary>302 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Factures à valider
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Factures estimées à valider
- Estimations des sites de votre périmètre. Vous pouvez aussi saisir un REPORT pour un client.
- Toutes
- 8
- À valider
- Données manquantes
- 2
- Validées
- Client
- Site
- Période ↓
- Montant TTC
- État
- Données complètes
- Calculée le
- Famille Gharbi
- Villa Hammamet
- Hammamet
- 01/11/2026 – 31/12/2026
- Montant incomplet
- ◷ Calcul provisoire
- ⚠ Non
- 08/12/2026 07:00
- Rania Toumi
- Dar Kélibia
- Kélibia
- 10,255 DT
- ✓ Oui
- Syndic Ennour
- Résidence Nabeul Centre
- Nabeul
- 68,184 DT
- 01/09/2026 – 31/10/2026
- 25,651 DT
- ✓ Estimation validée
- 01/11/2026 07:00
- 157,833 DT
- 01/07/2026 – 31/08/2026
- 32,290 DT
- 01/09/2026 07:00
- 01/05/2026 – 30/06/2026
- 27,064 DT
- ⚖ Comparée à la facture réelle
- 01/07/2026 07:00
- Montants calculés avec la grille d’exemple EX-2026.1 (tarifs fictifs). Une estimation avec des mesures manquantes n’a pas de montant et ne peut pas être validée.
- Famille Gharbi · Villa Hammamet
- ⚠ Données manquantes
- Lecture seule
- ×
- ESTIMATION
- Des mesures manquent : aucun montant n’est calculé avec des zéros.
- ↓
- Énergie importée
- 268 kWh
- Partiel : 33 jours mesurés sur 37
- ↑
- Énergie injectée
- 160 kWh
- ◎
- Crédit disponible
- Non calculé
- €
- Nette facturable
- Détail du calcul
- · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026
- Le détail n’est pas calculé : il manque des mesures sur cette période.
- Sans mesure du 03/12/2026 au 07/12/2026
- ·
- 33 jours mesurés sur 37
- Historique du REPORT
- + Saisir un REPORT pour le client
- Facture du 01/09 au 31/10/2026
- Version 1
- ✓ Validé
- 92 kWh
- Saisi par Famille Gharbi le 09/11/2026
- Facture du 01/07 au 31/08/2026
- 140 kWh
- Saisi par Famille Gharbi le 07/09/2026
- ⊘ Rejeter
- ✓ Valider l’estimation
- Validation impossible : des mesures manquent sur cette période.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Filtrer les estimations
- Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026
- Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026
- Détail de l’estimation
- Fermer
- <!DOCTYPE html>
- Exploitant – Factures à valider
- Aucune estimation pour ce filtre
- Essayez « Toutes » pour revoir toute la liste.
- Notifications
- Tout marquer comme lu
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- Facture réelle saisie par le client :
- REPORT validé
- Énergie nette facturable
- max(importée − crédit, 0)
- Redevance fixe (exemple)
- 4,500 DT
- Location du compteur (exemple)
- 1,200 DT
- Taxe locale (exemple) · 0,005 DT / kWh
- Sous-total hors taxes
- TVA (exemple) 13 %
- Total estimé TTC
- REPORT à transférer
- max(crédit − importée, 0) · reporté sur la période suivante
- ✓ Valider ce REPORT
- Refuser…
- Un refus demande un motif, envoyé au client.
- Motif du rejet (obligatoire)
- Écrivez le motif du rejet.
- Annuler
- Confirmer le rejet
- Cap Bon Énergie
- Sana Ferchichi le 03/11/2026 11:05
- 58 jours mesurés sur 61
- Sans mesure du 14/09/2026 au 16/09/2026
- Rejetée par Sana Ferchichi le 04/11/2026 : « REPORT de septembre à confirmer avec le syndic. »
- Med Trabelsi le 02/09/2026 10:15
- Med Trabelsi le 02/07/2026 09:40
- 28,410 DT
- Atelier Sud
- Atelier Kairouan Sud
- Kairouan
- Kairouan PV Services
- 49 jours mesurés sur 61
- Sans mesure du 20/10/2026 au 31/10/2026
- Société Sfax Nord
- Centre commercial Sfax Nord
- Sfax
- Djerba Sun Install
- Tranche
- · au-delà de
- · de
- Version 2
- ◷ En attente de validation
- 61 kWh
- Correction envoyée par Rania Toumi le 08/12/2026 20:31 · la version 1 (58 kWh) reste utilisée en attendant
- 58 kWh
- Saisi par Rania Toumi le 11/11/2026 · justificatif joint
- 95 kWh
- Saisi par l’exploitant Med Trabelsi le 15/09/2026 · « Cliente sans accès internet ce mois-là »
- Facture du 01/05 au 30/06/2026
- 102 kWh
- Version 1 (120 kWh) remplacée le 14/07/2026 · conservée dans l’historique
- 210 kWh
- Saisi par Syndic Ennour le 06/09/2026
- Aucun REPORT
- ◷ À saisir
- Le crédit de nov.–déc. ne compte que l’injection.
- vous, à l’instant
- Validé à l’instant · remplace la version 1 (58 kWh)
- 10px 12px
- 1px solid #f3d7a6
- REPORT validé · Rania Toumi, 61 kWh
- Toutes taxes comprises (TTC)
- Achetée au réseau
- Partiel :
- Envoyée au réseau
- REPORT
- + injection
- max(import − crédit, 0)
- Estimation validée ·
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- Rania Toumi · Dar Kélibia
- 236 kWh
- 151 kWh
- 209 kWh
- REPORT 58 kWh + injection
- 27 kWh
- −
- Tranche 1 · de 0 à 200 kWh
- 27 kWh × 0,120 DT / kWh
- 3,240 DT
- Tranche 2 · de 200 à 600 kWh
- 0 kWh × 0,190 DT / kWh
- 0,000 DT
- Tranche 3 · au-delà de 600 kWh
- 0 kWh × 0,290 DT / kWh
- 0,135 DT
- Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTIMATION 10,255 DT Toutes taxes comprises (TTC) ↓Énergie importée236 kWhAchetée au réseau↑Énergie injectée151 kWhEnvoyée au réseau◎C
- ✓REPORT validé · Rania Toumi, 61 kWh×
- Syndic Ennour · Résidence Nabeul Centre
- 640 kWh
- 288 kWh
- REPORT 0 kWh + injection
- 352 kWh
- 0 kWh
- 200 kWh × 0,120 DT / kWh
- 24,000 DT
- 152 kWh × 0,190 DT / kWh
- 28,880 DT
- 1,760 DT
- Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTIMATION 68,184 DT Toutes taxes comprises (TTC) ↓Énergie importée640 kWhAchetée au réseau↑Énergie injectée288 kWhEnvoy
- 742 kWh
- 466 kWh
- 606 kWh
- REPORT 140 kWh + injection
- 136 kWh
- 136 kWh × 0,120 DT / kWh
- 16,320 DT
- 0,680 DT
- 22,700 DT
- Famille Gharbi · Villa Hammamet 01/09/2026 – 31/10/2026 ✓ Estimation validée Lecture seule × ESTIMATION 25,651 DT Toutes taxes comprises (TTC) ↓Énergie importée742 kWhAchetée au réseau↑Énergie injectée466 kWhEnvoyée au r
- 598 kWh
- Partiel : 58 jours mesurés sur 61
- 351 kWh
- Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes Lecture seule × ESTIMATION Montant incomplet Des mesures manquent : aucun montant n’est calculé avec des zéros. ↓Énergie importée
- 1 820 kWh
- 905 kWh
- 1 115 kWh
- REPORT 210 kWh + injection
- 705 kWh
- 400 kWh × 0,190 DT / kWh
- 76,000 DT
- 105 kWh × 0,290 DT / kWh
- 30,450 DT
- Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lecture seule × ESTIMATION 157,833 DT Toutes taxes comprises (TTC) Rejetée par Sana Ferchichi le 04/11/2026 : « REPORT de septembre à co
- 690 kWh
- 405 kWh
- 507 kWh
- REPORT 102 kWh + injection
- 183 kWh
- 183 kWh × 0,120 DT / kWh
- 21,960 DT
- 0,915 DT
- Rania Toumi · Dar Kélibia 01/07/2026 – 31/08/2026 ✓ Estimation validée Lecture seule × ESTIMATION 32,290 DT Toutes taxes comprises (TTC) ↓Énergie importée690 kWhAchetée au réseau↑Énergie injectée405 kWhEnvoyée au réseau◎
- 520 kWh
- 310 kWh
- 374 kWh
- REPORT 64 kWh + injection
- 146 kWh
- 64 kWh
- 146 kWh × 0,120 DT / kWh
- 17,520 DT
- Rania Toumi · Dar Kélibia 01/05/2026 – 30/06/2026 ⚖ Comparée à la facture réelle Lecture seule × ESTIMATION 27,064 DT Toutes taxes comprises (TTC) Facture réelle saisie par le client : 28,410 DT ↓Énergie importée520 kWhA

</details>

---

## Exploitant — Historique d’accès

- Fichier : `STARK — Conception design - Exploitant — Historique d’accès.html`
- Rôle : **exploitant** · Titre : Historique d’accès · Route : `/v2/exploitant/acces` · Composant partagé : access-history
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 14 · toggle 1 · chip 1 · button 5 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Historique d’accès]**

- « Exporter ▾ » — disclosure
- « Rechercher un utilisateur » — input, type=search, placeholder « Rechercher un utilisateur », groupe 1/5
- « Utilisateur ▾ » — button, groupe 2/5
- « Rôle ▾ » — button, groupe 3/5
- « Résultat ▾ » — button, groupe 4/5
- « 7 derniers jours ▾ » — button, groupe 5/5

**main[Historique d’accès] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

### Tables

- **table** — colonnes : Date et heure | Utilisateur | Rôle | Appareil | Adresse IP | Résultat — 6 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Historique d’accès]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Utilisateur ▾ », « Rôle ▾ », « Résultat ▾ », « 7 derniers jours ▾ »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man » ; error « Après 3 échecs, la connexion est bloquée 15 minutes. Les adr »

<details><summary>116 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Historique d’accès
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Connexions de votre équipe (techniciens et installateurs), sur les 90 derniers jours.
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Utilisateur ▾
- Rôle ▾
- Résultat ▾
- 7 derniers jours ▾
- Date et heure
- Utilisateur
- Rôle
- Appareil
- Adresse IP
- Résultat
- 08/12/2026 07:58
- Rami Jlassi
- r.jlassi@exemple.tn
- Technicien
- Application · Android
- 41.226.•••.87
- Réussie
- 07/12/2026 22:13
- Inconnu
- k.ayed@exemple.tn
- —
- Firefox · Linux
- 102.157.•••.4
- Échouée
- 07/12/2026 22:12
- Bloquée
- 07/12/2026 18:05
- Med Trabelsi
- m.trabelsi@exemple.tn
- Exploitant
- Safari · macOS
- 196.203.•••.40
- 07/12/2026 09:30
- Anis Bouzid
- a.bouzid@exemple.tn
- Installateur
- Chrome · Android
- 197.14.•••.221
- Après 3 échecs, la connexion est bloquée 15 minutes. Les adresses IP sont masquées en partie.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Rechercher un utilisateur
- <!DOCTYPE html>
- Exploitant – Historique d’accès
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Exploitant — Interventions

- Fichier : `STARK — Conception design - Exploitant — Interventions.html`
- Rôle : **exploitant** · Titre : Interventions P2 · Route : `/v2/exploitant/interventions` · Composant partagé : interventions
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 17 · toggle 1 · chip 3 · button 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Interventions P2] › div(tablist)**

- « À venir (3) » — link, groupe 1/3
- « En cours (1) » — link, groupe 2/3
- « Terminées (18) » — link, groupe 3/3

**main[Interventions P2] › section[Rapport d’intervention]**

- « Voir les photos (4) » — chip, groupe 1/2
- « Télécharger le PDF » — chip, export PDF, groupe 2/2

### Tables

- **table** — colonnes : Date | Site | Motif | Technicien | Statut — 4 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « À venir (3) », « En cours (1) », « Terminées (18) », « Voir les photos (4) », « Télécharger le PDF »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>107 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Interventions
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Interventions de votre équipe : vous les planifiez et suivez le travail des techniciens.
- À venir (3)
- En cours (1)
- Terminées (18)
- Date
- Site
- Motif
- Technicien
- Statut
- Aujourd’hui
- 14:00 – 16:00
- Villa Hammamet
- Site hors ligne · passerelle
- Rami Jlassi
- En route
- 09/12
- 09:00 – 11:00
- Phase 3 sans réponse
- Planifiée
- 10/12
- 08:30 – 12:00
- Kiosque Soliman
- Fin de mise en service
- Anis Bouzid
- 15/12
- à confirmer
- Maison Korba
- Défaut d’isolement onduleur
- Non affecté
- À planifier
- Rapport d’intervention
- Terminée
- INT-2026-0318 · Ferme Grombalia · 04/12 · Sami Ben Salem
- Nettoyage des panneaux et contrôle des connecteurs
- Constat
- Poussière importante, 2 connecteurs MC4 serrés
- Durée sur place
- 1 h 40
- Résultat
- Production +6 % le lendemain
- Voir les photos (4)
- Télécharger le PDF
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Exploitant – Interventions
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Exploitant — Mon équipe + inviter un technicien

- Fichier : `STARK — Conception design - Exploitant — Mon équipe + inviter un technicien.html`
- Rôle : **exploitant** · Titre : Mon équipe · Route : `/v2/exploitant/equipe`
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 13 · toggle 1 · chip 7 · button 6 · tab 3 · input 1 · select 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Mon équipe]**

- « + Inviter un technicien » — button

**main[Mon équipe] › div(tablist)**

- « Installateurs 2 » — tab, groupe 1/3
- « Clients 5 » — tab, groupe 2/3
- « Techniciens 3 » — tab, groupe 3/3

**main[Mon équipe] › article**

- « Affecter des sites » — chip, groupe 1/2
- « Voir le planning » — chip, groupe 2/2
- « Affecter des sites » — chip, groupe 1/2
- « Voir le planning » — chip, groupe 2/2
- « Affecter des sites » — chip, groupe 1/2
- « Voir le planning » — chip, groupe 2/2

**div(dialog)[Inviter un technicien]**

- « Fermer » — button
- « Adresse e-mail du technicien * » — input, type=email
- « Sites à lui affecter » — select, options : Villa Hammamet, Maison Korba (2)
- « Annuler » — button, groupe 1/2
- « Envoyer l'invitation » — button, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ », « + Inviter un technicien », « Installateurs 2 », « Clients 5 », « Techniciens 3 », « Affecter des sites », « Voir le planning », « Affecter des sites », « Voir le planning », « Affecter des sites », « Voir le planning », « Fermer », « Annuler », « Envoyer l'invitation »

### États conditionnels du gabarit (`sc-if`)

- `{{ t.multi }}` — Travaille aussi pour une autre entreprise

Régions ARIA : dialog « Inviter un technicien »

<details><summary>73 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Mon équipe
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- MT
- Med Trabelsi
- Exploitant · Cap Bon Énergie
- ▾
- Les installateurs, clients et techniciens rattachés à vous.
- + Inviter un technicien
- Installateurs
- 2
- Clients
- Techniciens
- 3
- KJ
- Karim Jebali
- k.jebali@exemple.tn
- En intervention
- sites affectés
- 6
- interv. semaine
- tickets ouverts
- Travaille aussi pour une autre entreprise
- Affecter des sites
- Voir le planning
- SB
- Sami Bouaziz
- s.bouaziz@exemple.tn
- Disponible
- 0
- NB
- Nizar Belhaj
- n.belhaj@exemple.tn
- Inactif
- Inviter un technicien
- ×
- Adresse e-mail du technicien *
- HM
- Hatem Mansouri
- Compte STARK existant · Technicien
- ✓ Trouvé
- Ce technicien a déjà un compte. Il recevra une demande pour rejoindre Cap Bon Énergie et pourra changer d'organisation depuis son application. Il ne verra que les sites que vous lui affectez.
- Sites à lui affecter
- Villa Hammamet, Maison Korba (2)
- Annuler
- Envoyer l'invitation
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- Fermer
- <!DOCTYPE html>
- Exploitant – Mon équipe

</details>

---

## Exploitant — Planning MES MNT

- Fichier : `STARK — Conception design - Exploitant — Planning MES MNT.html`
- Rôle : **exploitant** · Titre : Planning MES/MNT P2 · Route : `/v2/exploitant/planning` · Composant partagé : planning
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 14 · toggle 1 · chip 4 · button 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Planning MES/MNT P2]**

- « ‹ Semaine précédente » — chip, groupe 1/3
- « Aujourd’hui » — chip, groupe 2/3
- « Semaine suivante › » — chip, groupe 3/3

### Tables

- **À planifier** — colonnes : Site | Type | Motif | Souhaité avant — 2 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « ‹ Semaine précédente », « Aujourd’hui », « Semaine suivante › »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>106 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Planning MES/MNT
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Mises en service (MES) et maintenances (MNT) de vos sites. Glissez une demande « À planifier » dans un jour pour l’affecter à un technicien.
- ‹ Semaine précédente
- Aujourd’hui
- Semaine suivante ›
- Semaine du 07 au 13 décembre 2026
- Mise en service
- Maintenance
- Lun 07
- MNT · 14:00
- Villa Hammamet
- Dépannage
- Mar 08
- MNT · 09:00
- Résidence Nabeul Centre
- Contrôle annuel
- Mer 09
- Phase 3
- Jeu 10
- MES · 08:30
- Kiosque Soliman
- Fin de MES
- Dar Kélibia
- Nettoyage
- Ven 11
- MES · 09:00
- Atelier Menzel Temime
- Extension 2 kWc
- Sam 12
- Dim 13
- À planifier
- 2 demandes
- Site
- Type
- Motif
- Souhaité avant
- Maison Korba
- MNT
- Défaut d’isolement onduleur
- 15/12
- Maintenance semestrielle
- 31/12
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Exploitant – Planning MES/MNT
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Exploitant — Rapports

- Fichier : `STARK — Conception design - Exploitant — Rapports.html`
- Rôle : **exploitant** · Titre : Rapports P2 · Route : `/v2/exploitant/rapports` · Composant partagé : reports
- Canevas : 1440×960 · langue fr · dir ltr
- Éléments par type : link 18 · toggle 1 · chip 1 · button 2 · select 3 · checkbox 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Rapports P2] › section[Rapports générés] › table**

- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne

**main[Rapports P2] › section[Créer un rapport]**

- « Type » — select, options : Bilan énergétique / Disponibilité des sites / Tickets et interventions / Export des mesures
- « Sites » — select, options : Tous mes sites (7)
- « Période » — select, options : Novembre 2026
- « Envoyer automatiquement chaque mois » — checkbox
- « Créer le rapport » — button

### Tables

- **Rapports générés** — colonnes : Rapport | Période | Sites | Créé le |  — 4 lignes — pagination « 01 – 30/11 » 
  - actions de ligne : Télécharger ×4
- **Envois automatiques** — colonnes : Rapport | Fréquence | Destinataires | État — 2 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Télécharger », « Télécharger », « Télécharger », « Télécharger », « Envoyer automatiquement chaque mois », « Créer le rapport »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>107 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Rapports
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Rapports de vos sites, prêts à télécharger ou envoyés automatiquement.
- Rapports générés
- Rapport
- Période
- Créé le
- Bilan mensuel
- PDF · 12 pages
- Novembre 2026
- 7 sites
- 01/12 06:00
- Télécharger
- Disponibilité des sites
- PDF · 4 pages
- Export mesures journalières
- CSV
- 01 – 30/11
- Villa Hammamet
- 28/11 17:42
- Octobre 2026
- 6 sites
- 01/11 06:00
- Envois automatiques
- Fréquence
- Destinataires
- État
- Le 1er de chaque mois
- Sana Ferchichi, Med Trabelsi
- Actif
- Disponibilité
- Chaque lundi
- Med Trabelsi
- Créer un rapport
- Type
- Bilan énergétique
- Tickets et interventions
- Export des mesures
- Tous mes sites (7)
- Format
- PDF
- Excel (.xlsx)
- Envoyer automatiquement chaque mois
- Créer le rapport
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Exploitant – Rapports
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Exploitant — Sites

- Fichier : `STARK — Conception design - Exploitant — Sites.html`
- Rôle : **exploitant** · Titre : Sites 7 · Route : `/v2/exploitant/sites` · Composant partagé : sites
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 21 · toggle 1 · chip 1 · button 5 · segment 2 · disclosure 1 · menu-item 8 · input 1 · row-menu 7

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Sites 7] › div(group)[Affichage]**

- « Liste » — segment, groupe 1/2
- « Carte » — segment, groupe 2/2

**main[Sites 7]**

- « Exporter ▾ » — disclosure
- « Rechercher un site » — input, type=search, placeholder « Rechercher un site, un client, une ville… », groupe 1/5
- « Statut : Tous ▾ » — button, groupe 2/5
- « Client ▾ » — button, groupe 3/5
- « Raccordement ▾ » — button, groupe 4/5
- « Exploitant ▾ » — button, groupe 5/5

**main[Sites 7] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Sites 7] › section › table**

- « Villa Hammamet » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Villa Hammamet » — menu ⋯, déclencheur, action de ligne
- « Maison Korba » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Maison Korba » — menu ⋯, déclencheur, action de ligne
- « Résidence Nabeul Centre » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Résidence Nabeul Centre » — menu ⋯, déclencheur, action de ligne
- « Ferme Grombalia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Ferme Grombalia » — menu ⋯, déclencheur, action de ligne
- « Dar Kélibia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Dar Kélibia » — menu ⋯, déclencheur, action de ligne
- « Atelier Menzel Temime » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Atelier Menzel Temime » — menu ⋯, déclencheur, action de ligne
- « Kiosque Soliman » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Kiosque Soliman » — menu ⋯, déclencheur, action de ligne

**section › table › div(menu)**

- « Ouvrir la fiche du site » — menu-item, → AC-FicheSite.dc.html, groupe 1/6, action de ligne
- « Voir l’énergie » — menu-item, → EX-Energie.dc.html, groupe 2/6, action de ligne
- « Tickets du site » — menu-item, → EX-Tickets.dc.html, groupe 3/6, action de ligne
- « Vérifier les sources » — menu-item, → AC-FicheSite.dc.html, groupe 4/6, action de ligne
- « Modifier les informations » — menu-item, groupe 5/6, action de ligne
- « Affecter un technicien » — menu-item, groupe 6/6, action de ligne

### Tables

- **table** — colonnes : Site | Client | Puissance | Raccordement | Statut | Production aujourd'hui | Dernière mesure | Données | Actions — 7 lignes — pagination « 1–7 sur 7 » 
  - actions de ligne : Villa Hammamet ×1 ; Actions pour Villa Hammamet ×1 ; Maison Korba ×1 ; Actions pour Maison Korba ×1 ; Ouvrir la fiche du site ×1 ; Voir l’énergie ×1 ; Tickets du site ×1 ; Vérifier les sources ×1 ; Modifier les informations ×1 ; Affecter un technicien ×1 ; Résidence Nabeul Centre ×1 ; Actions pour Résidence Nabeul Centre ×1 ; Ferme Grombalia ×1 ; Actions pour Ferme Grombalia ×1 ; Dar Kélibia ×1 ; Actions pour Dar Kélibia ×1 ; Atelier Menzel Temime ×1 ; Actions pour Atelier Menzel Temime ×1 ; Kiosque Soliman ×1 ; Actions pour Kiosque Soliman ×1

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Carte » (main[Sites 7] › div(group)[Affichage]) → panel « Maison Korba » [Villa Hammamet, Hors ligne · Maison Korba, En défaut · Résidence Nabeul Centre, En service · Ferme Grombalia, En service · Dar Kélibia, En service · Atelier Menzel Temime, En service · Kiosque Soliman, En mise en service · Zoomer · Dézoomer · Ouvrir la fiche · Voir l’énergie · Villa HammametHammamet · Maison KorbaKorba · Résidence Nabeul CentreNabeul]
  - « Villa Hammamet, Hors ligne » → Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Résidence Nabeul Centre, En service » → Syndic Ennour / 15 / 58,2 kWh
  - « Ferme Grombalia, En service » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia, En service » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime, En service » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman, En mise en service » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
  - « Villa Hammamet Hammamet » → Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
- « Exporter ▾ » (main[Sites 7]) → changement d’état
- « Actions pour Villa Hammamet » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien]
- « Actions pour Maison Korba » (main[Sites 7] › section › table) → changement d’état
- « Modifier les informations » (section › table › div(menu)) → panel ; dialog « Modifier le site » [Fermer · TriphaséMonophaséTriphasé · Annuler · Enregistrer]
- « Affecter un technicien » (section › table › div(menu)) → panel ; dialog « Affecter un technicien » [Fermer · Annuler · Affecter]
- « Actions pour Résidence Nabeul Centre » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien]
- « Actions pour Ferme Grombalia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien]
- « Actions pour Dar Kélibia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien]
- « Actions pour Atelier Menzel Temime » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien]
- « Actions pour Kiosque Soliman » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Liste », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Statut : Tous ▾ », « Client ▾ », « Raccordement ▾ », « Exploitant ▾ », « Ouvrir la fiche du site », « Voir l’énergie », « Tickets du site », « Vérifier les sources »

### États conditionnels du gabarit (`sc-if`)

- `{{ isList }}` — SiteClientPuissanceRaccordementStatutProduction aujourd'huiDernière mesureDonnéesActions {{ r.name }}{{ r.city — contrôles : {{ r.name }} · Actions pour {{ r.name }} · Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien
- `{{ r.open }}` — Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier les informationsAffecter un t — contrôles : Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier les informations · Affecter un technicien
- `{{ isMap }}` — Tunis →Golfe de TunisGolfe de HammametCap Bon {{ p.name }} +− {{ l.label }} {{ l.n }} Carte illustrative · fou — contrôles : {{ p.label }} · Zoomer · Dézoomer · Ouvrir la fiche · Voir l’énergie · {{ p.name }}{{ p.city }}
- `{{ isEdit }}` [overlay] — Modifier le site{{ mSite }} · {{ mCity }}× Nom du site Ville Puissance installée (kWc) Raccordement{{ mPhase } — contrôles : Fermer ·  ·  ·  ·  · Annuler · Enregistrer
- `{{ isAssign }}` [overlay] — Affecter un technicien{{ mSite }} · {{ mCity }}× Rami JlassiTechnicien · 3 interventions cette semaine · affec — contrôles : Fermer · radio · radio · radio · checkbox · Annuler · Affecter
- `{{ isOff }}` [overlay, toast] — Désactiver le site ?{{ mSite }} · {{ mCity }}× Le site ne remontera plus d’alarmes et ne comptera plus dans vo — contrôles : Fermer · Annuler · Désactiver le site
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : menuAt, sel, view, notif, modal, m

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>219 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Sites
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- 7
- Liste
- Carte
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Statut : Tous ▾
- Client ▾
- Raccordement ▾
- Exploitant ▾
- Site
- Client
- Puissance
- Raccordement
- Statut
- Production aujourd'hui
- Dernière mesure
- Données
- Actions
- Villa Hammamet
- Hammamet
- Famille Gharbi
- 10
- kWc
- Triphasé
- Hors ligne
- 19,8 kWh
- 07/12 11:35
- Données manquantes
- ⋯
- Maison Korba
- Korba
- Famille Mabrouk
- En défaut
- 21,4 kWh
- 07/12 14:45
- Complètes
- Ouvrir la fiche du site
- Voir l’énergie
- Tickets du site
- Vérifier les sources
- Modifier les informations
- Affecter un technicien
- Résidence Nabeul Centre
- Nabeul
- Syndic Ennour
- 15
- En service
- 58,2 kWh
- Ferme Grombalia
- Grombalia
- Ferme Ben Ammar
- 8
- 30,1 kWh
- Dar Kélibia
- Kélibia
- Famille Toumi
- 6
- Monophasé
- 24,6 kWh
- Estimées
- Atelier Menzel Temime
- Menzel Temime
- Atelier Sassi
- 22,9 kWh
- Kiosque Soliman
- Soliman
- Kiosque Hamdi
- En mise en service
- —
- 07/12 14:30
- 1–7 sur 7
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Affichage
- Rechercher un site
- Rechercher un site, un client, une ville…
- Actions pour Villa Hammamet
- Actions pour Maison Korba
- Actions pour Résidence Nabeul Centre
- Actions pour Ferme Grombalia
- Actions pour Dar Kélibia
- Actions pour Atelier Menzel Temime
- Actions pour Kiosque Soliman
- <!DOCTYPE html>
- Exploitant – Sites
- Tunis →
- Golfe de Tunis
- Golfe de Hammamet
- Cap Bon
- +
- −
- Carte illustrative · fournisseur de carte à choisir
- Production aujourd’hui
- Ouvrir la fiche
- Modifier le site
- ×
- Nom du site
- Ville
- Puissance installée (kWc)
- Client lié
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d’audit.
- Annuler
- Enregistrer
- Rami Jlassi
- Technicien · 3 interventions cette semaine · affecté actuellement
- Sami Ben Salem
- Technicien · 1 intervention cette semaine
- Sahel Maintenance
- Sous-traitant · contrat jusqu’au 31/12/2026
- Prévenir le technicien par notification
- Le technicien reçoit les nouvelles alarmes de ce site.
- Affecter
- Désactiver le site ?
- Le site ne remontera plus d’alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- Autre
- Désactiver le site
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- 4
- 1
- ·
- kWc ·
- Tunis →Golfe de TunisGolfe de HammametCap Bon Villa Hammamet Maison Korba Résidence Nabeul Centre Ferme Grombalia Dar Kélibia Atelier Menzel Temime Kiosque Soliman +− En service 4En défaut 1Hors ligne 1En mise en service
- Villa Hammamet, Hors ligne
- Maison Korba, En défaut
- Résidence Nabeul Centre, En service
- Ferme Grombalia, En service
- Dar Kélibia, En service
- Atelier Menzel Temime, En service
- Kiosque Soliman, En mise en service
- Zoomer
- Dézoomer
- Villa Hammamet Hammamet
- Maison Korba Korba
- Résidence Nabeul Centre Nabeul
- Ferme Grombalia Grombalia
- Dar Kélibia Kélibia
- Atelier Menzel Temime Menzel Temime
- Kiosque Soliman Soliman
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »
- Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier les informationsAffecter un technicien
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification es
- Fermer
- Affecter un technicienMaison Korba · Korba× Rami JlassiTechnicien · 3 interventions cette semaine · affecté actuellementSami Ben SalemTechnicien · 1 intervention cette semaineSahel MaintenanceSous-traitant · contrat jusq
- Rami JlassiTechnicien · 3 interventions cette semaine · affecté actuellement
- Rami Jlassi Technicien · 3 interventions cette semaine · affecté actuellement
- Sami Ben SalemTechnicien · 1 intervention cette semaine
- Sami Ben Salem Technicien · 1 intervention cette semaine
- Sahel MaintenanceSous-traitant · contrat jusqu’au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu’au 31/12/2026

</details>

---

## Exploitant — Tableau de bord

- Fichier : `STARK — Conception design - Exploitant — Tableau de bord.html`
- Rôle : **exploitant** · Titre : Bonjour Med, · Route : `/v2/exploitant`
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 27 · toggle 1 · chip 1 · button 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Bonjour Med,]**

- « Affecter les tickets (2) » — link, → EX-Tickets.dc.html
- « Sites en service 4 / 7 1 en défaut · 1 hors ligne · 1 en MES » — link, groupe 1/5
- « Tickets à affecter P2 2 1 critique depuis 2 h 14 » — link, → EX-Tickets.dc.html, groupe 2/5
- « Interventions aujourd’hui P2 2 1 terminée » — link, groupe 3/5
- « MES à valider P2 1 Kiosque Soliman » — link, groupe 4/5
- « Données incomplètes 2 sites complétude 30 j : 96,4 % » — link, → EX-ControleDonnees.dc.html, groupe 5/5

**main[Bonjour Med,] › section[Sites à surveiller]**

- « Tous les sites → » — link, → EX-Sites.dc.html
- « Affecter » — link, → EX-Tickets.dc.html
- « Vérifier » — link, → EX-ControleDonnees.dc.html
- « Contrôler » — link, → EX-ControleDonnees.dc.html
- « Valider la MES » — link

**main[Bonjour Med,] › section[Interventions du jour P2]**

- « Planning → » — link, → EX-Planning.dc.html

**main[Bonjour Med,] › section[Énergie de mon périmètre · aujourd'hui]**

- « Énergie → » — link, → EX-Energie.dc.html

**main[Bonjour Med,] › section[Mes techniciens]**

- « Mon équipe → » — link, → EX-MonEquipe.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ », « Sites en service 4 / 7 1 en défaut · 1 hors ligne · 1 en MES », « Interventions aujourd’hui P2 2 1 terminée », « MES à valider P2 1 Kiosque Soliman », « Valider la MES »

États détectés dans le texte : empty « Aucune mesure depuis 11:35 (4 sources) » ; empty « SB Sami Bouaziz Aucune intervention Disponible » ; empty « Sami Bouaziz Aucune intervention » ; empty « Aucune intervention »

<details><summary>108 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Tableau de bord
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- MT
- Med Trabelsi
- Exploitant · Cap Bon Énergie
- ▾
- Bonjour Med,
- Votre périmètre : 7 sites · 3 techniciens · lun. 07/12/2026
- Affecter les tickets (2)
- Sites en service
- 4 / 7
- 1 en défaut · 1 hors ligne · 1 en MES
- Tickets à affecter
- 2
- 1 critique depuis 2 h 14
- Interventions aujourd’hui
- 1 terminée
- MES à valider
- 1
- Kiosque Soliman
- Données incomplètes
- 2 sites
- complétude 30 j : 96,4 %
- Sites à surveiller
- Tous les sites →
- Critique
- Maison Korba
- Défaut d’isolement onduleur · ticket non affecté
- Affecter
- Hors ligne
- Villa Hammamet
- Aucune mesure depuis 11:35 (4 sources)
- Vérifier
- Estimées
- Dar Kélibia
- 6 % de valeurs estimées sur 7 jours
- Contrôler
- En mise en service
- Checklist MES envoyée par Anis Bouzid
- Valider la MES
- Interventions du jour
- Planning →
- 10:00
- Maintenance préventive · Dar Kélibia
- Karim Jebali · terminée à 11:20
- 14:30
- Dépannage · Maison Korba
- Karim Jebali · en route
- 16:00
- Contrôle compteurs · Villa Hammamet
- À affecter
- Énergie de mon périmètre · aujourd'hui
- Énergie →
- Production
- 211,0
- kWh
- ▲ 6,4 % vs hier
- Autoconsommation
- 84,6
- taux 40,1 %
- Injection réseau
- 126,4
- ▲ 9,3 % vs hier
- Complément STEG
- 54,6
- couverture 60,8 %
- Villa Hammamet sans mesure depuis 11:35 : non comptée, jamais remplacée par zéro.
- Mes techniciens
- Mon équipe →
- KJ
- Karim Jebali
- 2 interventions aujourd’hui
- En intervention
- SB
- Sami Bouaziz
- Aucune intervention
- Disponible
- NB
- Nizar Belhaj
- Compte désactivé
- Inactif
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- <!DOCTYPE html>
- Exploitant – Tableau de bord

</details>

---

## Exploitant — Tickets et alarmes (P2)

- Fichier : `STARK — Conception design - Exploitant — Tickets et alarmes (P2).html`
- Rôle : **exploitant** · Titre : Tickets et alarmes P2 · Route : `/v2/exploitant/tickets` · Composant partagé : tickets
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 13 · toggle 1 · chip 1 · button 4 · select 1 · textarea 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Tickets et alarmes P2]**

- « + Ouvrir un ticket » — button

**main[Tickets et alarmes P2] › aside[Défaut d'isolement onduleur]**

- « Affecter à * » — select, options : Karim Jebali · en intervention, libre à 15:30 / Sami Bouaziz · disponible
- « Note pour le technicien » — textarea
- « Affecter le ticket » — button

### Tables

- **table** — colonnes : Sévérité ⇅ | Ticket | Site | Âge | Statut | Technicien — 5 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « MT Med Trabelsi Exploitant · Cap Bon Énergie ▾ », « + Ouvrir un ticket », « Affecter le ticket »

États détectés dans le texte : waiting « En attente 1 » ; waiting « En attente »

<details><summary>96 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Tickets et alarmes
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- MT
- Med Trabelsi
- Exploitant · Cap Bon Énergie
- ▾
- Chaque alarme ouvre un ticket. Affectez-le à un technicien de votre équipe.
- + Ouvrir un ticket
- À affecter
- 2
- Affectés
- 1
- En cours
- En attente
- Résolus 7 j
- 4
- Sévérité ↓
- Ticket
- Site
- Âge
- Statut
- Technicien
- Critique
- Défaut d’isolement onduleur
- TK-2026-1042
- ·
- alarme
- Maison Korba
- 2 h 14
- Nouvelle
- Majeure
- Site hors ligne
- TK-2026-1043
- Villa Hammamet
- 3 h 12
- Tension réseau élevée
- TK-2026-1038
- Ferme Grombalia
- 1 j 2 h
- Karim Jebali
- Mineure
- Valeurs estimées répétées
- TK-2026-1031
- contrôle données
- Dar Kélibia
- 3 j
- Sami Bouaziz
- Info
- Question sur la facture estimée
- TK-2026-1029
- client
- Résidence Nabeul Centre
- 4 j
- Affectée
- Défaut d'isolement onduleur
- Maison Korba · Growatt MOD 10KTL3-X · code 202
- Le client ne peut pas clôturer ce ticket lui-même (critique).
- Alarme reçue
- · 12:33
- Onduleur en arrêt de sécurité
- Ticket ouvert automatiquement
- Non affecté
- depuis 2 h 14
- Affecter à *
- Karim Jebali · en intervention, libre à 15:30
- Sami Bouaziz · disponible
- Note pour le technicien
- Prévoir le mégohmmètre.
- Affecter le ticket
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- <!DOCTYPE html>
- Exploitant – Tickets et alarmes

</details>

---

## Exploitant — Validation MES

- Fichier : `STARK — Conception design - Exploitant — Validation MES.html`
- Rôle : **exploitant** · Titre : Validation MES P2 · Route : `/v2/exploitant/validation-mes`
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 14 · toggle 1 · chip 2 · button 2 · textarea 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Validation MES P2] › section[Kiosque Soliman]**

- « Commentaire (obligatoire si vous refusez) » — textarea, placeholder « Ex. : reprendre le serrage du connecteur MC4 »
- « Refuser et renvoyer à l’installateur » — chip, groupe 1/2
- « Valider la mise en service » — button, groupe 2/2

### Tables

- **table** — colonnes : Site | Installateur | Déclarée le | Contrôles | Statut — 4 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Refuser et renvoyer à l’installateur », « Valider la mise en service »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>114 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Validation MES
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Les installateurs déclarent les mises en service ; vous les vérifiez avant que le site entre en exploitation.
- À valider
- 2
- dont 1 depuis plus de 24 h
- Refusées ce mois
- 1
- reprise faite par l’installateur
- Validées ce mois
- délai moyen 9 h
- Site
- Installateur
- Déclarée le
- Contrôles
- Statut
- Kiosque Soliman
- 3 kWc · Monophasé
- Anis Bouzid
- 07/12 17:20
- 5 / 6
- Dar Kélibia · extension
- +2 kWc
- 06/12 10:05
- 6 / 6
- Atelier Menzel Temime · extension
- 05/12 16:40
- Validée
- Résidence Kélibia
- 8 kWc · Triphasé
- 02/12 11:30
- 4 / 6
- Refusée
- 3 kWc · Monophasé · déclarée par Anis Bouzid (installateur) le 07/12 à 17:20
- ✓
- Équipements déclarés
- Onduleur Growatt MIN 3000TL-X · compteur PZEM-004T
- Compteur relié à la plateforme
- Première mesure reçue le 07/12 à 15:02
- !
- Mesures sur 24 h
- 19 h de mesures sur 24 : à confirmer demain matin
- Photos de l’installation
- 6 photos : panneaux, onduleur, tableau électrique
- Procès-verbal signé par le client
- PV-2026-0211.pdf
- Client lié et invité
- Kiosque Hamdi · invitation acceptée
- Commentaire (obligatoire si vous refusez)
- Refuser et renvoyer à l’installateur
- Valider la mise en service
- Une mise en service validée fait entrer le site dans les bilans et la facturation estimée.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Ex. : reprendre le serrage du connecteur MC4
- <!DOCTYPE html>
- Exploitant – Validation MES
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Exploitant — Énergie

- Fichier : `STARK — Conception design - Exploitant — Énergie.html`
- Rôle : **exploitant** · Titre : Énergie · Route : `/v2/exploitant/energie` · Composant partagé : energy
- Canevas : 1440×1500 · langue fr · dir ltr
- Éléments par type : link 15 · toggle 1 · chip 1 · button 1 · select 3 · disclosure 1 · menu-item 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | EX-Dashboard.dc.html |  |  |
| Menu principal | Énergie | EX-Energie.dc.html |  |  |
| Menu principal | Sites | EX-Sites.dc.html |  |  |
| Menu principal | Mon équipe | EX-MonEquipe.dc.html |  |  |
| Menu principal | Tickets et alarmes | EX-Tickets.dc.html | P2 |  |
| Menu principal | Interventions | EX-Interventions.dc.html | P2 |  |
| Menu principal | Planning MES/MNT | EX-Planning.dc.html | P2 |  |
| Menu principal | Validation MES | EX-ValidationMES.dc.html | P2 |  |
| Menu principal | Factures à valider | EX-Factures.dc.html | P2 |  |
| Menu principal | Contrôle des données | EX-ControleDonnees.dc.html |  |  |
| Menu principal | Rapports | EX-Rapports.dc.html | P2 |  |
| Menu principal | Historique d’accès | EX-Historique.dc.html |  |  |
| Menu principal | Support | EX-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → EX-MonEquipe.dc.html

**main[Énergie] › section**

- « Sites » — select, options : Tous mes sites (7)
- « Période » — select, options : Semaine du 30/11 au 06/12
- « Pas de temps » — select, options : Jour

**main[Énergie] › section[Par site]**

- « Exporter ▾ » — disclosure

**main[Énergie] › section[Par site] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Énergie] › section[Par site] › table**

- « Villa Hammamet » — link, → AC-FicheSite.dc.html, action de ligne

### Tables

- **Par site** — colonnes : Site | Production | Consommation | Autoconsommation | Injection | Complément STEG | Données — 7 lignes
  - actions de ligne : Villa Hammamet ×1

### Graphiques

- **Production et consommation par jour** — type bar (1089×416) — séries : Autoconsommation #168760, Injection #7f64c5, Complément STEG #c3454e — légende : Production / Consommation / Autoconsommation / Injection / Complément STEG — aria : Production et consommation par jour, du 30/11 au 06/12

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Énergie] › section[Par site]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>168 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Mon équipe
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Validation MES
- Factures à valider
- Contrôle des données
- Rapports
- Historique d’accès
- Support
- Cap Bon Énergie › Énergie
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- MT
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Bilan des 7 sites de votre périmètre. Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.
- 1
- Action
- Bilan
- Production
- Consommation
- Autoconsommation
- Injection
- Complément STEG
- 2
- Filtre
- Tous mes sites (7)
- Période
- Semaine du 30/11 au 06/12
- Pas de temps
- Jour
- Phase
- Toutes les phases
- Phase 1
- Phase 2
- Phase 3
- 1 459 kWh
- Incomplet : 1 jour manquant
- 1 812 kWh
- 7 sites
- 836 kWh
- 57 % de la production
- 623 kWh
- vers le réseau
- 976 kWh
- acheté au réseau
- Production et consommation par jour
- 0
- 100
- 200
- 300
- 30/11
- 01/12
- 02/12
- Incomplet
- 03/12
- 04/12
- 05/12
- 06/12
- kWh
- Barre de gauche : production (autoconsommation + injection). Barre de droite : consommation (autoconsommation + complément STEG). Le 03/12, Villa Hammamet n’a envoyé aucune mesure de phase 3 : le total du jour est incomplet.
- Par site
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Site
- Données
- Villa Hammamet
- 148 kWh
- 196 kWh
- 92 kWh
- 56 kWh
- 104 kWh
- Données manquantes
- Maison Korba
- 166 kWh
- 210 kWh
- 101 kWh
- 65 kWh
- 109 kWh
- Complètes
- Résidence Nabeul Centre
- 402 kWh
- 488 kWh
- 231 kWh
- 171 kWh
- 257 kWh
- Ferme Grombalia
- 211 kWh
- 246 kWh
- 118 kWh
- 93 kWh
- 128 kWh
- Dar Kélibia
- 228 kWh
- 96 kWh
- 75 kWh
- 132 kWh
- Estimées
- Atelier Menzel Temime
- 160 kWh
- 214 kWh
- 95 kWh
- 119 kWh
- Kiosque Soliman
- 201 kWh
- 230 kWh
- 103 kWh
- 98 kWh
- 127 kWh
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Production et consommation par jour, du 30/11 au 06/12
- <!DOCTYPE html>
- Exploitant – Énergie
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Installateur – Support

- Fichier : `STARK — Conception design - Installateur – Support.html`
- Rôle : **installateur** · Titre : Support P2 · Route : `/v2/installateur/support` · Composant partagé : support
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : link 12 · toggle 1 · chip 1 · button 10 · input 7 · select 2 · textarea 1 · disclosure 3 · radio 2 · checkbox 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Support P2]**

- « Aller aux tickets › » — link, → IN-Dashboard.dc.html

**main[Support P2] › section[Parler à un humain]**

- « Démarrer la discussion » — button

**main[Support P2] › section[Écrire une demande]**

- « + Nouvelle demande » — link, → #nouvelle-demande

**main[Support P2] › section[Assistant IA]**

- « Poser une question › » — link

**main[Support P2] › section[Le compteur du site Kélibia n’apparaît pas]**

- « RépondreEnvoyer » — input, type=text, placeholder « Répondre au support… », groupe 1/2
- « Envoyer » — button, groupe 2/2

**main[Support P2] › section[Nouvelle demande]**

- « Catégorie » — select, options : Compte et accès / Données et mesures / Rapports et exports / Factures estimées / Autre question
- « Site concerné (facultatif) » — select, options : Aucun site en particulier / Maison Korba / Villa Hammamet / Résidence Kélibia
- « Objet » — input, type=text, placeholder « Ex. : un utilisateur ne reçoit pas son e-mail »
- « Description » — textarea, placeholder « Décrivez ce qui se passe et depuis quand. »
- « + Ajouter une capture d’écran » — button
- « Annuler » — button, groupe 1/2
- « Envoyer la demande » — button, groupe 2/2

**main[Support P2] › section[Questions fréquentes]**

- « Comment rattacher un compteur à un nouveau site ? » — disclosure
- « Pourquoi certaines valeurs affichent « Données manquantes » ? » — disclosure
- « Que se passe-t-il à la fin des 15 jours d’essai ? » — disclosure

**aside(dialog)[Créer un accès client]**

- « Fermer » — button
- « Prénom * » — input, type=text
- « Nom * » — input, type=text
- « Adresse e-mail *Adresse e-mail invalide. » — input, type=email
- « Téléphone * » — input, type=tel
- « Ville » — input, type=text
- « Créer son site juste après (vous pourrez aussi le faire plus tard) » — checkbox
- « Annuler » — button, groupe 1/2
- « Créer et inviter » — button, groupe 2/2

**aside(dialog)[Créer un accès client] › fieldset[Type de client *]**

- « Particulier » — radio
- « Professionnel » — radio

### Tables

- **Mes demandes** — colonnes : Demande | Statut | Dernière activité — 2 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ », « Démarrer la discussion », « Poser une question › », « Envoyer », « + Ajouter une capture d’écran », « Annuler », « Envoyer la demande », « Comment rattacher un compteur à un nouveau site ? », « Pourquoi certaines valeurs affichent « Données manquantes » ? », « Que se passe-t-il à la fin des 15 jours d’essai ? », « Fermer », « Particulier », « Professionnel », « Créer son site juste après (vous pourrez aussi le faire plus tard) », « Annuler », « Créer et inviter »

Régions ARIA : dialog « Créer un accès client »

États détectés dans le texte : read-only « Support P2 Une question sur la plateforme ? L’équipe STARK v » ; read-only « Une question sur la plateforme ? L’équipe STARK vous répond. » ; waiting « Le compteur du site Kélibia n’apparaît pas SUP-2026-0190 · D » ; waiting « Le compteur du site Kélibia n’apparaît pas SUP-2026-0190 · D » ; waiting « Le compteur du site Kélibia n’apparaît pas En attente STARK » ; waiting « En attente STARK » ; empty « J’ai terminé la mise en service à Kélibia mais aucune mesure » ; empty « Site concerné (facultatif) Aucun site en particulier Maison  »

<details><summary>107 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Support
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- AB
- Anis Bouzid
- Installateur · Cap Bon Énergie
- ▾
- Une question sur la plateforme ? L’équipe STARK vous répond. Le support reste disponible en lecture seule.
- Un problème sur une installation (panne, alarme, production en baisse) ? Il se traite par un ticket, pas par le support.
- Aller aux tickets ›
- Parler à un humain
- Discussion en direct avec un conseiller STARK. Du lundi au samedi, 08:00 – 18:00.
- 2 conseillers disponibles · attente estimée 5 min
- Démarrer la discussion
- Écrire une demande
- Réponse écrite sous 1 jour ouvré. Suivez-la dans « Mes demandes ».
- + Nouvelle demande
- Assistant IA
- Réponse immédiate sur vos données. Il ne remplace pas un conseiller.
- Poser une question ›
- ✦ Généré par IA · À vérifier avant toute décision
- Mes demandes
- 2 demandes · vos demandes
- Demande
- Statut
- Dernière activité
- Le compteur du site Kélibia n’apparaît pas
- SUP-2026-0190 · Données et mesures
- En attente STARK
- Aujourd’hui, 09:47
- Inviter un client final par e-mail
- SUP-2026-0176 · Compte et accès
- Résolu
- 01/12
- SUP-2026-0190 · ouverte le 05/12 à 09:30
- J’ai terminé la mise en service à Kélibia mais aucune mesure n’arrive depuis 2 jours.
- SK
- Sana K. · Support STARK
- Le compteur est bien déclaré. Nous vérifions sa liaison avec la source de données et revenons vers vous aujourd’hui.
- Répondre
- Envoyer
- Nouvelle demande
- Catégorie
- Compte et accès
- Données et mesures
- Rapports et exports
- Factures estimées
- Autre question
- Site concerné
- (facultatif)
- Aucun site en particulier
- Maison Korba
- Villa Hammamet
- Résidence Kélibia
- Objet
- Description
- + Ajouter une capture d’écran
- Annuler
- Envoyer la demande
- Copie envoyée à a.bouzid@exemple.tn
- Questions fréquentes
- Comment rattacher un compteur à un nouveau site ?
- Dans Mise en service, étape « Compteur », choisissez le compteur proposé. Les premières mesures arrivent sous 15 minutes.
- Pourquoi certaines valeurs affichent « Données manquantes » ?
- Quand un compteur n’envoie plus de mesures, la période n’est jamais comptée comme zéro. Elle apparaît hachurée et les totaux indiquent qu’ils sont incomplets.
- Que se passe-t-il à la fin des 15 jours d’essai ?
- Le compte passe en lecture seule : vous consultez et exportez vos données, mais vous ne pouvez plus rien modifier. Seul STARK peut changer ce statut ; écrivez au support.
- Créer un accès client
- ×
- Type de client *
- Particulier
- Professionnel
- Prénom *
- Nom *
- Adresse e-mail *
- Adresse e-mail invalide.
- Téléphone *
- Ville
- Créer son site juste après (vous pourrez aussi le faire plus tard)
- Le client recevra une invitation par e-mail. Il pourra choisir d'utiliser ou non l'assistant IA depuis son compte.
- Créer et inviter
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- Répondre au support…
- Ex. : un utilisateur ne reçoit pas son e-mail
- Décrivez ce qui se passe et depuis quand.
- Fermer
- <!DOCTYPE html>
- Installateur – Support

</details>

---

## Installateur — Créer un site (équipements)

- Fichier : `STARK — Conception design - Installateur — Créer un site (équipements).html`
- Rôle : **installateur** · Titre : Créer un site · Route : `/v2/installateur/sites/nouveau`
- Canevas : 1440×1120 · langue fr · dir ltr
- Éléments par type : link 10 · toggle 1 · chip 1 · button 5 · select 4 · input 9

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Créer un site]**

- « ‹ Retour » — link, → IN-Dashboard.dc.html

**main[Créer un site] › section[Équipements du site] › article**

- « Marque * » — select, options : Growatt
- « Modèle * » — input, type=text
- « N° de série * » — input, type=text
- « Puissance (kW) * » — input, type=text
- « Modèle * » — select, options : PZEM-004T
- « N° de série * » — input, type=text
- « Phase » — input, type=text
- « Modèle * » — select, options : PZEM-004T
- « N° de série * » — input, type=text
- « Phase » — input, type=text
- « Modèle * » — select, options : PZEM-004T
- « N° de série * » — input, type=text
- « Phase » — input, type=text

**main[Créer un site] › section[Équipements du site]**

- « + Ajouter un équipement » — button
- « ‹ Retour » — button, groupe 1/2
- « Continuer › » — button, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ », « + Ajouter un équipement », « ‹ Retour », « Continuer › »

### États conditionnels du gabarit (`sc-if`)

- `{{ m.err }}` — Saisissez le numéro de série du compteur.

<details><summary>79 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Sites › Créer un site
- Créer un site
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- AB
- Anis Bouzid
- Installateur · Cap Bon Énergie
- ▾
- ‹ Retour
- ✓
- Client et adresse
- Installation
- 3
- Équipements
- 4
- Sources de mesure
- Récapitulatif
- Équipements du site
- Site triphasé : un onduleur et un compteur de consommation par phase sont nécessaires.
- Onduleur · production
- ✓ Complet
- Marque *
- Growatt
- Modèle *
- N° de série *
- Puissance (kW) *
- L1
- Compteur consommation ·
- Phase 1
- PZEM-004T
- Phase
- L2
- Phase 2
- L3
- Phase 3
- Incomplet
- Saisissez le numéro de série du compteur.
- + Ajouter un équipement
- Continuer ›
- Client
- Mounir Khelifi
- Site
- Maison Khelifi
- Adresse
- Cité El Wafa, Nabeul
- Puissance
- 10 kWc
- Raccordement
- Triphasé
- Exploitant
- Med Trabelsi
- Le site sera créé avec le statut « En mise en service ». Les mesures apparaîtront après le raccordement des sources.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- <!DOCTYPE html>
- Installateur – Créer un site
- 1px solid #e9f8f2
- 2px solid #3f65ae
- 1px solid #e3e8f1
- PZ-0311
- PZ-0312

</details>

---

## Installateur — Mes clients + créer un accès

- Fichier : `STARK — Conception design - Installateur — Mes clients + créer un accès.html`
- Rôle : **installateur** · Titre : Mes clients · Route : `/v2/installateur/clients`
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 14 · toggle 1 · chip 1 · button 6 · input 6 · radio 2 · checkbox 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Mes clients]**

- « + Créer un accès client » — button
- « Rechercher un client » — input, type=search, placeholder « Rechercher un client, une ville… »

**main[Mes clients] › section › table**

- « Voir » — link, action de ligne
- « Voir » — link, action de ligne
- « Voir » — link, action de ligne
- « Voir » — link, action de ligne
- « Renvoyer » — link, action de ligne

**aside(dialog)[Créer un accès client]**

- « Fermer » — button
- « Prénom * » — input, type=text
- « Nom * » — input, type=text
- « Adresse e-mail *Adresse e-mail invalide. » — input, type=email
- « Téléphone * » — input, type=tel
- « Ville » — input, type=text
- « Créer son site juste après (vous pourrez aussi le faire plus tard) » — checkbox
- « Annuler » — button, groupe 1/2
- « Créer et inviter » — button, groupe 2/2

**aside(dialog)[Créer un accès client] › fieldset[Type de client *]**

- « Particulier » — radio
- « Professionnel » — radio

### Tables

- **table** — colonnes : Client | Téléphone | Sites | Accès | Assistant IA | Créé le | Actions — 5 lignes
  - actions de ligne : Voir ×4 ; Renvoyer ×1

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ », « + Créer un accès client », « Voir », « Voir », « Voir », « Voir », « Renvoyer », « Fermer », « Particulier », « Professionnel », « Créer son site juste après (vous pourrez aussi le faire plus tard) », « Annuler », « Créer et inviter »

Régions ARIA : dialog « Créer un accès client »

<details><summary>83 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Mes clients
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- AB
- Anis Bouzid
- Installateur · Cap Bon Énergie
- ▾
- Chaque client reçoit un accès pour suivre son installation. Il ne voit que ses propres sites.
- + Créer un accès client
- Client
- Téléphone
- Accès
- Assistant IA
- Créé le
- Actions
- Famille Gharbi
- gharbi.f@exemple.tn
- +216 98 111 222
- 1
- Actif
- Utilise l’IA
- 12/10/2026
- Voir
- Famille Mabrouk
- mabrouk.h@exemple.tn
- +216 97 333 444
- A refusé l’IA
- 20/10/2026
- Famille Toumi
- toumi.r@exemple.tn
- +216 22 555 666
- 03/11/2026
- Atelier Sassi
- contact@atelier-sassi.tn
- +216 72 777 888
- —
- 05/11/2026
- Kiosque Hamdi
- hamdi.k@exemple.tn
- +216 50 999 000
- Invitation envoyée
- 28/11/2026
- Renvoyer
- Créer un accès client
- ×
- Type de client *
- Particulier
- Professionnel
- Prénom *
- Nom *
- Adresse e-mail *
- Adresse e-mail invalide.
- Téléphone *
- Ville
- Créer son site juste après (vous pourrez aussi le faire plus tard)
- Le client recevra une invitation par e-mail. Il pourra choisir d'utiliser ou non l'assistant IA depuis son compte.
- Annuler
- Créer et inviter
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- Rechercher un client
- Rechercher un client, une ville…
- Fermer
- <!DOCTYPE html>
- Installateur – Mes clients

</details>

---

## Installateur — Mise en service (P2)

- Fichier : `STARK — Conception design - Installateur — Mise en service (P2).html`
- Rôle : **installateur** · Titre : Mise en service P2 · Route : `/v2/installateur/mise-en-service`
- Canevas : 1440×860 · langue fr · dir ltr
- Éléments par type : link 9 · toggle 1 · chip 1 · button 8

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Mise en service P2]**

- « + Planifier une MES » — button

**main[Mise en service P2] › section[Planifiée 1] › article**

- « Démarrer la MES » — button

**main[Mise en service P2] › section[En cours 2] › article**

- « Continuer la checklist » — button
- « Continuer la checklist » — button

**main[Mise en service P2] › section[À valider par l’exploitant 1] › article**

- « Voir la checklist » — button

**main[Mise en service P2] › section[À corriger 1] › article**

- « Corriger et renvoyer » — button

### Interactions découvertes (clic → effet)

- « + Planifier une MES » (main[Mise en service P2]) → panel ; dialog « Planifier une mise en service » [Fermer · Kiosque Soliman · 3 kWc · MonophaséRésidence Kélibia · 8 kWc · TriphaséDar Kélib · 08:30 – 12:0013:30 – 17:00Journée entière · Anis Bouzid + 1 aideAnis Bouzid seul · Oui, par SMS et e-mailNon · Accès, matériel à prévoir… · Annuler · Planifier]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ », « Démarrer la MES », « Continuer la checklist », « Continuer la checklist », « Voir la checklist », « Corriger et renvoyer »

### États conditionnels du gabarit (`sc-if`)

- `{{ k.note }}` — {{ k.note }}
- `{{ mesOpen }}` [overlay] — Planifier une mise en serviceL’exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.× SiteKiosqu — contrôles : Fermer · date · Accès, matériel à prévoir… · Annuler · Planifier

Clés d’état : mes

<details><summary>93 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Mise en service
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- AB
- Anis Bouzid
- Installateur · Cap Bon Énergie
- ▾
- Faites avancer chaque mise en service. L'exploitant valide l'étape finale.
- + Planifier une MES
- Planifiée
- 1
- Maison Khelifi
- Mounir Khelifi
- ·
- 10
- kWc
- Prévue le 15/12/2026
- 0 / 18
- Démarrer la MES
- En cours
- 2
- Ferme Bou Argoub
- Ferme Ben Ammar
- 12
- Commencée le 05/12/2026
- 11 / 18
- Continuer la checklist
- Atelier Béni Khiar
- Atelier Sassi
- 6
- Commencée le 07/12/2026
- 4 / 14
- À valider par l’exploitant
- Kiosque Soliman
- Kiosque Hamdi
- 3
- Envoyée le 06/12/2026
- 14 / 14
- Voir la checklist
- À corriger
- Dar Korbous
- Famille Toumi
- Retournée le 04/12/2026
- 13 / 14
- Photo du tableau AC manquante
- Corriger et renvoyer
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- <!DOCTYPE html>
- Installateur – Mise en service
- Planifier une mise en service
- L’exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.
- ×
- Site
- Kiosque Soliman · 3 kWc · Monophasé
- Résidence Kélibia · 8 kWc · Triphasé
- Dar Kélibia · extension +2 kWc
- Date
- Créneau
- 08:30 – 12:00
- 13:30 – 17:00
- Journée entière
- Équipe sur place
- Anis Bouzid + 1 aide
- Anis Bouzid seul
- Client prévenu
- Oui, par SMS et e-mail
- Non
- Remarques pour l’exploitant
- Le jour J, suivez les étapes dans « Mise en service » : équipements, compteur relié, photos et procès-verbal signé.
- Annuler
- Planifier
- Planifier une mise en serviceL’exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.× SiteKiosque Soliman · 3 kWc · MonophaséRésidence Kélibia · 8 kWc · TriphaséDar Kélibia · extension +2 kWc Date Créneau08
- Fermer
- Accès, matériel à prévoir…

</details>

---

## Installateur — Planning

- Fichier : `STARK — Conception design - Installateur — Planning.html`
- Rôle : **installateur** · Titre : Planning MES/MNT P2 · Route : `/v2/installateur/planning` · Composant partagé : planning
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 10 · toggle 1 · chip 4 · button 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → IN-MesClients.dc.html

**main[Planning MES/MNT P2]**

- « + Planifier une MES » — button, groupe 1/4
- « ‹ Semaine précédente » — chip, groupe 2/4
- « Aujourd’hui » — chip, groupe 3/4
- « Semaine suivante › » — chip, groupe 4/4

### Tables

- **À planifier** — colonnes : Site | Type | Motif | Souhaité avant — 2 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « + Planifier une MES » (main[Planning MES/MNT P2]) → panel ; dialog « Planifier une mise en service » [Fermer · Kiosque Soliman · 3 kWc · MonophaséRésidence Kélibia · 8 kWc · TriphaséDar Kélib · 08:30 – 12:0013:30 – 17:00Journée entière · Anis Bouzid + 1 aideAnis Bouzid seul · Oui, par SMS et e-mailNon · Accès, matériel à prévoir… · Annuler · Planifier]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « ‹ Semaine précédente », « Aujourd’hui », « Semaine suivante › »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie
- `{{ mesOpen }}` [overlay] — Planifier une mise en serviceL’exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.× SiteKiosqu — contrôles : Fermer · date · Accès, matériel à prévoir… · Annuler · Planifier

Clés d’état : mes, notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>127 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Planning MES/MNT
- Planning MES/MNT
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- AB
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Vos mises en service à venir et les maintenances de vos installations.
- + Planifier une MES
- ‹ Semaine précédente
- Aujourd’hui
- Semaine suivante ›
- Semaine du 07 au 13 décembre 2026
- Maintenance
- Lun 07
- MNT · 14:00
- Villa Hammamet
- Dépannage
- Mar 08
- MNT · 09:00
- Résidence Nabeul Centre
- Contrôle annuel
- Mer 09
- Phase 3
- Jeu 10
- MES · 08:30
- Kiosque Soliman
- Fin de MES
- Dar Kélibia
- Nettoyage
- Ven 11
- MES · 09:00
- Atelier Menzel Temime
- Extension 2 kWc
- Sam 12
- Dim 13
- À planifier
- 2 demandes
- Site
- Type
- Motif
- Souhaité avant
- Maison Korba
- MNT
- Défaut d’isolement onduleur
- 15/12
- Maintenance semestrielle
- 31/12
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Installateur – Planning MES/MNT
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- Planifier une mise en service
- L’exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.
- ×
- Kiosque Soliman · 3 kWc · Monophasé
- Résidence Kélibia · 8 kWc · Triphasé
- Dar Kélibia · extension +2 kWc
- Date
- Créneau
- 08:30 – 12:00
- 13:30 – 17:00
- Journée entière
- Équipe sur place
- Anis Bouzid + 1 aide
- Anis Bouzid seul
- Client prévenu
- Oui, par SMS et e-mail
- Non
- Remarques pour l’exploitant
- Le jour J, suivez les étapes dans « Mise en service » : équipements, compteur relié, photos et procès-verbal signé.
- Annuler
- Planifier
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- Planifier une mise en serviceL’exploitant de Cap Bon Énergie est prévenu et valide ensuite la MES.× SiteKiosque Soliman · 3 kWc · MonophaséRésidence Kélibia · 8 kWc · TriphaséDar Kélibia · extension +2 kWc Date Créneau08
- Fermer
- Accès, matériel à prévoir…

</details>

---

## Installateur — Rapports

- Fichier : `STARK — Conception design - Installateur — Rapports.html`
- Rôle : **installateur** · Titre : Rapports P2 · Route : `/v2/installateur/rapports` · Composant partagé : reports
- Canevas : 1440×960 · langue fr · dir ltr
- Éléments par type : link 14 · toggle 1 · chip 1 · button 2 · select 3 · checkbox 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → IN-MesClients.dc.html

**main[Rapports P2] › section[Rapports générés] › table**

- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne
- « Télécharger » — link, action de ligne

**main[Rapports P2] › section[Créer un rapport]**

- « Type » — select, options : Bilan énergétique / Disponibilité des sites / Tickets et interventions / Export des mesures
- « Sites » — select, options : Tous mes sites (7)
- « Période » — select, options : Novembre 2026
- « Envoyer automatiquement chaque mois » — checkbox
- « Créer le rapport » — button

### Tables

- **Rapports générés** — colonnes : Rapport | Période | Sites | Créé le |  — 4 lignes — pagination « 01 – 30/11 » 
  - actions de ligne : Télécharger ×4
- **Envois automatiques** — colonnes : Rapport | Fréquence | Destinataires | État — 2 lignes

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Télécharger », « Télécharger », « Télécharger », « Télécharger », « Envoyer automatiquement chaque mois », « Créer le rapport »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  »

<details><summary>103 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Rapports
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- AB
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Rapports de vos sites, prêts à télécharger ou envoyés automatiquement.
- Rapports générés
- Rapport
- Période
- Créé le
- Bilan mensuel
- PDF · 12 pages
- Novembre 2026
- 7 sites
- 01/12 06:00
- Télécharger
- Disponibilité des sites
- PDF · 4 pages
- Export mesures journalières
- CSV
- 01 – 30/11
- Villa Hammamet
- 28/11 17:42
- Octobre 2026
- 6 sites
- 01/11 06:00
- Envois automatiques
- Fréquence
- Destinataires
- État
- Le 1er de chaque mois
- Sana Ferchichi, Med Trabelsi
- Actif
- Disponibilité
- Chaque lundi
- Med Trabelsi
- Créer un rapport
- Type
- Bilan énergétique
- Tickets et interventions
- Export des mesures
- Tous mes sites (7)
- Format
- PDF
- Excel (.xlsx)
- Envoyer automatiquement chaque mois
- Créer le rapport
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- <!DOCTYPE html>
- Installateur – Rapports
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30

</details>

---

## Installateur — Sites

- Fichier : `STARK — Conception design - Installateur — Sites.html`
- Rôle : **installateur** · Titre : Sites 7 · Route : `/v2/installateur/sites` · Composant partagé : sites
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 18 · toggle 1 · chip 1 · button 5 · segment 2 · disclosure 1 · menu-item 8 · input 1 · row-menu 7

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → IN-MesClients.dc.html

**main[Sites 7] › div(group)[Affichage]**

- « Liste » — segment, groupe 1/2
- « Carte » — segment, groupe 2/2

**main[Sites 7]**

- « Exporter ▾ » — disclosure
- « + Créer un site » — link, → IN-NouveauSite.dc.html
- « Rechercher un site » — input, type=search, placeholder « Rechercher un site, un client, une ville… », groupe 1/5
- « Statut : Tous ▾ » — button, groupe 2/5
- « Client ▾ » — button, groupe 3/5
- « Raccordement ▾ » — button, groupe 4/5
- « Exploitant ▾ » — button, groupe 5/5

**main[Sites 7] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Sites 7] › section › table**

- « Villa Hammamet » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Villa Hammamet » — menu ⋯, déclencheur, action de ligne
- « Maison Korba » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Maison Korba » — menu ⋯, déclencheur, action de ligne
- « Résidence Nabeul Centre » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Résidence Nabeul Centre » — menu ⋯, déclencheur, action de ligne
- « Ferme Grombalia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Ferme Grombalia » — menu ⋯, déclencheur, action de ligne
- « Dar Kélibia » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Dar Kélibia » — menu ⋯, déclencheur, action de ligne
- « Atelier Menzel Temime » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Atelier Menzel Temime » — menu ⋯, déclencheur, action de ligne
- « Kiosque Soliman » — link, → AC-FicheSite.dc.html, action de ligne
- « Actions pour Kiosque Soliman » — menu ⋯, déclencheur, action de ligne

**section › table › div(menu)**

- « Ouvrir la fiche du site » — menu-item, → AC-FicheSite.dc.html, groupe 1/6, action de ligne
- « Voir l’énergie » — menu-item, → IN-Energie.dc.html, groupe 2/6, action de ligne
- « Tickets du site » — menu-item, → IN-Tickets.dc.html, groupe 3/6, action de ligne
- « Vérifier les sources » — menu-item, → AC-FicheSite.dc.html, groupe 4/6, action de ligne
- « Modifier le site » — menu-item, groupe 5/6, action de ligne
- « Demander une intervention » — menu-item, groupe 6/6, action de ligne

### Tables

- **table** — colonnes : Site | Client | Puissance | Raccordement | Statut | Production aujourd'hui | Dernière mesure | Données | Actions — 7 lignes — pagination « 1–7 sur 7 » 
  - actions de ligne : Villa Hammamet ×1 ; Actions pour Villa Hammamet ×1 ; Maison Korba ×1 ; Actions pour Maison Korba ×1 ; Ouvrir la fiche du site ×1 ; Voir l’énergie ×1 ; Tickets du site ×1 ; Vérifier les sources ×1 ; Modifier le site ×1 ; Demander une intervention ×1 ; Résidence Nabeul Centre ×1 ; Actions pour Résidence Nabeul Centre ×1 ; Ferme Grombalia ×1 ; Actions pour Ferme Grombalia ×1 ; Dar Kélibia ×1 ; Actions pour Dar Kélibia ×1 ; Atelier Menzel Temime ×1 ; Actions pour Atelier Menzel Temime ×1 ; Kiosque Soliman ×1 ; Actions pour Kiosque Soliman ×1

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Carte » (main[Sites 7] › div(group)[Affichage]) → panel « Maison Korba » [Villa Hammamet, Hors ligne · Maison Korba, En défaut · Résidence Nabeul Centre, En service · Ferme Grombalia, En service · Dar Kélibia, En service · Atelier Menzel Temime, En service · Kiosque Soliman, En mise en service · Zoomer · Dézoomer · Ouvrir la fiche · Voir l’énergie · Villa HammametHammamet · Maison KorbaKorba · Résidence Nabeul CentreNabeul]
  - « Villa Hammamet, Hors ligne » → Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Résidence Nabeul Centre, En service » → Syndic Ennour / 15 / 58,2 kWh
  - « Ferme Grombalia, En service » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia, En service » → Famille Toumi / 6 / Monophasé / 24,6 kWh
  - « Atelier Menzel Temime, En service » → Atelier Sassi / 6 / Monophasé / 22,9 kWh
  - « Kiosque Soliman, En mise en service » → Kiosque Hamdi / Monophasé / — / 07/12 14:30
  - « Villa Hammamet Hammamet » → Famille Gharbi / 19,8 kWh / 07/12 11:35 / Données manquantes
  - « Résidence Nabeul Centre Nabeul » → Syndic Ennour / 15 / 58,2 kWh
  - « Ferme Grombalia Grombalia » → Ferme Ben Ammar / 8 / 30,1 kWh
  - « Dar Kélibia Kélibia » → Famille Toumi / 6 / Monophasé / 24,6 kWh
- « Exporter ▾ » (main[Sites 7]) → changement d’état
- « Actions pour Villa Hammamet » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention]
- « Actions pour Maison Korba » (main[Sites 7] › section › table) → changement d’état
- « Modifier le site » (section › table › div(menu)) → panel ; dialog « Modifier le site » [Fermer · TriphaséMonophaséTriphasé · Annuler · Enregistrer]
- « Demander une intervention » (section › table › div(menu)) → panel ; dialog « Demander une intervention » [Fermer · Annuler · Affecter]
- « Actions pour Résidence Nabeul Centre » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention]
- « Actions pour Ferme Grombalia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention]
- « Actions pour Dar Kélibia » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention]
- « Actions pour Atelier Menzel Temime » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention]
- « Actions pour Kiosque Soliman » (main[Sites 7] › section › table) → menu [Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Liste », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Statut : Tous ▾ », « Client ▾ », « Raccordement ▾ », « Exploitant ▾ », « Ouvrir la fiche du site », « Voir l’énergie », « Tickets du site », « Vérifier les sources »

### États conditionnels du gabarit (`sc-if`)

- `{{ isList }}` — SiteClientPuissanceRaccordementStatutProduction aujourd'huiDernière mesureDonnéesActions {{ r.name }}{{ r.city — contrôles : {{ r.name }} · Actions pour {{ r.name }} · Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention
- `{{ r.open }}` — Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteDemander une intervent — contrôles : Ouvrir la fiche du site · Voir l’énergie · Tickets du site · Vérifier les sources · Modifier le site · Demander une intervention
- `{{ isMap }}` — Tunis →Golfe de TunisGolfe de HammametCap Bon {{ p.name }} +− {{ l.label }} {{ l.n }} Carte illustrative · fou — contrôles : {{ p.label }} · Zoomer · Dézoomer · Ouvrir la fiche · Voir l’énergie · {{ p.name }}{{ p.city }}
- `{{ isEdit }}` [overlay] — Modifier le site{{ mSite }} · {{ mCity }}× Nom du site Ville Puissance installée (kWc) Raccordement{{ mPhase } — contrôles : Fermer ·  ·  ·  ·  · Annuler · Enregistrer
- `{{ isAssign }}` [overlay] — Demander une intervention{{ mSite }} · {{ mCity }}× Med TrabelsiExploitant · 5 sites suivis · exploitant actue — contrôles : Fermer · radio · radio · radio · checkbox · Annuler · Affecter
- `{{ isOff }}` [overlay, toast] — Désactiver le site ?{{ mSite }} · {{ mCity }}× Le site ne remontera plus d’alarmes et ne comptera plus dans vo — contrôles : Fermer · Annuler · Désactiver le site
- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : menuAt, sel, view, notif, modal, m

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>215 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Sites
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- AB
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- 7
- Liste
- Carte
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- + Créer un site
- Statut : Tous ▾
- Client ▾
- Raccordement ▾
- Exploitant ▾
- Site
- Client
- Puissance
- Raccordement
- Statut
- Production aujourd'hui
- Dernière mesure
- Données
- Actions
- Villa Hammamet
- Hammamet
- Famille Gharbi
- 10
- kWc
- Triphasé
- Hors ligne
- 19,8 kWh
- 07/12 11:35
- Données manquantes
- ⋯
- Maison Korba
- Korba
- Famille Mabrouk
- En défaut
- 21,4 kWh
- 07/12 14:45
- Complètes
- Ouvrir la fiche du site
- Voir l’énergie
- Tickets du site
- Vérifier les sources
- Modifier le site
- Demander une intervention
- Résidence Nabeul Centre
- Nabeul
- Syndic Ennour
- 15
- En service
- 58,2 kWh
- Ferme Grombalia
- Grombalia
- Ferme Ben Ammar
- 8
- 30,1 kWh
- Dar Kélibia
- Kélibia
- Famille Toumi
- 6
- Monophasé
- 24,6 kWh
- Estimées
- Atelier Menzel Temime
- Menzel Temime
- Atelier Sassi
- 22,9 kWh
- Kiosque Soliman
- Soliman
- Kiosque Hamdi
- En mise en service
- —
- 07/12 14:30
- 1–7 sur 7
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Affichage
- Rechercher un site
- Rechercher un site, un client, une ville…
- Actions pour Villa Hammamet
- Actions pour Maison Korba
- Actions pour Résidence Nabeul Centre
- Actions pour Ferme Grombalia
- Actions pour Dar Kélibia
- Actions pour Atelier Menzel Temime
- Actions pour Kiosque Soliman
- <!DOCTYPE html>
- Installateur – Sites
- Tunis →
- Golfe de Tunis
- Golfe de Hammamet
- Cap Bon
- +
- −
- Carte illustrative · fournisseur de carte à choisir
- Production aujourd’hui
- Ouvrir la fiche
- ×
- Nom du site
- Ville
- Puissance installée (kWc)
- Client lié
- Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification est inscrite au journal d’audit.
- Annuler
- Enregistrer
- Med Trabelsi
- Exploitant · 5 sites suivis · exploitant actuel
- Ines Gharsalli
- Exploitante · 2 sites suivis
- Sahel Maintenance
- Sous-traitant · contrat jusqu’au 31/12/2026
- Prévenir l’exploitant par e-mail
- Les tickets ouverts du site passent au nouvel exploitant.
- Affecter
- Désactiver le site ?
- Le site ne remontera plus d’alarmes et ne comptera plus dans vos bilans. Ses données restent consultables et le site peut être réactivé.
- Motif
- Contrat terminé
- Installation démontée
- Autre
- Désactiver le site
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- 4
- 1
- ·
- kWc ·
- Tunis →Golfe de TunisGolfe de HammametCap Bon Villa Hammamet Maison Korba Résidence Nabeul Centre Ferme Grombalia Dar Kélibia Atelier Menzel Temime Kiosque Soliman +− En service 4En défaut 1Hors ligne 1En mise en service
- Villa Hammamet, Hors ligne
- Maison Korba, En défaut
- Résidence Nabeul Centre, En service
- Ferme Grombalia, En service
- Dar Kélibia, En service
- Atelier Menzel Temime, En service
- Kiosque Soliman, En mise en service
- Zoomer
- Dézoomer
- Villa Hammamet Hammamet
- Maison Korba Korba
- Résidence Nabeul Centre Nabeul
- Ferme Grombalia Grombalia
- Dar Kélibia Kélibia
- Atelier Menzel Temime Menzel Temime
- Kiosque Soliman Soliman
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »
- Ouvrir la fiche du siteVoir l’énergieTickets du siteVérifier les sourcesModifier le siteDemander une intervention
- Modifier le siteMaison Korba · Korba× Nom du site Ville Puissance installée (kWc) RaccordementTriphaséMonophaséTriphasé Client lié Les équipements et compteurs se modifient depuis la fiche du site. Chaque modification es
- Fermer
- Demander une interventionMaison Korba · Korba× Med TrabelsiExploitant · 5 sites suivis · exploitant actuelInes GharsalliExploitante · 2 sites suivisSahel MaintenanceSous-traitant · contrat jusqu’au 31/12/2026 Prévenir l’
- Med TrabelsiExploitant · 5 sites suivis · exploitant actuel
- Med Trabelsi Exploitant · 5 sites suivis · exploitant actuel
- Ines GharsalliExploitante · 2 sites suivis
- Ines Gharsalli Exploitante · 2 sites suivis
- Sahel MaintenanceSous-traitant · contrat jusqu’au 31/12/2026
- Sahel Maintenance Sous-traitant · contrat jusqu’au 31/12/2026

</details>

---

## Installateur — Tableau de bord

- Fichier : `STARK — Conception design - Installateur — Tableau de bord.html`
- Rôle : **installateur** · Titre : Bonjour Anis, · Route : `/v2/installateur`
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 25 · toggle 1 · chip 1 · button 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/3
- « Notifications, 5 non lues » — button, groupe 2/3
- « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ » — button, groupe 3/3

**main[Bonjour Anis,]**

- « + Nouveau client » — link, → IN-MesClients.dc.html
- « Mes clients 5 1 accès client non activé » — link, → IN-MesClients.dc.html, groupe 1/4
- « Mes sites 7 4 en service · 1 en MES » — link, groupe 2/4
- « MES en cours P2 1 en attente de l’exploitant » — link, → IN-MiseEnService.dc.html, groupe 3/4
- « Tickets ouverts P2 2 sur mes sites » — link, groupe 4/4

**main[Bonjour Anis,] › section[Mise en service en cours P2]**

- « Voir la MES → » — link, → IN-MiseEnService.dc.html

**main[Bonjour Anis,] › section[Actions rapides]**

- « + Créer un accès client » — link, → IN-MesClients.dc.html, groupe 1/3
- « + Créer un site et ses équipements » — link, → IN-NouveauSite.dc.html, groupe 2/3
- « Planifier une mise en service P2 » — link, → IN-Planning.dc.html, groupe 3/3

**main[Bonjour Anis,] › section[Mes sites]**

- « Tous mes sites → » — link, → IN-Sites.dc.html
- « Villa Hammamet Hors ligne Famille Gharbi · 10 kWc 19,8 kWh produits aujourd'hui » — link, → IN-Sites.dc.html, groupe 1/6
- « Maison Korba En défaut Famille Mabrouk · 10 kWc 21,4 kWh produits aujourd'hui » — link, → IN-Sites.dc.html, groupe 2/6
- « Dar Kélibia En service Famille Toumi · 6 kWc 24,6 kWh produits aujourd'hui » — link, → IN-Sites.dc.html, groupe 3/6
- « Atelier Menzel Temime En service Atelier Sassi · 6 kWc 22,9 kWh produits aujourd'hui » — link, → IN-Sites.dc.html, groupe 4/6
- « Kiosque Soliman En MES Kiosque Hamdi · 3 kWc — produits aujourd'hui » — link, → IN-Sites.dc.html, groupe 5/6
- « Ferme Grombalia En service Ferme Ben Ammar · 8 kWc 30,1 kWh produits aujourd'hui » — link, → IN-Sites.dc.html, groupe 6/6

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Notifications, 5 non lues », « AB Anis Bouzid Installateur · Cap Bon Énergie ▾ », « Mes sites 7 4 en service · 1 en MES », « Tickets ouverts P2 2 sur mes sites »

États détectés dans le texte : waiting « Kiosque Soliman · 3 kWc Client : Kiosque Hamdi · Monophasé E » ; waiting « En attente de validation » ; waiting « Validation exploitant en attente » ; waiting « en attente »

<details><summary>90 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Tableau de bord
- Essai gratuit : 1 jour restant
- En direct
- Mode expert
- BÊTA
- FR ▾
- 5
- AB
- Anis Bouzid
- Installateur · Cap Bon Énergie
- ▾
- Bonjour Anis,
- 5 clients · 7 sites · 1 mise en service en cours
- + Nouveau client
- 1 accès client non activé
- Mes sites
- 7
- 4 en service · 1 en MES
- MES en cours
- 1
- en attente de l’exploitant
- Tickets ouverts
- 2
- sur mes sites
- Mise en service en cours
- Voir la MES →
- Kiosque Soliman · 3 kWc
- Client : Kiosque Hamdi · Monophasé
- En attente de validation
- Site créé
- 28/11
- Équipements ajoutés
- Installation posée
- 02/12
- Checklist MES envoyée
- 06/12
- Validation exploitant
- en attente
- En service
- —
- Actions rapides
- + Créer un accès client
- + Créer un site et ses équipements
- Planifier une mise en service
- Tous mes sites →
- Villa Hammamet
- Hors ligne
- Famille Gharbi
- ·
- 10
- kWc
- 19,8 kWh
- produits aujourd'hui
- Maison Korba
- En défaut
- Famille Mabrouk
- 21,4 kWh
- Dar Kélibia
- Famille Toumi
- 6
- 24,6 kWh
- Atelier Menzel Temime
- Atelier Sassi
- 22,9 kWh
- Kiosque Soliman
- En MES
- Kiosque Hamdi
- 3
- Ferme Grombalia
- Ferme Ben Ammar
- 8
- 30,1 kWh
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 5 non lues
- <!DOCTYPE html>
- Installateur – Tableau de bord

</details>

---

## Installateur — Tickets

- Fichier : `STARK — Conception design - Installateur — Tickets.html`
- Rôle : **installateur** · Titre : Tickets et alarmes P2 · Route : `/v2/installateur/tickets` · Composant partagé : tickets
- Canevas : 1440×1160 · langue fr · dir ltr
- Éléments par type : link 19 · toggle 1 · chip 1 · button 5 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → IN-MesClients.dc.html

**main[Tickets et alarmes P2]**

- « Exporter ▾ » — disclosure
- « + Signaler un problème » — button
- « Rechercher un ticket ou un site » — input, type=search, placeholder « Rechercher un ticket ou un site », groupe 1/4
- « Site ▾ » — button, groupe 2/4
- « Sévérité ▾ » — button, groupe 3/4
- « Exploitant ▾ » — button, groupe 4/4

**main[Tickets et alarmes P2] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Tickets et alarmes P2] › div(tablist)**

- « Ouverts (4) » — link, groupe 1/5
- « Non affectés (1) » — link, groupe 2/5
- « En cours (2) » — link, groupe 3/5
- « Résolus (12) » — link, groupe 4/5
- « Tous » — link, groupe 5/5

**main[Tickets et alarmes P2] › section › table**

- « Ouvrir › » — link, action de ligne
- « Ouvrir › » — link, action de ligne
- « Ouvrir › » — link, action de ligne
- « Ouvrir › » — link, action de ligne

### Tables

- **table** — colonnes : Sévérité | Ticket | Site | Ouvert | Statut | Affecté à |  — 4 lignes
  - actions de ligne : Ouvrir › ×4

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Tickets et alarmes P2]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « + Signaler un problème », « Ouverts (4) », « Non affectés (1) », « En cours (2) », « Résolus (12) », « Tous », « Site ▾ », « Sévérité ▾ », « Exploitant ▾ », « Ouvrir › », « Ouvrir › », « Ouvrir › », « Ouvrir › »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>130 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Tickets et alarmes
- Tickets et alarmes
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- AB
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Tickets qui concernent vos installations : réserves de mise en service, garantie et demandes de l’exploitant.
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- + Signaler un problème
- Ouverts
- 4
- dont 1 critique
- Non affectés
- 1
- depuis 2 h 14
- En intervention
- 2
- technicien sur place ou planifié
- Résolus ce mois
- 12
- délai moyen 1 j 6 h
- Ouverts (4)
- Non affectés (1)
- En cours (2)
- Résolus (12)
- Tous
- Site ▾
- Sévérité ▾
- Exploitant ▾
- Sévérité
- Ticket
- Site
- Ouvert
- Statut
- Affecté à
- Critique
- Défaut d’isolement onduleur (garantie ?)
- TK-2026-1042 · alarme automatique
- Maison Korba
- 07/12 12:33
- il y a 2 h 14
- Non affecté
- —
- Ouvrir ›
- Majeure
- Site hors ligne
- TK-2026-1043 · plus de mesures
- Villa Hammamet
- 07/12 11:50
- En cours
- Rami Jlassi
- Mineure
- Phase 3 sans réponse
- TK-2026-1039 · compteur
- 03/12 00:15
- Intervention planifiée
- Rami Jlassi · 09/12
- Info
- Mise en service à terminer
- TK-2026-1031 · demande
- Kiosque Soliman
- 30/11 08:00
- Anis Bouzid
- L’assistant IA ne peut ni créer ni fermer un ticket critique.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Rechercher un ticket ou un site
- <!DOCTYPE html>
- Installateur – Tickets et alarmes
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Installateur — Énergie

- Fichier : `STARK — Conception design - Installateur — Énergie.html`
- Rôle : **installateur** · Titre : Énergie · Route : `/v2/installateur/energie` · Composant partagé : energy
- Canevas : 1440×1500 · langue fr · dir ltr
- Éléments par type : link 11 · toggle 1 · chip 1 · button 1 · select 3 · disclosure 1 · menu-item 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | IN-Dashboard.dc.html |  |  |
| Menu principal | Mes clients | IN-MesClients.dc.html |  |  |
| Menu principal | Sites | IN-Sites.dc.html |  |  |
| Menu principal | Mise en service | IN-MiseEnService.dc.html | P2 |  |
| Menu principal | Tickets | IN-Tickets.dc.html | P2 |  |
| Menu principal | Planning | IN-Planning.dc.html | P2 |  |
| Menu principal | Énergie | IN-Energie.dc.html |  |  |
| Menu principal | Rapports | IN-Rapports.dc.html | P2 |  |
| Menu principal | Support | IN-Support.dc.html | P2 |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 1/2
- « Notifications, 3 non lues » — button, déclencheur, groupe 2/2

**div(status)**

- « Contacter STARK › » — link, → IN-MesClients.dc.html

**main[Énergie] › section**

- « Sites » — select, options : Tous mes sites (7)
- « Période » — select, options : Semaine du 30/11 au 06/12
- « Pas de temps » — select, options : Jour

**main[Énergie] › section[Par site]**

- « Exporter ▾ » — disclosure

**main[Énergie] › section[Par site] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Énergie] › section[Par site] › table**

- « Villa Hammamet » — link, → AC-FicheSite.dc.html, action de ligne

### Tables

- **Par site** — colonnes : Site | Production | Consommation | Autoconsommation | Injection | Complément STEG | Données — 7 lignes
  - actions de ligne : Villa Hammamet ×1

### Graphiques

- **Production et consommation par jour** — type bar (1089×416) — séries : Autoconsommation #168760, Injection #7f64c5, Complément STEG #c3454e — légende : Production / Consommation / Autoconsommation / Injection / Complément STEG — aria : Production et consommation par jour, du 30/11 au 06/12

### Interactions découvertes (clic → effet)

- « Notifications, 3 non lues » (header) → panel ; dialog « Notifications » [Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.I · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd’hui 1 · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui, 06:00 · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier, 11:15 · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hier, 17:30 · Voir toutes les alertes · Réglages des notifications]
- « Exporter ▾ » (main[Énergie] › section[Par site]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » »

### États conditionnels du gabarit (`sc-if`)

- `{{ notifOpen }}` [overlay, empty] — NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement ondule — contrôles : Tout marquer comme lu · Toutes · Non lues (3) · !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non · ⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention auj · DT5 factures à validerFactures estimées de novembre prêtes.Aujourd’hui · ✓Mise en service validéeAtelier Menzel Temime, par Med Trabelsi.Hier,  · SRéponse du support STARKVotre demande SUP-2026-0185 a été traitée.Hie

Clés d’état : notif

Régions ARIA : status

États détectés dans le texte : read-only « Dernier jour d'essai. Sans activation, votre compte passera  » ; read-only « Énergie Production des sites que vous avez installés pour Ca » ; read-only « Production des sites que vous avez installés pour Cap Bon Én » ; empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>164 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Mes clients
- Sites
- Mise en service
- P2
- Tickets
- Planning
- Énergie
- Rapports
- Support
- Cap Bon Énergie › Énergie
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- 3
- AB
- Dernier jour d'essai.
- Sans activation, votre compte passera en lecture seule demain.
- Contacter STARK ›
- Production des sites que vous avez installés pour Cap Bon Énergie (lecture seule). Les périodes sans mesure sont hachurées et ne sont jamais comptées comme zéro.
- 1
- Action
- Bilan
- Production
- Consommation
- Autoconsommation
- Injection
- Complément STEG
- 2
- Filtre
- Tous mes sites (7)
- Période
- Semaine du 30/11 au 06/12
- Pas de temps
- Jour
- Phase
- Toutes les phases
- Phase 1
- Phase 2
- Phase 3
- 1 459 kWh
- Incomplet : 1 jour manquant
- 1 812 kWh
- 7 sites
- 836 kWh
- 57 % de la production
- 623 kWh
- vers le réseau
- 976 kWh
- acheté au réseau
- Production et consommation par jour
- 0
- 100
- 200
- 300
- 30/11
- 01/12
- 02/12
- Incomplet
- 03/12
- 04/12
- 05/12
- 06/12
- kWh
- Barre de gauche : production (autoconsommation + injection). Barre de droite : consommation (autoconsommation + complément STEG). Le 03/12, Villa Hammamet n’a envoyé aucune mesure de phase 3 : le total du jour est incomplet.
- Par site
- Exporter
- ▾
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Site
- Données
- Villa Hammamet
- 148 kWh
- 196 kWh
- 92 kWh
- 56 kWh
- 104 kWh
- Données manquantes
- Maison Korba
- 166 kWh
- 210 kWh
- 101 kWh
- 65 kWh
- 109 kWh
- Complètes
- Résidence Nabeul Centre
- 402 kWh
- 488 kWh
- 231 kWh
- 171 kWh
- 257 kWh
- Ferme Grombalia
- 211 kWh
- 246 kWh
- 118 kWh
- 93 kWh
- 128 kWh
- Dar Kélibia
- 228 kWh
- 96 kWh
- 75 kWh
- 132 kWh
- Estimées
- Atelier Menzel Temime
- 160 kWh
- 214 kWh
- 95 kWh
- 119 kWh
- Kiosque Soliman
- 201 kWh
- 230 kWh
- 103 kWh
- 98 kWh
- 127 kWh
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Notifications, 3 non lues
- Production et consommation par jour, du 30/11 au 06/12
- <!DOCTYPE html>
- Installateur – Énergie
- Notifications
- Tout marquer comme lu
- Toutes
- Non lues (3)
- !
- Alarme critique · Maison Korba
- Défaut d’isolement onduleur. Ticket non affecté.
- Il y a 2 h 14
- ⏻
- Villa Hammamet hors ligne
- Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00.
- Il y a 3 h
- DT
- 5 factures à valider
- Factures estimées de novembre prêtes.
- Aujourd’hui, 06:00
- ✓
- Mise en service validée
- Atelier Menzel Temime, par Med Trabelsi.
- Hier, 11:15
- S
- Réponse du support STARK
- Votre demande SUP-2026-0185 a été traitée.
- Hier, 17:30
- Voir toutes les alertes
- Réglages des notifications
- NotificationsTout marquer comme lu ToutesNon lues (3) !Alarme critique · Maison KorbaDéfaut d’isolement onduleur. Ticket non affecté.Il y a 2 h 14⏻Villa Hammamet hors ligneAucune mesure depuis 11:35. Intervention aujourd
- ! Alarme critique · Maison Korba Défaut d’isolement onduleur. Ticket non affecté. Il y a 2 h 14
- ⏻ Villa Hammamet hors ligne Aucune mesure depuis 11:35. Intervention aujourd’hui 14:00. Il y a 3 h
- DT 5 factures à valider Factures estimées de novembre prêtes. Aujourd’hui, 06:00
- ✓ Mise en service validée Atelier Menzel Temime, par Med Trabelsi. Hier, 11:15
- S Réponse du support STARK Votre demande SUP-2026-0185 a été traitée. Hier, 17:30
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Langues et RTL — règles + aperçu arabe

- Fichier : `STARK — Conception design - Langues et RTL — règles + aperçu arabe.html`
- Rôle : **admin** · Titre : Langues et sens d'écriture · Route : `/v2/admin/langues`
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : button 2 · tab 1 · chip 1

### Éléments interactifs

**section[Sélecteur de langue · LanguageSwitcher]**

- « FR ▴ » — button, déclencheur

**section[Sélecteur de langue · LanguageSwitcher] › div(listbox)[Langue]**

- « Français ✓ » — tab, groupe 1/3
- « العربية Arabe · RTL » — button, groupe 2/3
- « English Anglais » — chip, groupe 3/3

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « FR ▴ », « Français ✓ », « العربية Arabe · RTL », « English Anglais »

États détectés dans le texte : empty « 1 Aucun texte en dur Tous les libellés viennent de fichiers  » ; empty « Aucun texte en dur Tous les libellés viennent de fichiers de » ; empty « Aucun texte en dur » ; error « Tous les libellés viennent de fichiers de traduction (fr, ar »

<details><summary>64 chaînes (clés i18n)</summary>

- Langues et sens d'écriture
- Trois langues : français (par défaut), العربية (de droite à gauche) et English. Chaque utilisateur choisit sa langue ; tout l'écran bascule sans recharger la page.
- Sélecteur de langue ·
- LanguageSwitcher
- Barre du haut (bureau)
- FR ▴
- Français
- ✓
- العربية
- Arabe · RTL
- English
- Anglais
- Page de connexion et mobile
- Chaque langue est écrite dans sa propre langue, pour que l'utilisateur la reconnaisse. Le choix est enregistré dans « Mon compte ». À la première visite, la langue du navigateur est proposée.
- STARK
- لوحة القيادة
- الطاقة
- المواقع
- المستخدمون
- مؤسستي
- مرحبًا سناء،
- العربية ▾
- الإنتاج
- 211,0
- kWh
- الاستهلاك الذاتي
- 84,6
- الحقن في الشبكة
- 126,4
- تكملة الستاغ
- 54,6
- الإنتاج والاستهلاك · 7 أيام
- ‹ الطاقة
- 01/12
- 04/12
- 07/12
- Règles pour l'équipe front-end
- 1
- Aucun texte en dur
- Tous les libellés viennent de fichiers de traduction (fr, ar, en) par clé, y compris les messages d’erreur, toasts et e-mails.
- 2
- Sens de lecture
- En arabe, la page passe en dir="rtl" : menu à droite, colonnes et boutons inversés. Utiliser les propriétés logiques (margin-inline, inset-inline-end).
- 3
- Icônes
- Les flèches, chevrons et « Période précédente / suivante » sont inversés en RTL. Le logo, les icônes de statut et les graphiques ne le sont pas.
- 4
- Graphiques
- L’axe du temps reste de gauche à droite dans toutes les langues ; seuls les titres, légendes et infobulles sont traduits.
- 5
- Nombres et unités
- Chiffres 0-9 dans les trois langues. Format 1 234,5 kWh en français et en arabe, 1,234.5 kWh en anglais. Les valeurs avec unité restent isolées en LTR.
- 6
- Dates et heures
- Format JJ/MM/AAAA en français et en arabe, fuseau Africa/Tunis. Noms des jours et des mois traduits.
- 7
- Polices
- Inter pour le français et l’anglais, Noto Sans Arabic pour l’arabe. Prévoir des textes 30 % plus longs (anglais/arabe) sans couper les boutons.
- 8
- Assistant IA
- L’assistant répond dans la langue choisie. Les badges « Généré par IA » et « À vérifier avant toute décision » sont traduits.
- Langue
- القائمة
- <!DOCTYPE html>

</details>

---

## Mode expert — Explorateur de données (Admin client)

- Fichier : `STARK — Conception design - Mode expert — Explorateur de données (Admin client).html`
- Rôle : **admin** · Titre : Explorateur de données BÊTA · Route : `/v2/admin/explorateur` · Composant partagé : expert-explorer
- Canevas : 1440×1500 · langue fr · dir ltr
- Éléments par type : link 17 · toggle 1 · button 1 · checkbox 9 · disclosure 1 · menu-item 2

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | AC-Dashboard.dc.html |  |  |
| Menu principal | Énergie | # |  |  |
| Menu principal | Sites | AC-Sites.dc.html |  |  |
| Menu principal | Utilisateurs | AC-Utilisateurs.dc.html |  |  |
| Menu principal | Tickets et alarmes | # | P2 |  |
| Menu principal | Interventions | # | P2 |  |
| Menu principal | Planning MES/MNT | # | P2 |  |
| Menu principal | Factures à valider | # | P2 |  |
| Menu principal | Rapports | # | P2 |  |
| Menu principal | Support | # | P2 |  |
| Menu principal | IA de mon organisation | # | W7 |  |
| Menu principal | Historique d’accès | # |  |  |
| Menu principal | Journal d’audit | # |  |  |
| Menu principal | Mon organisation | AC-MonOrganisation.dc.html |  |  |
| Menu principal | Explorateur de données β | EXP-Explorateur.dc.html |  |  |

### Éléments interactifs

**header**

- « Mode expert activé. Revenir au mode simple » — toggle, → AC-Sites.dc.html
- « Langue : Français. Changer de langue » — button

**(page)**

- « Donner mon avis sur la bêta » — link, → EXP-Composants.dc.html

**main[Explorateur de données BÊTA] › aside[Construire la vue]**

- « Puissance ACkW » — checkbox
- « Énergie du jourkWh » — checkbox, désactivé
- « Énergie totalekWh » — checkbox, désactivé
- « Puissance activekW » — checkbox
- « Énergie cumuléekWh » — checkbox, désactivé
- « TensionV » — checkbox
- « CourantA » — checkbox, désactivé
- « FréquenceHz » — checkbox, désactivé
- « Facteur de puissancecos φ » — checkbox, désactivé

**main[Explorateur de données BÊTA]**

- « Tableau » — link
- « Exporter ▾ » — disclosure

**main[Explorateur de données BÊTA] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

### Graphiques

- **graphique** — type line (643×300) — séries : Production #3f65ae, Consommation #f6c344 — légende : Tension · Compteur · Phase 1 (V) / Tension · Compteur · Phase 2 (V) — aria : Courbes sur 24 heures, avec des données manquantes depuis 11 h 35

### Interactions découvertes (clic → effet)

- « Exporter ▾ » (main[Explorateur de données BÊTA]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Mode expert activé. Revenir au mode simple », « Langue : Français. Changer de langue », « Puissance ACkW », « Puissance activekW », « TensionV », « Tableau », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » »

États détectés dans le texte : empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>152 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Sites
- Utilisateurs
- Tickets et alarmes
- P2
- Interventions
- Planning MES/MNT
- Factures à valider
- Rapports
- Support
- IA de mon organisation
- W7
- Historique d’accès
- Journal d’audit
- Mon organisation
- Explorateur de données
- β
- Cap Bon Énergie › Explorateur de données
- Mode expert
- BÊTA
- FR ▾
- SF
- Donner mon avis sur la bêta
- Choisissez un site, des mesures et une période pour afficher les valeurs détaillées des compteurs.
- Construire la vue
- 1
- Source
- Site
- Villa Hammamet · Hammamet · triphasé
- ▾
- Équipement
- Tous les équipements
- 2
- Mesures
- 5 courbes sur 6 · 2 unités sur 2
- ⌕ Rechercher une mesure
- ONDULEUR · GROWATT
- Puissance AC
- kW
- Énergie du jour
- kWh
- Énergie totale
- COMPTEUR · PZEM
- Puissance active
- Énergie cumulée
- Tension
- V
- Courant
- A
- Fréquence
- Hz
- Facteur de puissance
- cos φ
- 3
- Phase
- Total
- ✓ Phase 1
- ✓ Phase 2
- Phase 3
- 4
- Agrégation
- Pas
- Auto
- Fonction
- Selon la mesure
- 5
- Période
- Dernière heure
- 24 h
- 7 jours
- 30 jours
- 12 mois
- Personnalisé
- ‹
- 06/12/2026 21:15 → 07/12/2026 21:15
- ›
- Graphique
- Tableau
- ⇄ Comparer avec la période précédente
- Actualisation
- 1 min ▾
- En direct
- Mes vues
- Copier le lien
- Exporter
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Enregistrer la vue
- Puissance AC · Onduleur
- 5,03 kW
- à 07/12/2026 11:15
- Min
- 0 kW
- Max
- Moy.
- 0,71 kW
- Manquants : 40,2 %
- ⚠ Données manquantes
- Puissance active · Compteur · Phase 1
- 0,25 kW
- 0,13 kW
- 0,76 kW
- 0,32 kW
- Puissance active · Compteur · Phase 2
- 0,23 kW
- 0,12 kW
- 0,68 kW
- 0,29 kW
- Tension · Compteur · Phase 1
- 225,43 V
- 225,17 V
- 234,54 V
- 230,37 V
- Tension · Compteur · Phase 2
- 227,52 V
- 224,31 V
- 233,82 V
- 228,28 V
- (
- )
- Réinitialiser le zoom
- 8 kW
- 6
- 0
- Données manquantes
- 240 V
- 180
- 120
- 60
- 21:15
- 01:00
- 05:00
- 09:00
- 13:00
- 17:00
- Menu principal
- Mode expert activé. Revenir au mode simple
- Langue : Français. Changer de langue
- Deux unités au maximum : retirez une mesure
- 6 courbes au maximum
- Courbes sur 24 heures, avec des données manquantes depuis 11 h 35
- <!DOCTYPE html>
- Admin client – Explorateur de données
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Mode expert — Explorateur mobile (Technicien)

- Fichier : `STARK — Conception design - Mode expert — Explorateur mobile (Technicien).html`
- Rôle : **technicien** · Titre : Technicien – Explorateur de données (mobile) · Route : `/v2/technicien/explorateur` · Composant partagé : expert-explorer
- Canevas : 390×844 · langue fr · dir ltr
- Éléments par type : checkbox 3

### Éléments interactifs

**section(dialog)[Construire la vue]**

- « Puissance AC · OnduleurkW » — checkbox
- « Puissance active · CompteurkW » — checkbox
- « Tension · CompteurV » — checkbox

### Graphiques

- **graphique** — type line (336×170) — séries : Production #3f65ae, Consommation #f6c344 — aria : Courbe sur 24 heures, données manquantes depuis 11 h 35

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Puissance AC · OnduleurkW », « Puissance active · CompteurkW », « Tension · CompteurV »

Régions ARIA : dialog « Construire la vue »

<details><summary>34 chaînes (clés i18n)</summary>

- Explorateur
- BÊTA
- KJ
- ⚙ Paramètres
- Tableau
- Villa Hammamet · 24 h · 3 courbes
- ━ Puissance AC · Onduleur
- 5,03 kW
- à 07/12/2026 11:15
- Tension · Phase 1
- 225,43 V
- 21:15
- 05:00
- 13:00
- Construire la vue
- ×
- 1
- Source
- Villa Hammamet · triphasé
- ▾
- Seulement les sites qui vous sont affectés chez Cap Bon Énergie
- 2
- Mesures
- 3 sur 6
- Puissance AC · Onduleur
- kW
- Puissance active · Compteur
- Tension · Compteur
- V
- Afficher le résultat
- Courbe sur 24 heures, données manquantes depuis 11 h 35
- Fermer
- <!DOCTYPE html>
- Technicien – Explorateur de données (mobile)

</details>

---

## Mode expert — composants et règles

- Fichier : `STARK — Conception design - Mode expert — composants et règles.html`
- Rôle : **admin** · Titre : Mode expert BÊTA · Route : `/v2/admin/mode-expert`
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : toggle 2 · link 2 · textarea 1

### Éléments interactifs

**section[1 · Interrupteur « Mode expert »]**

- « Activer le mode expert » — toggle
- « Mode expert activé » — toggle

**section[2 · Première activation] › div(dialog)[Mode expert]**

- « Activer le mode expert » — link, → EXP-Explorateur.dc.html

**section[2 · Première activation]**

- « Qu'est-ce qui vous aide ou vous gêne ? » — textarea

**section[4 · Ajouts sur les pages d'énergie]**

- « ∿ Ouvrir dans l'explorateur » — link, → EXP-Explorateur.dc.html

### Tables

- **table** — colonnes : Phase | Tension | Courant | Puissance active | Facteur de puissance — 3 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Mode expert activé »

Régions ARIA : dialog « Mode expert »

États détectés dans le texte : read-only « 1 Le navigateur ne lit jamais la base Pas de client InfluxDB » ; read-only « Le navigateur ne lit jamais la base Pas de client InfluxDB n » ; read-only « Pas de client InfluxDB ni de requête Flux dans l’application » ; empty « 3 Aucune zone de requête libre L’utilisateur choisit dans de » ; empty « Aucune zone de requête libre L’utilisateur choisit dans des  » ; empty « Aucune zone de requête libre » ; read-only « 7 Lecture seule « Exporter CSV » reste possible ; « Enregist » ; read-only « Lecture seule « Exporter CSV » reste possible ; « Enregistre »

<details><summary>81 chaînes (clés i18n)</summary>

- Mode expert
- BÊTA
- Un interrupteur dans la barre du haut, comme la bêta d'OVHcloud. Le mode simple reste le mode par défaut ; le choix est gardé pour chaque utilisateur. Le mode expert ajoute seulement des éléments, il n'en retire aucun.
- 1 · Interrupteur « Mode expert »
- Désactivé (par défaut)
- Activé
- Téléphone : dans le menu de l'avatar
- Donner mon avis sur la bêta
- En mode expert, une fine ligne violette sous l'en-tête rappelle le mode, avec le lien d'avis. Le Client final ne voit jamais l'interrupteur.
- 2 · Première activation
- Le mode expert ajoute l'Explorateur de données et des détails techniques sur les pages d'énergie : valeurs brutes, tension et courant par phase, heure de la dernière mesure.
- Rien ne change dans vos données ni vos réglages, et vous pouvez revenir au mode simple à tout moment.
- Rester en mode simple
- Activer le mode expert
- 3 · Avis sur la bêta
- Votre avis sur le mode expert
- Qu'est-ce qui vous aide ou vous gêne ?
- Pouvoir comparer deux phases sur la même courbe est très utile.
- Annuler
- Envoyer
- ✓ Merci pour votre avis
- 4 · Ajouts sur les pages d'énergie
- Détails techniques
- ∿ Ouvrir dans l'explorateur
- Dernière mesure : 07/12/2026 11:35 · Villa Hammamet
- Puissance produite
- 5,03 kW
- Puissance consommée
- 0,71 kW
- Phase
- Tension
- Courant
- Puissance active
- Facteur de puissance
- Phase 1
- 225,4 V
- 1,13 A
- 0,25 kW
- 0,96
- Phase 2
- 227,5 V
- 1,05 A
- 0,23 kW
- 0,95
- Phase 3
- 229,1 V
- 1,07 A
- 0,94
- 5 · Nouvelle entrée de menu
- Mon organisation
- Explorateur de données
- β
- Visible seulement en mode expert, pour Super Admin, Admin client, Exploitant, Installateur et Technicien.
- Règles de l'explorateur
- 1
- Le navigateur ne lit jamais la base
- Pas de client InfluxDB ni de requête Flux dans l’application : tout passe par le service énergie du backend, en lecture seule.
- 2
- Des noms métier seulement
- L’écran affiche puissance, énergie, tension, courant… jamais les noms techniques des mesures ou des champs.
- 3
- Aucune zone de requête libre
- L’utilisateur choisit dans des listes limitées à son périmètre : une entreprise ne lit jamais les données d’une autre.
- 4
- 6 courbes, 2 unités
- Au-delà, les cases sont désactivées avec une explication. Deux axes Y au maximum (par exemple kW et V).
- 5
- Les trous restent visibles
- Une mesure manquante n’est jamais remplacée par zéro : zone hachurée et badge « Données manquantes » au-delà de 5 %.
- 6
- Lien partageable
- Tous les choix sont dans l’adresse : « Copier le lien » rouvre exactement la même vue.
- 7
- Lecture seule
- « Exporter CSV » reste possible ; « Enregistrer la vue » est désactivé avec « Compte en lecture seule ».
- 8
- Retour au mode simple
- Depuis l’explorateur, l’utilisateur revient à son tableau de bord ; aucune donnée ni aucun réglage ne change.
- Mode expert activé
- <!DOCTYPE html>
- Mode expert – composants et règles

</details>

---

## Super Admin — Configuration IA (W7)

- Fichier : `STARK — Conception design - Super Admin — Configuration IA (W7).html`
- Rôle : **super-admin** · Titre : IA et conformité W7 · Route : `/v2/super-admin/ia?onglet=configuration` · État : **onglet configuration IA**
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : link 12 · button 2 · toggle 1 · select 3

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[IA et conformité W7] › div(tablist)**

- « Configuration IA » — link, → SA-ConfigIA.dc.html, groupe 1/2
- « Sous-traitants » — link, → SA-SousTraitants.dc.html, groupe 2/2

**main[IA et conformité W7] › section[Réglages]**

- « Conservation des conversations » — select, options : 90 jours
- « « Parler à un humain » envoie vers » — select, options : Support de l’organisation, puis STARK N2
- « Langue des réponses » — select, options : Langue choisie par l’utilisateur

### Tables

- **Par organisation** — colonnes : Organisation | IA autorisée | Fonctions actives | Clients ayant refusé | Limite mensuelle — 4 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue »

États détectés dans le texte : empty « L’IA n’exécute aucune action technique. »

<details><summary>85 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- IA et conformité › Configuration IA
- IA et conformité
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- Les fonctions d’IA disponibles, leurs garde-fous et les organisations qui y ont accès.
- Configuration IA
- Sous-traitants
- Fonctionnalités
- IA activée sur la plateforme
- Interrupteur général. Le couper demande un motif.
- Assistant client (chat)
- Questions des clients sur leur installation · P2
- Guide d’alerte en étapes simples
- 3 à 5 étapes envoyées avec une alerte
- Explication des factures estimées
- Phrase simple sous la facture estimée
- Résumé de rapport
- Synthèse en tête des rapports mensuels
- Garde-fous
- exigés par la conformité · non modifiables
- Badge « Généré par IA » et phrase « À vérifier avant toute décision » sur chaque contenu IA.
- Bouton « Parler à un humain » toujours visible dans le chat.
- Le client peut refuser l’IA depuis son compte.
- L’IA n’exécute aucune action technique.
- L’IA ne peut pas fermer un ticket critique.
- Réglages
- Conservation des conversations
- 90 jours
- « Parler à un humain » envoie vers
- Support de l’organisation, puis STARK N2
- Langue des réponses
- Langue choisie par l’utilisateur
- Par organisation
- Organisation
- IA autorisée
- Fonctions actives
- Clients ayant refusé
- Limite mensuelle
- Cap Bon Énergie
- 3 / 4
- 1
- 2 000 messages
- Djerba Sun Install
- 4 / 4
- 2
- —
- Sfax Énergie Solaire
- 2 / 4
- 1 000 messages
- Kairouan PV Services
- Usage · décembre
- 3 412 messages en novembre · 6,2 % passés à un humain
- 01
- 02
- 03
- 04
- 05
- 06
- 07
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- <!DOCTYPE html>
- Super Admin – IA et conformité

</details>

---

## Super Admin — Créer une organisation

- Fichier : `STARK — Conception design - Super Admin — Créer une organisation.html`
- Rôle : **super-admin** · Titre : Créer une organisation P1 · Route : `/v2/super-admin/organisations/nouvelle`
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : link 11 · button 3 · toggle 1 · input 10 · radio 2 · select 1 · checkbox 1 · textarea 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Créer une organisation P1] › section[1 Entreprise]**

- « Raison sociale * » — input, type=text
- « Matricule fiscalFormat attendu : 1234567/A/M/000. » — input, type=text
- « Gouvernorat * » — select, options : Tozeur
- « Ville » — input, type=text

**main[Créer une organisation P1] › section[1 Entreprise] › fieldset[Type *]**

- « B2BEntreprise qui installe ou exploite pour ses clients » — radio
- « B2CEntreprise qui gère directement des particuliers » — radio

**main[Créer une organisation P1] › section[2 Contact principal]**

- « Nom du contact * » — input, type=text
- « E-mail * » — input, type=email
- « Téléphone * » — input, type=tel

**main[Créer une organisation P1] › section[3 Premier administrateur]**

- « Prénom * » — input, type=text
- « Nom * » — input, type=text
- « E-mail *Il recevra une invitation pour activer son compte. » — input, type=email
- « Identique au contact principal » — checkbox

**main[Créer une organisation P1] › section[4 Essai]**

- « Durée de l’essai (jours) *Entre 1 et 60 jours · fin le 22/12/2026 » — input, type=number
- « Note interneVisible uniquement par l’équipe STARK » — textarea

**main[Créer une organisation P1] › section[Récapitulatif]**

- « Créer et envoyer l’invitation » — button, groupe 1/2
- « Annuler » — link, → SA-Organisations.dc.html, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « B2BEntreprise qui installe ou exploite pour ses clients », « B2CEntreprise qui gère directement des particuliers », « Identique au contact principal », « Créer et envoyer l’invitation »

États détectés dans le texte : empty « Aucun paiement en ligne : l’activation se fait ensuite par S »

<details><summary>72 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Gestion › Organisations › Créer
- Créer une organisation
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- P1
- Créez l’espace d’une entreprise cliente et invitez son premier administrateur. L’essai gratuit démarre tout de suite.
- 1
- Entreprise
- Raison sociale *
- Type *
- B2B
- Entreprise qui installe ou exploite pour ses clients
- B2C
- Entreprise qui gère directement des particuliers
- Matricule fiscal
- Format attendu : 1234567/A/M/000.
- Gouvernorat *
- Tozeur
- Ville
- 2
- Contact principal
- Nom du contact *
- E-mail *
- Téléphone *
- 3
- Premier administrateur
- Prénom *
- Nom *
- Il recevra une invitation pour activer son compte.
- Identique au contact principal
- 4
- Essai
- Durée de l’essai (jours) *
- Entre 1 et 60 jours · fin le 22/12/2026
- Note interne
- Contact obtenu au salon ENR Tunis.
- Visible uniquement par l’équipe STARK
- Récapitulatif
- Tozeur Sun SARL · B2B
- 15 jours, du 07/12/2026 au 22/12/2026
- Invitation
- h.laabidi@exemple.tn
- Statut
- Créer et envoyer l’invitation
- Annuler
- Aucun paiement en ligne : l’activation se fait ensuite par STARK depuis la fiche organisation.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- <!DOCTYPE html>
- Super Admin – Créer une organisation

</details>

---

## Super Admin — Factures estimées

- Fichier : `STARK — Conception design - Super Admin — Factures estimées.html`
- Rôle : **super-admin** · Titre : Factures estimées à valider P2 · Route : `/v2/super-admin/factures` · Composant partagé : estimated-bills
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 10 · button 2 · toggle 1 · segment 4 · clickable 200

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]**

- « Toutes 10 » — segment, groupe 1/4
- « À valider 4 » — segment, groupe 2/4
- « Données manquantes 3 » — segment, groupe 3/4
- « Validées 3 » — segment, groupe 4/4

**main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]**

- « Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 » — clickable, groupe 1/10, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026 » — clickable, groupe 2/10, action de ligne
- « Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 » — clickable, groupe 3/10, action de ligne
- « Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 » — clickable, groupe 4/10, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026 » — clickable, groupe 5/10, action de ligne
- « Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 » — clickable, groupe 6/10, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026 » — clickable, groupe 7/10, action de ligne
- « Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026 » — clickable, groupe 8/10, action de ligne
- « Ouvrir l’estimation de Atelier Sud, 01/09/2026 – 31/10/2026 » — clickable, groupe 9/10, action de ligne
- « Ouvrir l’estimation de Société Sfax Nord, 01/09/2026 – 31/10/2026 » — clickable, groupe 10/10, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]**

- « Famille Gharbi » — clickable, groupe 1/8, action de ligne
- « Famille Gharbi » — clickable, action de ligne
- « Villa Hammamet Hammamet » — clickable, groupe 2/8, action de ligne
- « Villa Hammamet » — clickable, groupe 1/2, action de ligne
- « Hammamet » — clickable, groupe 2/2, action de ligne
- « Hammamet » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 4/8, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « Montant incomplet » — clickable, groupe 5/8, action de ligne
- « Montant incomplet » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 6/8, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ⚠ Non » — clickable, groupe 7/8, action de ligne
- « ⚠ Non » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]**

- « Rania Toumi » — clickable, groupe 1/8, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/8, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 4/8, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « 10,255 DT » — clickable, groupe 5/8, action de ligne
- « 10,255 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 6/8, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 7/8, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]**

- « Syndic Ennour » — clickable, groupe 1/8, action de ligne
- « Syndic Ennour » — clickable, action de ligne
- « Résidence Nabeul Centre Nabeul » — clickable, groupe 2/8, action de ligne
- « Résidence Nabeul Centre » — clickable, groupe 1/2, action de ligne
- « Nabeul » — clickable, groupe 2/2, action de ligne
- « Nabeul » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, groupe 4/8, action de ligne
- « 01/11/2026 – 31/12/2026 » — clickable, action de ligne
- « 68,184 DT » — clickable, groupe 5/8, action de ligne
- « 68,184 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 6/8, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 7/8, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 08/12/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 08/12/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]**

- « Famille Gharbi » — clickable, groupe 1/8, action de ligne
- « Famille Gharbi » — clickable, action de ligne
- « Villa Hammamet Hammamet » — clickable, groupe 2/8, action de ligne
- « Villa Hammamet » — clickable, groupe 1/2, action de ligne
- « Hammamet » — clickable, groupe 2/2, action de ligne
- « Hammamet » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 4/8, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « 25,651 DT » — clickable, groupe 5/8, action de ligne
- « 25,651 DT » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, groupe 6/8, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 7/8, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]**

- « Rania Toumi » — clickable, groupe 1/8, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/8, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 4/8, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « Montant incomplet » — clickable, groupe 5/8, action de ligne
- « Montant incomplet » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 6/8, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ⚠ Non » — clickable, groupe 7/8, action de ligne
- « ⚠ Non » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]**

- « Syndic Ennour » — clickable, groupe 1/8, action de ligne
- « Syndic Ennour » — clickable, action de ligne
- « Résidence Nabeul Centre Nabeul » — clickable, groupe 2/8, action de ligne
- « Résidence Nabeul Centre » — clickable, groupe 1/2, action de ligne
- « Nabeul » — clickable, groupe 2/2, action de ligne
- « Nabeul » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 4/8, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « 157,833 DT » — clickable, groupe 5/8, action de ligne
- « 157,833 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 6/8, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 7/8, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]**

- « Rania Toumi » — clickable, groupe 1/8, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/8, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/07/2026 – 31/08/2026 » — clickable, groupe 4/8, action de ligne
- « 01/07/2026 – 31/08/2026 » — clickable, action de ligne
- « 32,290 DT » — clickable, groupe 5/8, action de ligne
- « 32,290 DT » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, groupe 6/8, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Estimation validée » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 7/8, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/09/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 01/09/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026]**

- « Rania Toumi » — clickable, groupe 1/8, action de ligne
- « Rania Toumi » — clickable, action de ligne
- « Dar Kélibia Kélibia » — clickable, groupe 2/8, action de ligne
- « Dar Kélibia » — clickable, groupe 1/2, action de ligne
- « Kélibia » — clickable, groupe 2/2, action de ligne
- « Kélibia » — clickable, action de ligne
- « Cap Bon Énergie » — clickable, groupe 3/8, action de ligne
- « Cap Bon Énergie » — clickable, action de ligne
- « 01/05/2026 – 30/06/2026 » — clickable, groupe 4/8, action de ligne
- « 01/05/2026 – 30/06/2026 » — clickable, action de ligne
- « 27,064 DT » — clickable, groupe 5/8, action de ligne
- « 27,064 DT » — clickable, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, groupe 6/8, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, action de ligne
- « ⚖ Comparée à la facture réelle » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 7/8, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/07/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 01/07/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Atelier Sud, 01/09/2026 – 31/10/2026]**

- « Atelier Sud » — clickable, groupe 1/8, action de ligne
- « Atelier Sud » — clickable, action de ligne
- « Atelier Kairouan Sud Kairouan » — clickable, groupe 2/8, action de ligne
- « Atelier Kairouan Sud » — clickable, groupe 1/2, action de ligne
- « Kairouan » — clickable, groupe 2/2, action de ligne
- « Kairouan » — clickable, action de ligne
- « Kairouan PV Services » — clickable, groupe 3/8, action de ligne
- « Kairouan PV Services » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 4/8, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « Montant incomplet » — clickable, groupe 5/8, action de ligne
- « Montant incomplet » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 6/8, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ⚠ Non » — clickable, groupe 7/8, action de ligne
- « ⚠ Non » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

**section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Société Sfax Nord, 01/09/2026 – 31/10/2026]**

- « Société Sfax Nord » — clickable, groupe 1/8, action de ligne
- « Société Sfax Nord » — clickable, action de ligne
- « Centre commercial Sfax Nord Sfax » — clickable, groupe 2/8, action de ligne
- « Centre commercial Sfax Nord » — clickable, groupe 1/2, action de ligne
- « Sfax » — clickable, groupe 2/2, action de ligne
- « Sfax » — clickable, action de ligne
- « Djerba Sun Install » — clickable, groupe 3/8, action de ligne
- « Djerba Sun Install » — clickable, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, groupe 4/8, action de ligne
- « 01/09/2026 – 31/10/2026 » — clickable, action de ligne
- « 569,520 DT » — clickable, groupe 5/8, action de ligne
- « 569,520 DT » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, groupe 6/8, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ◷ Calcul provisoire » — clickable, action de ligne
- « ✓ Oui » — clickable, groupe 7/8, action de ligne
- « ✓ Oui » — clickable, action de ligne
- « 01/11/2026 07:00 » — clickable, groupe 8/8, action de ligne
- « 01/11/2026 07:00 » — clickable, action de ligne

### Tables

- **Factures estimées à valider** — colonnes : Client | Site | Organisation | Période ⇅ | Montant TTC | État | Données complètes | Calculée le — 10 lignes — pagination « 2026 – 31/12 » 

### Interactions découvertes (clic → effet)

- « À valider 4 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Données manquantes 3 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Validées 3 » (main[Factures estimées à valider P2] › div(group)[Filtrer les estimations]) → changement d’état
- « Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Villa Hammamet Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Villa Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Famille Gharbi · Villa Hammamet » : Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manq
- « Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « 10,255 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « 10,255 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTI
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- « Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Résidence Nabeul Centre Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Résidence Nabeul Centre » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « 01/11/2026 – 31/12/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « 68,184 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « 68,184 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « 08/12/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- « Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Famille Gharbi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Villa Hammamet Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Villa Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Hammamet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 25,651 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 25,651 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Famille Gharbi · Villa Hammamet » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0]
- « Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Montant incomplet » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « ⚠ Non » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser… · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
  - « ⊘ Rejeter » → drawer « Rania Toumi · Dar Kélibia » : Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes
- « Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Syndic Ennour » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Résidence Nabeul Centre Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Résidence Nabeul Centre » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Nabeul » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « 01/09/2026 – 31/10/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « 157,833 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « 157,833 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « ◷ Calcul provisoire » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « ✓ Oui » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « 01/11/2026 07:00 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026]) → panel ; drawer « Syndic Ennour · Résidence Nabeul Centre » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ⊘ Rejeter · ✓ Valider l’estimation]
  - « ⊘ Rejeter » → drawer « Syndic Ennour · Résidence Nabeul Centre » : Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lectur
  - « ✓ Valider l’estimation » → toast : ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- « Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026 » (main[Factures estimées à valider P2] › section[Factures estimées à valider] › table[Factures estimées à valider]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Rania Toumi » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Dar Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Kélibia » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « Cap Bon Énergie » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/07/2026 – 31/08/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 01/07/2026 – 31/08/2026 » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 32,290 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « 32,290 DT » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×
- « ✓ Estimation validée » (section[Factures estimées à valider] › table[Factures estimées à valider] › tr[Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026]) → panel ; drawer « Rania Toumi · Dar Kélibia » [Fermer · Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/0 · ✓ Valider ce REPORT · Refuser…]
  - « ✓ Valider ce REPORT » → toast : ✓REPORT validé · Rania Toumi, 61 kWh×

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Toutes 10 »

### États conditionnels du gabarit (`sc-if`)

- `{{ noRows }}` [empty] — Aucune estimation pour ce filtreEssayez « Toutes » pour revoir toute la liste.
- `{{ open }}` [overlay, error, read-only] — {{ d.title }} {{ d.p }} {{ d.stLabel }} ⚠ Données manquantes Lecture seule × ESTIMATION {{ d.amount }} {{ d.am — contrôles : Fermer · ✓ Valider ce REPORT · Refuser… ·  · Annuler · Confirmer le rejet · ⊘ Rejeter · ✓ Valider l’estimation
- `{{ d.missing }}` — ⚠ Données manquantes
- `{{ d.hasRej }}` — {{ d.rej }}
- `{{ d.hasReal }}` — Facture réelle saisie par le client : {{ d.real }}
- `{{ d.complete }}` — Énergie importée{{ d.imp }} REPORT validé− {{ d.rep }} Énergie injectée− {{ d.inj }} Énergie nette facturable 
- `{{ d.missing }}` — Le détail n’est pas calculé : il manque des mesures sur cette période.{{ d.miss }} · {{ d.cov }}
- `{{ h.pending }}` — ✓ Valider ce REPORTRefuser…Un refus demande un motif, envoyé au client. — contrôles : ✓ Valider ce REPORT · Refuser…
- `{{ d.done }}` — ✓ Validée par {{ d.by }}
- `{{ d.rejecting }}` — Motif du rejet (obligatoire) Écrivez le motif du rejet. AnnulerConfirmer le rejet — contrôles :  · Annuler · Confirmer le rejet
- `{{ d.actions }}` [error] — ⊘ Rejeter ✓ Valider l’estimation ✓ Valider l’estimation Validation impossible : des mesures manquent sur cette — contrôles : ⊘ Rejeter · ✓ Valider l’estimation · ✓ Valider l’estimation
- `{{ d.cannot }}` — ✓ Valider l’estimation — contrôles : ✓ Valider l’estimation
- `{{ d.complete }}` — ✓ Valider l’estimation — contrôles : ✓ Valider l’estimation
- `{{ d.missing }}` [error] — Validation impossible : des mesures manquent sur cette période.
- `{{ d.missing }}` [error] — Validation impossible : des mesures manquent sur cette période.
- `{{ hasToast }}` [toast] — ✓{{ toast }}× — contrôles : Fermer

Clés d’état : done, filter, sel, repOk, rejecting, toast

<details><summary>254 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Traçabilité › Factures estimées
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- Factures estimées à valider
- Estimations de toutes les organisations de la plateforme.
- Toutes
- 10
- À valider
- 4
- Données manquantes
- 3
- Validées
- Client
- Site
- Organisation
- Période ↓
- Montant TTC
- État
- Données complètes
- Calculée le
- Famille Gharbi
- Villa Hammamet
- Hammamet
- Cap Bon Énergie
- 01/11/2026 – 31/12/2026
- Montant incomplet
- ◷ Calcul provisoire
- ⚠ Non
- 08/12/2026 07:00
- Rania Toumi
- Dar Kélibia
- Kélibia
- 10,255 DT
- ✓ Oui
- Syndic Ennour
- Résidence Nabeul Centre
- Nabeul
- 68,184 DT
- 01/09/2026 – 31/10/2026
- 25,651 DT
- ✓ Estimation validée
- 01/11/2026 07:00
- 157,833 DT
- 01/07/2026 – 31/08/2026
- 32,290 DT
- 01/09/2026 07:00
- 01/05/2026 – 30/06/2026
- 27,064 DT
- ⚖ Comparée à la facture réelle
- 01/07/2026 07:00
- Atelier Sud
- Atelier Kairouan Sud
- Kairouan
- Kairouan PV Services
- Société Sfax Nord
- Centre commercial Sfax Nord
- Sfax
- Djerba Sun Install
- 569,520 DT
- Montants calculés avec la grille d’exemple EX-2026.1 (tarifs fictifs). Une estimation avec des mesures manquantes n’a pas de montant et ne peut pas être validée.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Filtrer les estimations
- Ouvrir l’estimation de Famille Gharbi, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Rania Toumi, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Syndic Ennour, 01/11/2026 – 31/12/2026
- Ouvrir l’estimation de Famille Gharbi, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Rania Toumi, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Syndic Ennour, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Rania Toumi, 01/07/2026 – 31/08/2026
- Ouvrir l’estimation de Rania Toumi, 01/05/2026 – 30/06/2026
- Ouvrir l’estimation de Atelier Sud, 01/09/2026 – 31/10/2026
- Ouvrir l’estimation de Société Sfax Nord, 01/09/2026 – 31/10/2026
- <!DOCTYPE html>
- Super Admin – Factures estimées
- Aucune estimation pour ce filtre
- Essayez « Toutes » pour revoir toute la liste.
- ⚠ Données manquantes
- Lecture seule
- ×
- ESTIMATION
- Facture réelle saisie par le client :
- Détail du calcul
- · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026
- Énergie importée
- REPORT validé
- Énergie injectée
- Énergie nette facturable
- max(importée − crédit, 0)
- Redevance fixe (exemple)
- 4,500 DT
- Location du compteur (exemple)
- 1,200 DT
- Taxe locale (exemple) · 0,005 DT / kWh
- Sous-total hors taxes
- TVA (exemple) 13 %
- Total estimé TTC
- REPORT à transférer
- max(crédit − importée, 0) · reporté sur la période suivante
- Le détail n’est pas calculé : il manque des mesures sur cette période.
- Historique du REPORT
- ✓ Valider ce REPORT
- Refuser…
- Un refus demande un motif, envoyé au client.
- Motif du rejet (obligatoire)
- Écrivez le motif du rejet.
- Annuler
- Confirmer le rejet
- ⊘ Rejeter
- ✓ Valider l’estimation
- Validation impossible : des mesures manquent sur cette période.
- ✓
- 33 jours mesurés sur 37
- Sans mesure du 03/12/2026 au 07/12/2026
- Sana Ferchichi le 03/11/2026 11:05
- 58 jours mesurés sur 61
- Sans mesure du 14/09/2026 au 16/09/2026
- Rejetée par Sana Ferchichi le 04/11/2026 : « REPORT de septembre à confirmer avec le syndic. »
- Med Trabelsi le 02/09/2026 10:15
- Med Trabelsi le 02/07/2026 09:40
- 28,410 DT
- 49 jours mesurés sur 61
- Sans mesure du 20/10/2026 au 31/10/2026
- DT
- Tranche
- · au-delà de
- · de
- Facture du 01/09 au 31/10/2026
- Version 2
- ◷ En attente de validation
- 61 kWh
- Correction envoyée par Rania Toumi le 08/12/2026 20:31 · la version 1 (58 kWh) reste utilisée en attendant
- Version 1
- ✓ Validé
- 58 kWh
- Saisi par Rania Toumi le 11/11/2026 · justificatif joint
- Facture du 01/07 au 31/08/2026
- 95 kWh
- Saisi par l’exploitant Med Trabelsi le 15/09/2026 · « Cliente sans accès internet ce mois-là »
- Facture du 01/05 au 30/06/2026
- 102 kWh
- Version 1 (120 kWh) remplacée le 14/07/2026 · conservée dans l’historique
- 92 kWh
- Saisi par Famille Gharbi le 09/11/2026
- 140 kWh
- Saisi par Famille Gharbi le 07/09/2026
- 210 kWh
- Saisi par Syndic Ennour le 06/09/2026
- Aucun REPORT
- ◷ À saisir
- Le crédit de nov.–déc. ne compte que l’injection.
- vous, à l’instant
- Validé à l’instant · remplace la version 1 (58 kWh)
- 10px 12px
- 1px solid #f3d7a6
- REPORT validé · Rania Toumi, 61 kWh
- Toutes taxes comprises (TTC)
- Des mesures manquent : aucun montant n’est calculé avec des zéros.
- Achetée au réseau
- Partiel :
- Envoyée au réseau
- Crédit disponible
- Non calculé
- REPORT
- + injection
- Nette facturable
- max(import − crédit, 0)
- Estimation validée ·
- Famille Gharbi · Villa Hammamet
- ↓
- 268 kWh
- Partiel : 33 jours mesurés sur 37
- ↑
- 160 kWh
- ◎
- €
- ·
- Famille Gharbi · Villa Hammamet 01/11/2026 – 31/12/2026 ◷ Calcul provisoire ⚠ Données manquantes Lecture seule × ESTIMATION Montant incomplet Des mesures manquent : aucun montant n’est calculé avec des zéros. ↓Énergie im
- Fermer
- Détail du calcul · grille EX-2026.1 (exemple fictif) · en vigueur depuis le 01/01/2026
- Rania Toumi · Dar Kélibia
- 236 kWh
- 151 kWh
- 209 kWh
- REPORT 58 kWh + injection
- 27 kWh
- −
- Tranche 1 · de 0 à 200 kWh
- 27 kWh × 0,120 DT / kWh
- Rania Toumi · Dar Kélibia 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTIMATION 10,255 DT Toutes taxes comprises (TTC) ↓Énergie importée236 kWhAchetée au réseau↑Énergie injectée151 kWhEnvoyée au réseau◎C
- ✓REPORT validé · Rania Toumi, 61 kWh×
- Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026
- ✓Estimation validée · Rania Toumi, 01/11/2026 – 31/12/2026×
- À valider 3
- Validées 4
- Syndic Ennour · Résidence Nabeul Centre
- 640 kWh
- 288 kWh
- REPORT 0 kWh + injection
- 352 kWh
- 0 kWh
- 200 kWh × 0,120 DT / kWh
- 24,000 DT
- Syndic Ennour · Résidence Nabeul Centre 01/11/2026 – 31/12/2026 ◷ Calcul provisoire Lecture seule × ESTIMATION 68,184 DT Toutes taxes comprises (TTC) ↓Énergie importée640 kWhAchetée au réseau↑Énergie injectée288 kWhEnvoy
- Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026
- ✓Estimation validée · Syndic Ennour, 01/11/2026 – 31/12/2026×
- 742 kWh
- 466 kWh
- 606 kWh
- REPORT 140 kWh + injection
- 136 kWh
- 136 kWh × 0,120 DT / kWh
- Famille Gharbi · Villa Hammamet 01/09/2026 – 31/10/2026 ✓ Estimation validée Lecture seule × ESTIMATION 25,651 DT Toutes taxes comprises (TTC) ↓Énergie importée742 kWhAchetée au réseau↑Énergie injectée466 kWhEnvoyée au r
- 598 kWh
- Partiel : 58 jours mesurés sur 61
- 351 kWh
- Rania Toumi · Dar Kélibia 01/09/2026 – 31/10/2026 ◷ Calcul provisoire ⚠ Données manquantes Lecture seule × ESTIMATION Montant incomplet Des mesures manquent : aucun montant n’est calculé avec des zéros. ↓Énergie importée
- 1 820 kWh
- 905 kWh
- 1 115 kWh
- REPORT 210 kWh + injection
- 705 kWh
- Syndic Ennour · Résidence Nabeul Centre 01/09/2026 – 31/10/2026 ◷ Calcul provisoire Lecture seule × ESTIMATION 157,833 DT Toutes taxes comprises (TTC) Rejetée par Sana Ferchichi le 04/11/2026 : « REPORT de septembre à co
- Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026
- ✓Estimation validée · Syndic Ennour, 01/09/2026 – 31/10/2026×
- 690 kWh
- 405 kWh
- 507 kWh
- REPORT 102 kWh + injection
- 183 kWh
- 183 kWh × 0,120 DT / kWh
- Rania Toumi · Dar Kélibia 01/07/2026 – 31/08/2026 ✓ Estimation validée Lecture seule × ESTIMATION 32,290 DT Toutes taxes comprises (TTC) ↓Énergie importée690 kWhAchetée au réseau↑Énergie injectée405 kWhEnvoyée au réseau◎

</details>

---

## Super Admin — Fiche organisation + motif

- Fichier : `STARK — Conception design - Super Admin — Fiche organisation + motif.html`
- Rôle : **super-admin** · Titre : Cap Bon Énergie · Route : `/v2/super-admin/organisations/cap-bon-energie`
- Canevas : 1440×900 · langue fr · dir ltr
- Éléments par type : link 13 · button 7 · toggle 1 · tab 5 · input 1 · textarea 1 · checkbox 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Organisations » — link, → SA-Organisations.dc.html
- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Cap Bon Énergie] › section[Cap Bon Énergie]**

- « Prolonger l'essai » — button, groupe 1/3
- « Activer » — button, groupe 2/3
- « Suspendre » — button, groupe 3/3

**main[Cap Bon Énergie] › div(tablist)**

- « Aperçu » — tab, groupe 1/5
- « Utilisateurs (12) » — tab, groupe 2/5
- « Sites (7) » — tab, groupe 3/5
- « Historique des statuts » — tab, groupe 4/5
- « Notes internes » — tab, groupe 5/5

**main[Cap Bon Énergie] › section[Informations]**

- « Modifier » — link

**main[Cap Bon Énergie] › section[Usage]**

- « Voir l'énergie de cette organisation › » — link, → SA-Energie.dc.html

**div(dialog)[Prolonger l'essai]**

- « Nombre de jours * » — input, type=number
- « Motif * Le motif est obligatoire (10 caractères minimum). » — textarea
- « Informer l'administrateur par e-mail » — checkbox
- « Annuler » — button, groupe 1/2
- « Prolonger l'essai » — button, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Prolonger l'essai », « Activer », « Suspendre », « Aperçu », « Utilisateurs (12) », « Sites (7) », « Historique des statuts », « Notes internes », « Modifier », « Informer l'administrateur par e-mail », « Annuler »

### États conditionnels du gabarit (`sc-if`)

- `{{ isOpen }}` [overlay] — Prolonger l'essai de Cap Bon Énergie L'organisation reste en essai, avec toutes ses fonctions. L'administrateu — contrôles : number · Attente · checkbox · Annuler · Prolonger l'essai

Clés d’état : isOpen

Régions ARIA : dialog « Prolonger l'essai »

<details><summary>86 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- › Cap Bon Énergie
- Fiche organisation
- lun. 07/12/2026
- Mode expert
- BÊTA
- FR ▾
- Cap Bon Énergie
- B2B
- Essai
- Créée le 23/11/2026 · Nabeul · admin Sana Ferchichi
- 1
- jour
- 1 jour restant
- sur 15 · fin le 08/12/2026
- Prolonger l'essai
- Activer
- Suspendre
- Aperçu
- Utilisateurs (12)
- Sites (7)
- Historique des statuts
- Notes internes
- Informations
- Modifier
- Matricule fiscal
- 1532478/B/M/000
- Adresse
- Rue Habib Bourguiba, Nabeul
- Contact principal
- Sana Ferchichi · +216 72 000 000
- Admin principal
- s.ferchichi@capbon-energie.tn
- · activé
- Usage
- Sites
- 7
- 5 en service · 1 hors ligne
- Utilisateurs
- 12
- 3 techniciens · 5 clients
- Production 30 j
- 4 210,5
- kWh
- Usage IA · W7
- Non activé
- Voir l'énergie de cette organisation ›
- Derniers changements de statut
- Création · Essai 15 jours
- 23/11/2026 10:12 · Yassine B. (STARK)
- Rappel J-5 envoyé
- 03/12/2026 08:00 · Système
- Rappel J-1 envoyé
- 07/12/2026 08:00 · Système
- Prolonger l'essai de Cap Bon Énergie
- L'organisation reste en essai, avec toutes ses fonctions. L'administrateur sera informé de la nouvelle date.
- Nombre de jours *
- Nouvelle fin d'essai : 12/12/2026
- Motif *
- Attente
- Le motif est obligatoire (10 caractères minimum).
- Informer l'administrateur par e-mail
- Annuler
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- 14 jours écoulés sur 15
- <!DOCTYPE html>
- Super Admin – Fiche organisation

</details>

---

## Super Admin — Historique d’accès

- Fichier : `STARK — Conception design - Super Admin — Historique d’accès.html`
- Rôle : **super-admin** · Titre : Historique d’accès P1 · Route : `/v2/super-admin/acces` · Composant partagé : access-history
- Canevas : 1440×1000 · langue fr · dir ltr
- Éléments par type : link 10 · button 6 · toggle 1 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Historique d’accès P1]**

- « Exporter ▾ » — disclosure
- « Rechercher un e-mail ou une adresse IP… » — input, type=search, placeholder « Rechercher un e-mail ou une adresse IP… », groupe 1/5
- « Période : 24 h ▾ » — button, groupe 2/5
- « Organisation ▾ » — button, groupe 3/5
- « Rôle ▾ » — button, groupe 4/5
- « Résultat ▾ » — button, groupe 5/5

**main[Historique d’accès P1] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

### Tables

- **table** — colonnes : Date et heure | Utilisateur | Rôle | Organisation | Résultat | Adresse IP | Appareil | Localisation — 6 lignes — pagination « 1–6 sur 523 » 

### Interactions découvertes (clic → effet)

- « Exporter ▾ » (main[Historique d’accès P1]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Période : 24 h ▾ », « Organisation ▾ », « Rôle ▾ », « Résultat ▾ »

États détectés dans le texte : empty « L’export suit vos filtres et votre périmètre. Une mesure man » ; error « Échecs · 24 h 37 ▲ 64 % : à surveiller » ; error « Échecs · 24 h »

<details><summary>105 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Traçabilité › Historique d’accès
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- P1
- Toutes les tentatives de connexion à la plateforme, pour repérer les accès inhabituels.
- Exporter
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Connexions réussies · 24 h
- 486
- ▲ 3 %
- Échecs · 24 h
- 37
- ▲ 64 % : à surveiller
- Comptes bloqués
- 2
- déblocage auto après 15 min
- Refus « organisation suspendue »
- 5
- Gabès Énergie Verte
- Période : 24 h ▾
- Organisation ▾
- Rôle ▾
- Résultat ▾
- Date et heure
- Utilisateur
- Rôle
- Organisation
- Résultat
- Adresse IP
- Appareil
- Localisation
- 07/12/2026 21:12
- Sana Ferchichi
- s.ferchichi@capbon-energie.tn
- Admin client
- Cap Bon Énergie
- Réussie
- 197.15.42.10
- Chrome · Windows
- Nabeul
- 07/12/2026 20:58
- inconnu
- k.ouni@djerbasun.tn
- Djerba Sun Install
- Échouée
- ⚠ Tentatives répétées
- 41.226.11.7
- Firefox · Linux
- Tunis
- 07/12/2026 20:57
- Bloquée
- 07/12/2026 18:02
- Med Trabelsi
- m.trabelsi@capbon-energie.tn
- Exploitant
- 197.15.40.3
- Chrome · Android
- 07/12/2026 09:02
- Mourad Hamdi
- m.hamdi@gev.tn
- Refusée – suspendue
- 196.203.5.2
- Safari · iOS
- Gabès
- 07/12/2026 08:05
- Karim Jebali
- k.jebali@exemple.tn
- Technicien
- 41.229.8.14
- Korba
- 1–6 sur 523 · 50 par page · historique conservé 12 mois
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Rechercher un e-mail ou une adresse IP…
- <!DOCTYPE html>
- Super Admin – Historique d’accès
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Super Admin — Journal d’audit

- Fichier : `STARK — Conception design - Super Admin — Journal d’audit.html`
- Rôle : **super-admin** · Titre : Journal d’audit P1 · Route : `/v2/super-admin/audit` · Composant partagé : audit
- Canevas : 1440×1040 · langue fr · dir ltr
- Éléments par type : link 10 · button 7 · toggle 1 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Journal d’audit P1]**

- « Exporter ▾ » — disclosure
- « Rechercher un objet… » — input, type=search, placeholder « Rechercher un objet… », groupe 1/6
- « Période : 7 jours ▾ » — button, groupe 2/6
- « Organisation ▾ » — button, groupe 3/6
- « Auteur ▾ » — button, groupe 4/6
- « Catégorie ▾ » — button, groupe 5/6
- « Action ▾ » — button, groupe 6/6

**main[Journal d’audit P1] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

### Tables

- **table** — colonnes : Date et heure | Auteur | Organisation | Catégorie | Action | Objet | Motif | Adresse IP — 6 lignes — pagination « 1–6 sur 1 » 

### Interactions découvertes (clic → effet)

- « Exporter ▾ » (main[Journal d’audit P1]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Période : 7 jours ▾ », « Organisation ▾ », « Auteur ▾ », « Catégorie ▾ », « Action ▾ »

États détectés dans le texte : empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>102 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Traçabilité › Journal d’audit
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- P1
- Chaque action sensible de la plateforme : qui, quoi, quand, sur quoi et pourquoi.
- Exporter
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Période : 7 jours ▾
- Organisation ▾
- Auteur ▾
- Catégorie ▾
- Action ▾
- Date et heure
- Auteur
- Organisation
- Catégorie
- Action
- Objet
- Motif
- Adresse IP
- 07/12/2026 21:20
- Yassine B.
- Super Admin · STARK
- Cap Bon Énergie
- a prolongé l’essai
- Attente bon de commande
- 197.15.1.4
- 07/12/2026 19:40
- Source de mesure
- a vérifié une source
- PZ-0194
- —
- 07/12/2026 16:12
- Sana Ferchichi
- Admin client
- Utilisateur
- a invité
- Karim Jebali
- 197.15.42.10
- 07/12/2026 11:35
- Système
- Données
- a détecté une perte de mesures
- Villa Hammamet
- 02/12/2026 10:05
- Amira K.
- Gabès Énergie Verte
- a suspendu
- Demande de l’organisation
- 197.15.1.9
- 28/11/2026 00:00
- Kairouan PV Services
- a passé en lecture seule
- Fin d’essai sans activation
- 1–6 sur 1 248 · l’export est lui-même inscrit au journal
- Détail de l’action
- Journal non modifiable
- a prolongé l’essai de
- de 4 jours.
- AVANT
- Fin d’essai : 08/12/2026
- Statut : Essai
- APRÈS
- Fin d’essai : 12/12/2026
- Source
- Interface web
- Requête
- req-7f3a21
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Rechercher un objet…
- <!DOCTYPE html>
- Super Admin – Journal d’audit
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Super Admin — Organisations

- Fichier : `STARK — Conception design - Super Admin — Organisations.html`
- Rôle : **super-admin** · Titre : Organisations · Route : `/v2/super-admin/organisations`
- Canevas : 1440×980 · langue fr · dir ltr
- Éléments par type : link 19 · button 5 · toggle 1 · disclosure 1 · menu-item 8 · tab 5 · input 1 · row-menu 8

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Organisations]**

- « Exporter ▾ » — disclosure
- « + Créer une organisation » — link, → SA-CreerOrganisation.dc.html
- « Rechercher » — input, type=search, placeholder « Rechercher une organisation, un e-mail… »
- « Type : Tous ▾ » — button, groupe 1/3
- « Gouvernorat ▾ » — button, groupe 2/3
- « Fin d'essai ▾ » — button, groupe 3/3

**main[Organisations] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Organisations] › div(tablist)**

- « Toutes 28 » — tab, groupe 1/5
- « Essai 6 » — tab, groupe 2/5
- « Actif 18 » — tab, groupe 3/5
- « Lecture seule 3 » — tab, groupe 4/5
- « Suspendu 1 » — tab, groupe 5/5

**main[Organisations] › section › table**

- « Cap Bon Énergie » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Cap Bon Énergie » — menu ⋯, déclencheur, action de ligne
- « Sahel Solaire Services » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Sahel Solaire Services » — menu ⋯, déclencheur, action de ligne
- « Bizerte Photovolt » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Bizerte Photovolt » — menu ⋯, déclencheur, action de ligne
- « Tozeur Sun SARL » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Tozeur Sun SARL » — menu ⋯, déclencheur, action de ligne
- « Kairouan PV Services » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Kairouan PV Services » — menu ⋯, déclencheur, action de ligne
- « Djerba Sun Install » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Djerba Sun Install » — menu ⋯, déclencheur, action de ligne
- « Sfax Énergie Solaire » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Sfax Énergie Solaire » — menu ⋯, déclencheur, action de ligne
- « Gabès Énergie Verte » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Actions pour Gabès Énergie Verte » — menu ⋯, déclencheur, action de ligne

**section › table › div(menu)**

- « Ouvrir la fiche » — menu-item, → SA-FicheOrganisation.dc.html, groupe 1/6, action de ligne
- « Prolonger l’essai » — menu-item, → SA-FicheOrganisation.dc.html, groupe 2/6, action de ligne
- « Renvoyer l’invitation » — menu-item, groupe 3/6, action de ligne
- « Voir le journal d’accès » — menu-item, → SA-Acces.dc.html, groupe 4/6, action de ligne
- « Passer en lecture seule » — menu-item, groupe 5/6, action de ligne
- « Suspendre l’organisation » — menu-item, groupe 6/6, action de ligne

### Tables

- **table** — colonnes : Organisation | Statut | Essai ⇅ | Admin principal | Sites | Utilisateurs | Production 30 j | Créée le | Actions — 8 lignes — pagination « 1–8 sur 28 » 
  - actions de ligne : Cap Bon Énergie ×1 ; Actions pour Cap Bon Énergie ×1 ; Ouvrir la fiche ×1 ; Prolonger l’essai ×1 ; Renvoyer l’invitation ×1 ; Voir le journal d’accès ×1 ; Passer en lecture seule ×1 ; Suspendre l’organisation ×1 ; Sahel Solaire Services ×1 ; Actions pour Sahel Solaire Services ×1 ; Bizerte Photovolt ×1 ; Actions pour Bizerte Photovolt ×1 ; Tozeur Sun SARL ×1 ; Actions pour Tozeur Sun SARL ×1 ; Kairouan PV Services ×1 ; Actions pour Kairouan PV Services ×1 ; Djerba Sun Install ×1 ; Actions pour Djerba Sun Install ×1 ; Sfax Énergie Solaire ×1 ; Actions pour Sfax Énergie Solaire ×1 ; Gabès Énergie Verte ×1 ; Actions pour Gabès Énergie Verte ×1

### Interactions découvertes (clic → effet)

- « Exporter ▾ » (main[Organisations]) → changement d’état
- « Actions pour Cap Bon Énergie » (main[Organisations] › section › table) → changement d’état
- « Actions pour Sahel Solaire Services » (main[Organisations] › section › table) → menu [Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation]
- « Actions pour Bizerte Photovolt » (main[Organisations] › section › table) → menu [Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation]
- « Actions pour Tozeur Sun SARL » (main[Organisations] › section › table) → menu [Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation]
- « Actions pour Kairouan PV Services » (main[Organisations] › section › table) → menu [Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation]
- « Actions pour Djerba Sun Install » (main[Organisations] › section › table) → menu [Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation]
- « Actions pour Sfax Énergie Solaire » (main[Organisations] › section › table) → menu [Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation]
- « Actions pour Gabès Énergie Verte » (main[Organisations] › section › table) → menu [Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation]

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Toutes 28 », « Essai 6 », « Actif 18 », « Lecture seule 3 », « Suspendu 1 », « Type : Tous ▾ », « Gouvernorat ▾ », « Fin d'essai ▾ », « Ouvrir la fiche », « Prolonger l’essai », « Renvoyer l’invitation », « Voir le journal d’accès », « Passer en lecture seule », « Suspendre l’organisation »

### États conditionnels du gabarit (`sc-if`)

- `{{ r.open }}` [read-only] — Ouvrir la ficheProlonger l’essaiRenvoyer l’invitationVoir le journal d’accèsPasser en lecture seuleSuspendre l — contrôles : Ouvrir la fiche · Prolonger l’essai · Renvoyer l’invitation · Voir le journal d’accès · Passer en lecture seule · Suspendre l’organisation

Clés d’état : menuAt

États détectés dans le texte : empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>135 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Gestion › Organisations
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- Exporter
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- + Créer une organisation
- Toutes
- 28
- Essai
- 6
- Actif
- 18
- Lecture seule
- 3
- Suspendu
- 1
- Rechercher
- Type : Tous ▾
- Gouvernorat ▾
- Fin d'essai ▾
- Organisation
- Statut
- Essai ↑
- Admin principal
- Sites
- Utilisateurs
- Production 30 j
- Créée le
- Actions
- Cap Bon Énergie
- B2B
- 1 j restant
- Sana Ferchichi
- s.ferchichi@exemple.tn
- 7
- 12
- 4 210,5 kWh
- 23/11/2026
- ⋯
- Ouvrir la fiche
- Prolonger l’essai
- Renvoyer l’invitation
- Voir le journal d’accès
- Passer en lecture seule
- Suspendre l’organisation
- Sahel Solaire Services
- 4 j restants
- Walid Mejri
- Invitation en attente
- 4
- 1 102,8 kWh
- 26/11/2026
- Bizerte Photovolt
- B2C
- 5 j restants
- Rim Chaabane
- r.chaabane@exemple.tn
- 2
- 640,2 kWh
- 27/11/2026
- Tozeur Sun SARL
- Hédi Laabidi
- h.laabidi@exemple.tn
- —
- Kairouan PV Services
- Expiré le 28/11/2026
- Nadia Ghodbane
- n.ghodbane@exemple.tn
- 5
- 8
- 2 980,0 kWh
- 13/11/2026
- Djerba Sun Install
- Karim Ouni
- k.ouni@exemple.tn
- 41
- 57
- 38 412,7 kWh
- 02/03/2026
- Sfax Énergie Solaire
- Amel Kchaou
- a.kchaou@exemple.tn
- 26
- 15 890,3 kWh
- 14/05/2026
- Gabès Énergie Verte
- Mourad Hamdi
- m.hamdi@exemple.tn
- 9
- 3 015,6 kWh
- 09/06/2026
- 1–8 sur 28 · 25 par page ▾
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Rechercher une organisation, un e-mail…
- Actions pour Cap Bon Énergie
- Actions pour Sahel Solaire Services
- Actions pour Bizerte Photovolt
- Actions pour Tozeur Sun SARL
- Actions pour Kairouan PV Services
- Actions pour Djerba Sun Install
- Actions pour Sfax Énergie Solaire
- Actions pour Gabès Énergie Verte
- <!DOCTYPE html>
- Super Admin – Organisations
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »
- Ouvrir la ficheProlonger l’essaiRenvoyer l’invitationVoir le journal d’accèsPasser en lecture seuleSuspendre l’organisation

</details>

---

## Super Admin — Référentiels codes défauts (P2)

- Fichier : `STARK — Conception design - Super Admin — Référentiels codes défauts (P2).html`
- Rôle : **super-admin** · Titre : Référentiels P2 · Route : `/v2/super-admin/referentiels?onglet=codes-defauts` · État : **onglet codes défauts**
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : link 12 · button 10 · toggle 1 · input 5 · select 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Référentiels P2]**

- « Importer un CSV » — button, export CSV, groupe 1/2
- « + Ajouter un code » — button, groupe 2/2
- « Rechercher un code ou un libellé… » — input, type=search, placeholder « Rechercher un code ou un libellé… », groupe 1/4
- « Marque ▾ » — button, groupe 2/4
- « Sévérité ▾ » — button, groupe 3/4
- « Guide client ▾ » — button, groupe 4/4

**main[Référentiels P2] › div(tablist)**

- « Codes défauts onduleurs » — link, → SA-CodesDefauts.dc.html, groupe 1/2
- « Tarifs STEG » — link, → SA-TarifsSTEG.dc.html, groupe 2/2

**main[Référentiels P2] › section[Modifier le code 202]**

- « Code * » — input, type=text
- « Marque * » — input, type=text
- « Libellé technique * » — input, type=text
- « Libellé client (mots simples) * » — input, type=text
- « Sévérité * » — select, options : Critique
- « + Ajouter une étape » — button
- « Annuler » — button, groupe 1/2
- « Enregistrer » — button, groupe 2/2

### Tables

- **table** — colonnes : Code | Marque / modèles | Libellé technique | Libellé client | Sévérité | Ticket auto | Guide | Fermeture client | Modifié le — 5 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Importer un CSV », « + Ajouter un code », « Marque ▾ », « Sévérité ▾ », « Guide client ▾ », « + Ajouter une étape », « Annuler », « Enregistrer »

<details><summary>101 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Gestion › Référentiels › Codes défauts
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- Les codes défauts fixent la gravité des alarmes, la création automatique des tickets et le guide simple envoyé au client.
- Importer un CSV
- + Ajouter un code
- Codes défauts onduleurs
- Tarifs STEG
- Marque ▾
- Sévérité ▾
- Guide client ▾
- Code
- Marque / modèles
- Libellé technique
- Libellé client
- Sévérité
- Ticket auto
- Guide
- Fermeture client
- Modifié le
- 202
- Growatt · MOD, MIN
- Isolement PV faible
- Problème d’isolement des panneaux
- Critique
- ✓
- 3 étapes
- ✕ (critique)
- 03/12/2026
- 117
- Growatt · tous
- Tension réseau élevée
- La tension du réseau est trop haute
- Mineure
- 4 étapes
- 28/11/2026
- 104
- Growatt · MOD
- Défaut ventilateur
- Le ventilateur de l’onduleur est bloqué
- Majeure
- 20/11/2026
- 300
- Communication perdue
- L’onduleur n’envoie plus de données
- 12/11/2026
- 021
- Growatt · MIN
- Mise à jour disponible
- Une mise à jour est prête
- Info
- ✕
- —
- 02/11/2026
- Modifier le code 202
- Code *
- Marque *
- Libellé technique *
- Libellé client (mots simples) *
- Sévérité *
- Ticket automatique
- Autoriser « Problème résolu » par le client
- Interdit pour les défauts critiques : un technicien intervient toujours.
- Guide client (3 à 5 étapes)
- 1
- Ne touchez pas à l’installation et éloignez les enfants.
- 2
- Notez si l’écran de l’onduleur affiche un voyant rouge.
- 3
- Un technicien va être envoyé : vous serez prévenu.
- + Ajouter une étape
- Annuler
- Enregistrer
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Rechercher un code ou un libellé…
- Interdit pour les défauts critiques
- <!DOCTYPE html>
- Super Admin – Référentiels

</details>

---

## Super Admin — Référentiels tarifs STEG (P2)

- Fichier : `STARK — Conception design - Super Admin — Référentiels tarifs STEG (P2).html`
- Rôle : **super-admin** · Titre : Référentiels P2 · Route : `/v2/super-admin/referentiels?onglet=tarifs-steg` · État : **onglet tarifs STEG**
- Canevas : 1440×1180 · langue fr · dir ltr
- Éléments par type : link 16 · button 5 · toggle 1 · input 7

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Référentiels P2]**

- « + Nouvelle grille tarifaire » — button
- « Basse tension · résidentiel À venir Effet le 01/01/2027 » — link, groupe 1/4
- « Basse tension · résidentiel En vigueur Effet le 01/01/2026 » — link, groupe 2/4
- « Basse tension · professionnel En vigueur Effet le 01/01/2026 » — link, groupe 3/4
- « Basse tension · résidentiel Archivée Effet le 01/01/2025 » — link, groupe 4/4

**main[Référentiels P2] › div(tablist)**

- « Codes défauts onduleurs » — link, → SA-CodesDefauts.dc.html, groupe 1/2
- « Tarifs STEG » — link, → SA-TarifsSTEG.dc.html, groupe 2/2

**main[Référentiels P2] › section[Basse tension · résidentiel · effet le 01/01/202]**

- « Redevance fixe (DT / période) * » — input, type=text
- « Contributions (DT) * » — input, type=text
- « TVA (%) * » — input, type=text
- « Valorisation de l’injection * » — input, type=text
- « Dupliquer en nouvelle grille » — button, groupe 1/2
- « Enregistrer la grille » — button, groupe 2/2

**main[Référentiels P2] › section[Simuler une facture]**

- « Consommation (kWh) * » — input, type=number
- « Achat à la STEG (kWh) * » — input, type=number
- « Injection (kWh) * » — input, type=number

### Tables

- **Basse tension · résidentiel · effet le 01/01/2027** — colonnes : Tranche | De (kWh) | À (kWh) | Prix (millimes / kWh) — 4 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « + Nouvelle grille tarifaire », « Basse tension · résidentiel À venir Effet le 01/01/2027 », « Basse tension · résidentiel En vigueur Effet le 01/01/2026 », « Basse tension · professionnel En vigueur Effet le 01/01/2026 », « Basse tension · résidentiel Archivée Effet le 01/01/2025 », « Dupliquer en nouvelle grille », « Enregistrer la grille »

<details><summary>74 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Gestion › Référentiels › Tarifs STEG
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- La grille tarifaire datée sert à calculer les factures STEG estimées.
- + Nouvelle grille tarifaire
- Codes défauts onduleurs
- Tarifs STEG
- Basse tension · résidentiel
- À venir
- Effet le 01/01/2027
- En vigueur
- Effet le 01/01/2026
- Basse tension · professionnel
- Archivée
- Effet le 01/01/2025
- Basse tension · résidentiel · effet le 01/01/2027
- Valeurs d’exemple à remplacer par le barème officiel STEG. Une grille en vigueur ou archivée ne se modifie pas : elle se duplique.
- Tranche
- De (kWh)
- À (kWh)
- Prix (millimes / kWh)
- 1
- 0
- 200
- [PRIX 1]
- 2
- 201
- 300
- [PRIX 2]
- 3
- 301
- 500
- [PRIX 3]
- 4
- 501
- —
- [PRIX 4]
- Redevance fixe (DT / période) *
- Contributions (DT) *
- TVA (%) *
- Valorisation de l’injection *
- Dupliquer en nouvelle grille
- Enregistrer la grille
- Simuler une facture
- Consommation (kWh) *
- Achat à la STEG (kWh) *
- Injection (kWh) *
- Résultat avec les prix saisis : détail par tranche, redevances, TVA et total estimé. Le calcul est le même que celui des factures estimées des clients.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- <!DOCTYPE html>
- Super Admin – Référentiels

</details>

---

## Super Admin — Sources de mesure

- Fichier : `STARK — Conception design - Super Admin — Sources de mesure.html`
- Rôle : **super-admin** · Titre : Sources de mesure P1 · Route : `/v2/super-admin/sources`
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 12 · button 13 · toggle 1 · disclosure 1 · menu-item 2 · input 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Sources de mesure P1]**

- « Exporter ▾ » — disclosure
- « Rechercher un site, un n° de série… » — input, type=search, placeholder « Rechercher un site, un n° de série… », groupe 1/5
- « Organisation : Toutes ▾ » — button, groupe 2/5
- « Type de source ▾ » — button, groupe 3/5
- « Mesure ▾ » — button, groupe 4/5
- « État ▾ » — button, groupe 5/5

**main[Sources de mesure P1] › div(menu)**

- « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/2
- « CSVCSVDonnées brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/2

**main[Sources de mesure P1] › section**

- « Ouvrir le site » — link, → AC-FicheSite.dc.html, groupe 1/2
- « ∿ Ouvrir dans l’explorateur expert » — link, → EXP-Explorateur.dc.html, groupe 2/2

**main[Sources de mesure P1] › section › table**

- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne
- « Vérifier » — button, action de ligne

### Tables

- **table** — colonnes : Site / équipement | Couverture | Complétude 24 h | État | Dernière mesure |  — 7 lignes
  - actions de ligne : Vérifier ×7

### Interactions découvertes (clic → effet)

- « Exporter ▾ » (main[Sources de mesure P1]) → changement d’état

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site », « CSVCSVDonnées brutes, séparateur « ; » », « Organisation : Toutes ▾ », « Type de source ▾ », « Mesure ▾ », « État ▾ », « Vérifier », « Vérifier », « Vérifier », « Vérifier », « Vérifier », « Vérifier », « Vérifier »

États détectés dans le texte : empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>102 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Gestion › Sources de mesure
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- P1
- Vérifiez que chaque site est relié aux bons compteurs et qu’ils envoient bien leurs mesures.
- Exporter
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- Sources connectées
- 631 / 642
- 98,3 %
- En retard (> 30 min)
- 13
- dont 4 à Hammamet
- Hors ligne (> 24 h)
- 11
- 2 depuis plus de 3 jours
- Sites incomplets
- 4
- source manquante
- Organisation : Toutes ▾
- Type de source ▾
- Mesure ▾
- État ▾
- !
- Vérification · Villa Hammamet · PZ-0194
- Connexion… ✓ · Lecture… ✕ · Source injoignable depuis 3 h 12. Causes possibles : coupure internet sur site, passerelle éteinte.
- Ouvrir le site
- ∿ Ouvrir dans l’explorateur
- expert
- Site / équipement
- Couverture
- Complétude 24 h
- État
- Dernière mesure
- Villa Hammamet
- Cap Bon Énergie · triphasé
- ✓ Prod.
- ✓ P1
- ✓ P2
- ✓ P3
- 48 %
- Hors ligne
- 07/12 11:35
- Vérifier
- ↳ Growatt MOD 10KTL3-X · GRT-HAMM01
- Production
- 07/12 11:35 · 5,03 kW
- ↳ PZEM-004T · PZ-0194
- Consommation · Phase 3
- 45 %
- En retard
- 07/12 10:58 · 0,23 kW
- Maison Korba
- 100 %
- Connectée
- 07/12 21:30
- Kiosque Soliman
- Cap Bon Énergie · monophasé
- ✕ Conso
- 57 %
- Non rattachée
- 07/12 14:30
- Centre commercial Sfax Nord
- Djerba Sun Install · triphasé
- 99,6 %
- Atelier Kairouan Sud
- Kairouan PV Services · triphasé
- 1–5 sites sur 214 · 25 par page
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- Rechercher un site, un n° de série…
- <!DOCTYPE html>
- Super Admin – Sources de mesure
- XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site
- CSV CSV Données brutes, séparateur « ; »

</details>

---

## Super Admin — Sous-traitants (W7)

- Fichier : `STARK — Conception design - Super Admin — Sous-traitants (W7).html`
- Rôle : **super-admin** · Titre : IA et conformité W7 · Route : `/v2/super-admin/ia?onglet=sous-traitants` · État : **onglet sous-traitants**
- Canevas : 1440×1060 · langue fr · dir ltr
- Éléments par type : link 12 · button 5 · toggle 1 · input 5 · textarea 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[IA et conformité W7]**

- « + Ajouter un sous-traitant » — button

**main[IA et conformité W7] › div(tablist)**

- « Configuration IA » — link, → SA-ConfigIA.dc.html, groupe 1/2
- « Sous-traitants » — link, → SA-SousTraitants.dc.html, groupe 2/2

**main[IA et conformité W7] › section[Fournisseur IA · en revue]**

- « Nom * » — input, type=text
- « Service rendu * » — input, type=text
- « Pays d’hébergement * » — input, type=text
- « Garanties prévues *Précisez les garanties du transfert. » — textarea
- « Référence auprès de l’autorité de protection des données » — input, type=text
- « Date de revue * » — input, type=text
- « Retirer… » — button, groupe 1/2
- « Enregistrer » — button, groupe 2/2

### Tables

- **table** — colonnes : Nom | Service | Données traitées | Pays | Transfert | Accord | Statut | Dernière revue — 4 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « + Ajouter un sous-traitant », « Retirer… », « Enregistrer »

<details><summary>80 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- IA et conformité › Sous-traitants
- IA et conformité
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- Le registre des tiers qui traitent les données de la plateforme.
- + Ajouter un sous-traitant
- Configuration IA
- Sous-traitants
- Nom
- Service
- Données traitées
- Pays
- Transfert
- Accord
- Statut
- Dernière revue
- Atlas Cloud SA
- Hébergement
- Identité
- Mesures énergie
- Tunisie
- Non
- 01/12/2026 · PDF
- Actif
- 01/12/2026
- [FOURNISSEUR IA]
- Assistant IA
- Conversations IA
- [PAYS]
- Oui
- — à fournir
- En revue
- —
- Courrier Plus SARL
- Envoi des e-mails
- 15/11/2026 · PDF
- 15/11/2026
- Ancien hébergeur
- 10/01/2025 · PDF
- Retiré
- 30/06/2026
- Noms et valeurs entre crochets à compléter. « Retirer » demande un motif ; la ligne reste dans l’historique.
- Fournisseur IA · en revue
- Nom *
- Service rendu *
- Pays d’hébergement *
- Transfert hors Tunisie
- Garanties prévues *
- Précisez les garanties du transfert.
- Référence auprès de l’autorité de protection des données
- Date de revue *
- + Joindre l’accord de traitement (PDF)
- Retirer…
- Enregistrer
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- <!DOCTYPE html>
- Super Admin – IA et conformité

</details>

---

## Super Admin — Support niveau 2 (P2)

- Fichier : `STARK — Conception design - Super Admin — Support niveau 2 (P2).html`
- Rôle : **super-admin** · Titre : Support niveau 2 P2 · Route : `/v2/super-admin/support` · Composant partagé : support
- Canevas : 1440×1100 · langue fr · dir ltr
- Éléments par type : link 15 · button 4 · toggle 1 · textarea 1 · checkbox 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Support niveau 2 P2] › div(tablist)**

- « Toutes » — link, groupe 1/5
- « Nouvelles » — link, groupe 2/5
- « En cours » — link, groupe 3/5
- « En attente » — link, groupe 4/5
- « Résolues » — link, groupe 5/5

**main[Support niveau 2 P2] › section[SUP-0142 · Écart production Growatt vs compteur]**

- « Répondre » — textarea
- « Note interne (invisible pour l’organisation) » — checkbox
- « Changer le statut » — button, groupe 1/2
- « Répondre » — button, groupe 2/2

### Tables

- **table** — colonnes : N° | Sujet | Organisation | Demandeur | Catégorie | Priorité | Statut | Assigné | Âge — 4 lignes

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « Toutes », « Nouvelles », « En cours », « En attente », « Résolues », « Note interne (invisible pour l’organisation) », « Changer le statut », « Répondre »

États détectés dans le texte : waiting « En attente de l’organisation 3 relance après 48 h » ; waiting « En attente de l’organisation »

<details><summary>100 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Support › Support niveau 2
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- Les demandes que les organisations font remonter à STARK.
- Ouvertes
- 9
- dont 2 hautes
- En attente de l’organisation
- 3
- relance après 48 h
- Première réponse
- 2 h 40
- délai moyen
- Résolues 30 jours
- 41
- ▲ 6
- Toutes
- Nouvelles
- En cours
- En attente
- Résolues
- N°
- Sujet
- Organisation
- Demandeur
- Catégorie
- Priorité
- Statut
- Assigné
- Âge
- SUP-0142
- Écart production Growatt vs compteur
- Cap Bon Énergie
- Exploitant
- Données
- Haute
- Yassine B.
- 2 h
- SUP-0141
- Client ne reçoit pas l’invitation
- Djerba Sun Install
- Admin client
- Compte
- Normale
- Nouvelle
- —
- 5 h
- SUP-0139
- Facture estimée trop haute
- Sfax Énergie Solaire
- Facture estimée
- Amira K.
- 1 j
- SUP-0137
- Assistant répond en anglais
- IA
- Basse
- Escaladée
- 2 j
- SUP-0142 · Écart production Growatt vs compteur
- Med Trabelsi · Exploitant
- · 07/12 18:02
- Sur Villa Hammamet, la production lue sur l’onduleur dépasse de 8 % celle du compteur depuis lundi. Capture jointe.
- Pièce jointe : capture-hammamet.png
- Note interne
- · Yassine B. · 18:40
- Vérifier le rapport du transformateur de courant sur PZ-0192.
- Yassine B. · STARK
- · 19:05
- Merci. Nous analysons les mesures de la semaine et revenons vers vous demain.
- Répondre
- Note interne (invisible pour l’organisation)
- Changer le statut
- Contexte : Cap Bon Énergie · Villa Hammamet · Growatt MOD 10KTL3-X · PZEM-004T PZ-0192
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- <!DOCTYPE html>
- Super Admin – Support niveau 2

</details>

---

## Super Admin — Tableau de bord plateforme

- Fichier : `STARK — Conception design - Super Admin — Tableau de bord plateforme.html`
- Rôle : **super-admin** · Titre : Tableau de bord Super Admin · Route : `/v2/super-admin`
- Canevas : 1440×1120 · langue fr · dir ltr
- Éléments par type : link 25 · button 4 · input 1 · toggle 1 · chip 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Rechercher » — input, type=search, placeholder « Rechercher une organisation, un site… »
- « Toutes les organisations ▾ » — button, groupe 1/3
- « Notifications, 4 non lues » — button, groupe 2/3
- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — chip, groupe 3/3

**main[Tableau de bord Super Admin]**

- « 30 derniers jours ▾ » — button, groupe 1/2
- « + Créer une organisation » — link, → SA-CreerOrganisation.dc.html, groupe 2/2

**main[Tableau de bord Super Admin] › section[Production et consommation globales]**

- « Analyser dans Énergie › » — link, → SA-Energie.dc.html

**main[Tableau de bord Super Admin] › section[Organisations par statut]**

- « Essai 6 » — link, → SA-Organisations.dc.html, groupe 1/4
- « Actif 18 » — link, → SA-Organisations.dc.html, groupe 2/4
- « Lecture seule 3 » — link, → SA-Organisations.dc.html, groupe 3/4
- « Suspendu 1 » — link, → SA-Organisations.dc.html, groupe 4/4

**main[Tableau de bord Super Admin] › section[Activité récente]**

- « Voir tout → » — link, → SA-Audit.dc.html

**main[Tableau de bord Super Admin] › section[Organisations]**

- « Voir toutes les organisations → » — link, → SA-Organisations.dc.html

**main[Tableau de bord Super Admin] › section[Organisations] › table**

- « Gérer ▾ » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Gérer ▾ » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Gérer ▾ » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Gérer ▾ » — link, → SA-FicheOrganisation.dc.html, action de ligne
- « Gérer ▾ » — link, → SA-FicheOrganisation.dc.html, action de ligne

**main[Tableau de bord Super Admin] › section[État de la collecte]**

- « 11 sites hors ligne dont 2 depuis plus de 24 h › » — link, → SA-Sources.dc.html

**main[Tableau de bord Super Admin] › section[Essais à suivre]**

- « Voir les essais → » — link, → SA-Organisations.dc.html

### Tables

- **Organisations** — colonnes : Organisation | Statut | Essai | Sites | Utilisateurs | Actions — 5 lignes
  - actions de ligne : Gérer ▾ ×5

### Graphiques

- **Production et consommation globales** — type area (663×240) — séries : Production #3f65ae, Consommation #f6c344, Autoconsommation #168760 — légende : Production / Consommation / Autoconsommation — aria : Courbe du jour par quart d'heure jusqu'à 14 h 45 : production jusqu'à environ 540 kWh, consommation entre 160 et 230 kWh

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Toutes les organisations ▾ », « Notifications, 4 non lues », « Activer le mode expert », « Langue : Français. Changer de langue », « 30 derniers jours ▾ »

États détectés dans le texte : read-only « Organisations par statut 28 organisations Essai 6 Actif 18 L » ; read-only « 28 organisations Essai 6 Actif 18 Lecture seule 3 Suspendu 1 »

<details><summary>144 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Toutes les organisations ▾
- En direct
- 4
- Mode expert
- BÊTA
- FR ▾
- Tableau de bord Super Admin
- Vue globale de la plateforme STARK · lun. 07/12/2026, 14:47
- 30 derniers jours ▾
- + Créer une organisation
- Organisations actives
- 18
- ▲ +2
- sur 28 créées
- Sites surveillés
- 214
- ▲ +6 %
- 203 en ligne · 11 hors ligne
- Production 30 jours
- 286 412 kWh
- ▲ +4,8 %
- toutes organisations
- Essais ≤ 5 jours
- dont 1 demain
- à activer ou prolonger
- Production et consommation globales
- Jour
- Semaine
- Mois
- Année
- Production
- Consommation
- Autoconsommation
- 600
- 450
- 300
- 150
- 0
- 00h
- 04h
- 08h
- 12h
- 16h
- 20h
- 24h
- kWh par quart d'heure · toutes organisations · maintenant 14:47
- Analyser dans Énergie ›
- Organisations par statut
- 28
- organisations
- Essai
- 6
- Actif
- Lecture seule
- 3
- Suspendu
- 1
- Activité récente
- Voir tout →
- Nouvelle organisation
- Tozeur Sun SARL · essai 15 jours
- il y a 2 h
- Essai prolongé
- Sahel Solaire Services · +4 jours
- il y a 3 h
- Utilisateur invité
- Karim Jebali · Cap Bon Énergie
- il y a 4 h
- Site hors ligne
- Villa Hammamet · Cap Bon Énergie
- il y a 3 h 12
- Organisation activée
- Sfax Énergie Solaire
- hier, 16:20
- Voir toutes les organisations →
- Organisation
- Statut
- Sites
- Utilisateurs
- Actions
- CB
- Cap Bon Énergie
- 1 jour
- 7
- 12
- Gérer ▾
- DS
- Djerba Sun Install
- —
- 41
- 57
- SE
- 26
- KP
- Kairouan PV Services
- expiré
- 5
- 8
- GE
- Gabès Énergie Verte
- 9
- État de la collecte
- API onduleurs Growatt
- Opérationnelle
- Compteurs PZEM
- 631 / 642 connectés
- Calculs énergie
- Opérationnels
- Dernière collecte
- 14:45
- 11
- sites hors ligne
- dont 2 depuis plus de 24 h ›
- Essais à suivre
- 4 organisations terminent leur essai dans les 5 prochains jours, dont Cap Bon Énergie demain.
- Voir les essais →
- Menu principal
- Rechercher
- Rechercher une organisation, un site…
- Notifications, 4 non lues
- Activer le mode expert
- Langue : Français. Changer de langue
- Courbe du jour par quart d'heure jusqu'à 14 h 45 : production jusqu'à environ 540 kWh, consommation entre 160 et 230 kWh
- 28 organisations : 6 en essai, 18 actives, 3 en lecture seule, 1 suspendue
- <!DOCTYPE html>
- Super Admin – Tableau de bord plateforme

</details>

---

## Super Admin — Énergie (Bilan)

- Fichier : `STARK — Conception design - Super Admin — Énergie (Bilan).html`
- Rôle : **super-admin** · Titre : Analyse énergétique · Route : `/v2/super-admin/energie` · Composant partagé : energy
- Canevas : 1440×1240 · langue fr · dir ltr
- Éléments par type : link 11 · button 2 · toggle 1 · disclosure 2 · menu-item 3 · chip 10

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Menu principal | Tableau de bord | SA-Dashboard.dc.html |  |  |
| Menu principal | Énergie | SA-Energie.dc.html |  |  |
| Menu principal | Organisations | SA-Organisations.dc.html |  |  |
| Menu principal | Sources de mesure | SA-Sources.dc.html |  |  |
| Menu principal | Factures estimées | SA-Factures.dc.html | P2 |  |
| Menu principal | Référentiels | SA-CodesDefauts.dc.html | P2 |  |
| Menu principal | Support niveau 2 | SA-Support.dc.html | P2 |  |
| Menu principal | IA et sous-traitants | SA-ConfigIA.dc.html | W7 |  |
| Menu principal | Historique d’accès | SA-Acces.dc.html |  |  |
| Menu principal | Journal d’audit | SA-Audit.dc.html |  |  |
| Menu principal | YB Yassine Belhaj Super Admin ▾ |  |  |  |

### Éléments interactifs

**header**

- « Activer le mode expert » — toggle, → EXP-Composants.dc.html
- « Langue : Français. Changer de langue » — button

**main[Analyse énergétique]**

- « Exporter ▾ » — disclosure
- « Comment sont calculées ces valeurs ? » — disclosure

**main[Analyse énergétique] › div(menu)**

- « XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site » — menu-item, export XLSX/EXCEL, groupe 1/3
- « CSV CSV Données brutes, séparateur « ; » » — menu-item, export CSV, groupe 2/3
- « PDF PDF Version imprimable » — menu-item, export PDF, groupe 3/3

**main[Analyse énergétique] › section**

- « Production » — chip, groupe 1/8
- « Consommation » — chip, groupe 2/8
- « Autoconsommation » — chip, groupe 3/8
- « Injection » — chip, groupe 4/8
- « Complément STEG » — chip, groupe 5/8
- « Bilan » — chip, groupe 6/8
- « Facture estimée P2 » — chip, groupe 7/8
- « Qualité des données » — chip, groupe 8/8
- « Réinitialiser » — link
- « ‹ Période précédente » — chip, groupe 1/2
- « Période suivante › » — chip, groupe 2/2

### Interactions découvertes (clic → effet)

- « Exporter ▾ » (main[Analyse énergétique]) → changement d’état
- « Production » (main[Analyse énergétique] › section) → panel
- « Consommation » (main[Analyse énergétique] › section) → panel
- « Autoconsommation » (main[Analyse énergétique] › section) → panel
- « Injection » (main[Analyse énergétique] › section) → panel
- « Complément STEG » (main[Analyse énergétique] › section) → panel
- « Facture estimée P2 » (main[Analyse énergétique] › section) → panel
- « Qualité des données » (main[Analyse énergétique] › section) → panel

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Activer le mode expert », « Langue : Français. Changer de langue », « XLSX Excel (.xlsx) Tableau mis en forme, une feuille par site », « CSV CSV Données brutes, séparateur « ; » », « PDF PDF Version imprimable », « Bilan », « Réinitialiser », « ‹ Période précédente », « Période suivante › », « Comment sont calculées ces valeurs ? »

### États conditionnels du gabarit (`sc-if`)

- `{{ d.bilan }}` — 
- `{{ d.single }}` — 

Clés d’état : action

États détectés dans le texte : empty « L’export suit vos filtres et votre périmètre. Une mesure man »

<details><summary>122 chaînes (clés i18n)</summary>

- STARK
- RENEWABLE ENERGY
- Tableau de bord
- Énergie
- Organisations
- Sources de mesure
- Factures estimées
- P2
- Référentiels
- Support niveau 2
- IA et sous-traitants
- W7
- Historique d’accès
- Journal d’audit
- YB
- Yassine Belhaj
- Super Admin
- ▾
- Plateforme › Énergie
- lun. 07/12/2026
- En direct
- Mode expert
- BÊTA
- FR ▾
- Analyse énergétique
- Exporter
- XLSX
- Excel (.xlsx)
- Tableau mis en forme, une feuille par site
- CSV
- Données brutes, séparateur « ; »
- PDF
- Version imprimable
- L’export suit vos filtres et votre périmètre. Une mesure manquante reste une cellule vide, jamais 0. L’export est inscrit au journal d’audit.
- 1
- Que voulez-vous analyser ?
- Production
- Consommation
- Autoconsommation
- Injection
- Complément STEG
- Bilan
- Facture estimée
- Qualité des données
- 2
- Pour quel périmètre et quelle période ?
- Organisation
- Cap Bon Énergie ▾
- Client
- Famille Gharbi ▾
- Site
- Villa Hammamet · 10 kWc ▾
- Équipement
- Tous les équipements ▾
- Jour
- Semaine
- Mois
- Année
- Personnalisé
- Réinitialiser
- 3
- Phase
- (site triphasé)
- Total
- Phase 1
- Phase 2
- Phase 3
- ‹ Période précédente
- Semaine du 30/11 au 06/12/2026
- Période suivante ›
- ⚠ Données manquantes · 1 jour sur 7
- Données manquantes
- 40
- 30
- 20
- 10
- 0 kWh
- 30/11
- 01/12
- 02/12
- 03/12
- 04/12
- 05/12
- 06/12
- Bilan : barre gauche = Production (Autoconsommation + Injection) · barre droite = Consommation (Autoconsommation + Complément STEG). Cliquez une légende pour masquer une série.
- 206,1
- kWh
- ▲ 3,8 %
- vs semaine précédente ⚠
- 83,1
- ▼ 1,2 %
- Taux d’autoconsommation 40,3 %
- Injection réseau
- 123,0
- ▲ 7,4 %
- 59,1
- ▼ 4,6 %
- Taux de couverture 58,4 %
- Comment sont calculées ces valeurs ?
- Pour chaque site et chaque quart d'heure : Autoconsommation = la plus petite valeur entre production et consommation · Injection = surplus de production · Complément STEG = consommation non couverte par le solaire. Les intervalles sans mesure ne sont jamais comptés comme zéro.
- Menu principal
- Activer le mode expert
- Langue : Français. Changer de langue
- 30/11 · Production 36,2 kWh · Consommation 21,4 kWh · Autoconsommation 13,6 kWh · Injection 22,6 kWh · Complément STEG 7,8 kWh
- 01/12 · Production 31,8 kWh · Consommation 24,0 kWh · Autoconsommation 13,9 kWh · Injection 17,9 kWh · Complément STEG 10,1 kWh
- 02/12 · Production 39,1 kWh · Consommation 22,8 kWh · Autoconsommation 14,4 kWh · Injection 24,7 kWh · Complément STEG 8,4 kWh
- 03/12 · Données manquantes
- 04/12 · Production 22,5 kWh · Consommation 25,1 kWh · Autoconsommation 11,8 kWh · Injection 10,7 kWh · Complément STEG 13,3 kWh
- 05/12 · Production 37,6 kWh · Consommation 26,3 kWh · Autoconsommation 15,2 kWh · Injection 22,4 kWh · Complément STEG 11,1 kWh
- 06/12 · Production 38,9 kWh · Consommation 22,6 kWh · Autoconsommation 14,2 kWh · Injection 24,7 kWh · Complément STEG 8,4 kWh
- <!DOCTYPE html>
- Super Admin – Énergie
- repeating-linear-gradient(45deg,#e3e8f1 0 3px,#fff 3px 6px)
- · Données manquantes
- · Production
- kWh · Consommation
- kWh · Autoconsommation
- kWh · Injection
- kWh · Complément STEG
- XLSXExcel (.xlsx)Tableau mis en forme, une feuille par site
- CSVCSVDonnées brutes, séparateur « ; »
- PDFPDFVersion imprimable

</details>

---

## Technicien — Alarmes et tickets (P2)

- Fichier : `STARK — Conception design - Technicien — Alarmes et tickets (P2).html`
- Rôle : **technicien** · Titre : Alarmes et tickets P2 · Route : `/v2/technicien/alarmes` · Composant partagé : tickets
- Canevas : 390×844 · langue fr · dir ltr
- Éléments par type : link 10

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Aujourd’hui | TE-Taches.dc.html |  |  |
| Navigation | 3 Alarmes (courant) | TE-Alarmes.dc.html |  | 3 |
| Navigation | Planning | TE-Planning.dc.html |  |  |
| Navigation | Sites | TE-Sites.dc.html |  |  |
| Navigation | Plus | TE-Plus.dc.html |  |  |

### Éléments interactifs

**header[Alarmes et tickets P2]**

- « Cap Bon Énergie ▾ » — link, → TE-Organisation.dc.html

**main**

- « ! CRITIQUE il y a 2 h 14 Défaut d’isolement onduleur Maison Korba · code 202 TK-2026-1042 · Affectée à vous » — link, → TE-Intervention.dc.html, groupe 1/4
- « ! MAJEURE il y a 3 h 12 Site hors ligne Villa Hammamet · 4 sources TK-2026-1043 · Affectée à vous » — link, groupe 2/4
- « ! MAJEURE il y a 1 j 2 h Tension réseau élevée Ferme Grombalia · code 117 TK-2026-1038 · En cours » — link, groupe 3/4
- « ! MINEURE il y a 3 j Valeurs estimées répétées Dar Kélibia · PZEM-004T TK-2026-1031 · En attente » — link, groupe 4/4

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « ! MAJEURE il y a 3 h 12 Site hors ligne Villa Hammamet · 4 sources TK-2026-1043 · Affectée à vous », « ! MAJEURE il y a 1 j 2 h Tension réseau élevée Ferme Grombalia · code 117 TK-2026-1038 · En cours », « ! MINEURE il y a 3 j Valeurs estimées répétées Dar Kélibia · PZEM-004T TK-2026-1031 · En attente »

<details><summary>39 chaînes (clés i18n)</summary>

- Cap Bon Énergie
- ▾
- KJ
- Alarmes et tickets
- P2
- Tous 4
- Critique 1
- Majeure 2
- Mineure 1
- Triés par gravité, puis par ancienneté · sites qui vous sont affectés
- !
- CRITIQUE
- il y a 2 h 14
- Défaut d’isolement onduleur
- Maison Korba · code 202
- TK-2026-1042 · Affectée à vous
- MAJEURE
- il y a 3 h 12
- Site hors ligne
- Villa Hammamet · 4 sources
- TK-2026-1043 · Affectée à vous
- il y a 1 j 2 h
- Tension réseau élevée
- Ferme Grombalia · code 117
- TK-2026-1038 · En cours
- MINEURE
- il y a 3 j
- Valeurs estimées répétées
- Dar Kélibia · PZEM-004T
- TK-2026-1031 · En attente
- Aujourd’hui
- 3
- Alarmes
- Planning
- Sites
- Plus
- Navigation
- <!DOCTYPE html>
- Technicien – Alarmes et tickets

</details>

---

## Technicien — Changer d'organisation

- Fichier : `STARK — Conception design - Technicien — Changer d'organisation.html`
- Rôle : **technicien** · Titre : Changer d'organisation · Route : `/v2/technicien/plus?etat=organisation` · État : **sélecteur d’organisation ouvert**
- Canevas : 390×900 · langue fr · dir ltr
- Éléments par type : radio 2 · button 2 · link 10

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Mon compte | Langue · Français › | # |  |  |
| Mon compte | Mon compte › | # |  |  |
| Mon compte | Notifications › | # |  |  |
| Mon compte | Mes sessions › | # |  |  |
| Mon compte | Déconnexion › | # |  |  |
| Navigation | Aujourd’hui | TE-Taches.dc.html |  |  |
| Navigation | 3 Alarmes | TE-Alarmes.dc.html |  | 3 |
| Navigation | Planning | TE-Planning.dc.html |  |  |
| Navigation | Sites | TE-Sites.dc.html |  |  |
| Navigation | Plus (courant) | TE-Plus.dc.html |  |  |

### Éléments interactifs

**main[Changer d'organisation] › section[Changer d'organisation]**

- « Cap Bon ÉnergieExploitant : Med Trabelsi2 interventions aujourd’hui 1 critique » — radio
- « Djerba Sun InstallExploitant : Karim OuniAucune tâche aujourd’hui » — radio
- « Refuser » — button, groupe 1/2
- « Accepter » — button, groupe 2/2

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Cap Bon ÉnergieExploitant : Med Trabelsi2 interventions aujourd’hui 1 critique », « Djerba Sun InstallExploitant : Karim OuniAucune tâche aujourd’hui », « Refuser », « Accepter »

### États conditionnels du gabarit (`sc-if`)

- `{{ o.alert }}` — {{ o.alert }}

États détectés dans le texte : empty « Djerba Sun Install Exploitant : Karim Ouni Aucune tâche aujo » ; empty « Aucune tâche aujourd’hui »

<details><summary>36 chaînes (clés i18n)</summary>

- KJ
- Karim Jebali
- Technicien · 2 organisations
- Changer d'organisation
- Vos tâches, alarmes et sites changent selon l'organisation choisie.
- Cap Bon Énergie
- Exploitant :
- Med Trabelsi
- 2 interventions aujourd’hui
- 1 critique
- Djerba Sun Install
- Karim Ouni
- Aucune tâche aujourd’hui
- i
- Nouvelle demande :
- Sahel Solaire Services
- vous invite à rejoindre son équipe.
- Refuser
- Accepter
- Langue · Français
- ›
- Mon compte
- Notifications
- Mes sessions
- Déconnexion
- Aujourd’hui
- 3
- Alarmes
- Planning
- Sites
- Plus
- Navigation
- <!DOCTYPE html>
- Technicien – Changer d’organisation
- 2px solid #3f65ae
- 1px solid #e3e8f1

</details>

---

## Technicien — Intervention (P2, écran complet)

- Fichier : `STARK — Conception design - Technicien — Intervention (P2, écran complet).html`
- Rôle : **technicien** · Titre : Défaut d'isolement onduleur · Route : `/v2/technicien/interventions/int-2041` · Composant partagé : interventions
- Canevas : 390×1540 · langue fr · dir ltr
- Éléments par type : link 2 · checkbox 6 · button 3 · chip 2 · textarea 1

### Éléments interactifs

**header[Défaut d'isolement onduleur]**

- « ‹ Mes tâches » — link, → TE-Taches.dc.html

**main[Checklist obligatoire] › section[Checklist obligatoire]**

- « Couper l’onduleur et le sectionneur DCFait à 14:41 » — checkbox
- « Mesurer l’isolement de chaque chaîneChaîne 2 : 0,3 MΩ » — checkbox
- « Inspecter connecteurs et câblesDéfaut trouvé » — checkbox
- « Remplacer la pièce défectueuseConnecteur MC4 » — checkbox
- « Mesurer à nouveau (≥ 1 MΩ)Obligatoire » — checkbox
- « Redémarrer et vérifier la productionObligatoire » — checkbox

**main[Checklist obligatoire] › section[Photos]**

- « + Photo » — button

**main[Checklist obligatoire] › section[Pièces utilisées]**

- « Moins » — chip, groupe 1/2
- « Plus » — chip, groupe 2/2
- « + Ajouter une pièce » — button

**main[Checklist obligatoire]**

- « Compte rendu » — textarea
- « Demander une réaffectation » — link

**(page)**

- « Clôturer l'intervention » — button, désactivé

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Couper l’onduleur et le sectionneur DCFait à 14:41 », « Mesurer l’isolement de chaque chaîneChaîne 2 : 0,3 MΩ », « Inspecter connecteurs et câblesDéfaut trouvé », « Remplacer la pièce défectueuseConnecteur MC4 », « Mesurer à nouveau (≥ 1 MΩ)Obligatoire », « Redémarrer et vérifier la productionObligatoire », « + Photo », « Moins », « Plus », « + Ajouter une pièce », « Demander une réaffectation »

<details><summary>43 chaînes (clés i18n)</summary>

- ‹ Mes tâches
- TK-2026-1042
- Critique
- Défaut d'isolement onduleur
- Maison Korba · Famille Mabrouk
- Growatt MOD 10KTL3-X · SN GRT3A20977
- Durée
- 00:42
- Statut
- En cours
- Checklist obligatoire
- 4 / 6
- Couper l’onduleur et le sectionneur DC
- Fait à 14:41
- Mesurer l’isolement de chaque chaîne
- Chaîne 2 : 0,3 MΩ
- Inspecter connecteurs et câbles
- Défaut trouvé
- Remplacer la pièce défectueuse
- Connecteur MC4
- Mesurer à nouveau (≥ 1 MΩ)
- Obligatoire
- Redémarrer et vérifier la production
- Photos
- 2 sur 3 minimum
- + Photo
- Pièces utilisées
- Connecteur MC4 (paire)
- −
- 2
- +
- + Ajouter une pièce
- Compte rendu
- Connecteur MC4 chaîne 2 endommagé, remplacé. Isolement mesuré à 4,2 MΩ.
- Demander une réaffectation
- Clôturer l'intervention
- Terminez la checklist (2 points restants) pour clôturer.
- Photo des panneaux
- Photo de l'onduleur
- Moins
- Plus
- <!DOCTYPE html>
- Technicien – Intervention

</details>

---

## Technicien — Mes tâches du jour

- Fichier : `STARK — Conception design - Technicien — Mes tâches du jour.html`
- Rôle : **technicien** · Titre : Mes tâches du jour · Route : `/v2/technicien`
- Canevas : 390×844 · langue fr · dir ltr
- Éléments par type : link 9

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Aujourd’hui (courant) | TE-Taches.dc.html |  |  |
| Navigation | 3 Alarmes | TE-Alarmes.dc.html |  | 3 |
| Navigation | Planning | TE-Planning.dc.html |  |  |
| Navigation | Sites | TE-Sites.dc.html |  |  |
| Navigation | Plus | TE-Plus.dc.html |  |  |

### Éléments interactifs

**header[Mes tâches du jour]**

- « Cap Bon Énergie ▾ » — link, → TE-Organisation.dc.html

**main**

- « 14:30 Critique Dépannage · défaut d’isolement Maison Korba · 10 kWc Route de Menzel Bouzelfa, Korba Démarrer l’intervention » — link, → TE-Intervention.dc.html, groupe 1/3
- « 16:00 Majeure Contrôle compteurs · site hors ligne Villa Hammamet · 10 kWc Route touristique, Hammamet Itinéraire » — link, groupe 2/3
- « 10:00 Terminée Maintenance préventive (MNT) Dar Kélibia · 6 kWc Terminée à 11:20 · checklist envoyée » — link, groupe 3/3

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « 16:00 Majeure Contrôle compteurs · site hors ligne Villa Hammamet · 10 kWc Route touristique, Hammamet Itinéraire », « 10:00 Terminée Maintenance préventive (MNT) Dar Kélibia · 6 kWc Terminée à 11:20 · checklist envoyée »

### États conditionnels du gabarit (`sc-if`)

- `{{ t.cta }}` — {{ t.cta }}

<details><summary>35 chaînes (clés i18n)</summary>

- Cap Bon Énergie
- ▾
- KJ
- lundi 07/12/2026
- Mes tâches du jour
- 3
- interventions
- 1
- terminée
- critique
- 14:30
- Critique
- Dépannage · défaut d’isolement
- Maison Korba · 10 kWc
- Route de Menzel Bouzelfa, Korba
- Démarrer l’intervention
- 16:00
- Majeure
- Contrôle compteurs · site hors ligne
- Villa Hammamet · 10 kWc
- Route touristique, Hammamet
- Itinéraire
- 10:00
- Terminée
- Maintenance préventive (MNT)
- Dar Kélibia · 6 kWc
- Terminée à 11:20 · checklist envoyée
- Aujourd’hui
- Alarmes
- Planning
- Sites
- Plus
- Navigation
- <!DOCTYPE html>
- Technicien – Mes tâches du jour

</details>

---

## Technicien — Planning

- Fichier : `STARK — Conception design - Technicien — Planning.html`
- Rôle : **technicien** · Titre : Mon planning · Route : `/v2/technicien/planning` · Composant partagé : planning
- Canevas : 390×1320 · langue fr · dir ltr
- Éléments par type : link 7 · button 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Aujourd’hui | TE-Taches.dc.html |  |  |
| Navigation | 3 Alarmes | TE-Alarmes.dc.html |  | 3 |
| Navigation | Planning (courant) | TE-Planning.dc.html |  |  |
| Navigation | Sites | TE-Sites.dc.html |  |  |
| Navigation | Plus | TE-Plus.dc.html |  |  |

### Éléments interactifs

**header[Mon planning]**

- « Cap Bon Énergie ▾ » — link, → TE-Organisation.dc.html

**main[Aujourd’hui · lundi 07/12]**

- « Ouvrir l’intervention › » — link, → TE-Intervention.dc.html
- « Déclarer une indisponibilité » — button

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Déclarer une indisponibilité »

<details><summary>60 chaînes (clés i18n)</summary>

- Cap Bon Énergie
- ▾
- KJ
- Semaine du 07 au 13 décembre
- Mon planning
- Lun
- 07
- Mar
- 08
- Mer
- 09
- Jeu
- 10
- Ven
- 11
- Sam
- 12
- Dim
- 13
- Aujourd’hui · lundi 07/12
- 14:30
- 1 h 30
- Critique
- Dépannage · défaut d’isolement
- Maison Korba · 10 kWc
- Route de Menzel Bouzelfa, Korba
- Ouvrir l’intervention ›
- 16:30
- 1 h
- Majeure
- Site hors ligne · passerelle
- Villa Hammamet · 10 kWc
- Route touristique, Hammamet
- Mardi 08/12
- 09:00
- 2 h
- Maintenance
- Phase 3 sans réponse
- Mercredi 09/12
- 08:30
- 3 h 30
- Mise en service
- Fin de mise en service, avec Anis Bouzid
- Kiosque Soliman · 3 kWc
- Avenue Habib Bourguiba, Soliman
- Jeudi 10/12
- 14:00
- Nettoyage des panneaux
- Dar Kélibia · 6 kWc
- Route de la plage, Kélibia
- Déclarer une indisponibilité
- Aujourd’hui
- 3
- Alarmes
- Planning
- Sites
- Plus
- Navigation
- <!DOCTYPE html>
- Technicien – Planning

</details>

---

## Technicien — Plus

- Fichier : `STARK — Conception design - Technicien — Plus.html`
- Rôle : **technicien** · Titre : Plus · Route : `/v2/technicien/plus`
- Canevas : 390×1320 · langue fr · dir ltr
- Éléments par type : link 17 · toggle 1

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Aujourd’hui | TE-Taches.dc.html |  |  |
| Navigation | 3 Alarmes | TE-Alarmes.dc.html |  | 3 |
| Navigation | Planning | TE-Planning.dc.html |  |  |
| Navigation | Sites | TE-Sites.dc.html |  |  |
| Navigation | Plus (courant) | TE-Plus.dc.html |  |  |

### Éléments interactifs

**header[Plus]**

- « Cap Bon Énergie ▾ » — link, → TE-Organisation.dc.html

**main**

- « Mon organisation Cap Bon Énergie · changer › » — link, → TE-Organisation.dc.html, groupe 1/4
- « Interventions terminées 18 ce mois › » — link, groupe 2/4
- « Mes disponibilités Absent le 24/12 › » — link, groupe 3/4
- « Documents techniques Fiches onduleurs, schémas › » — link, groupe 4/4
- « Notifications Alarmes critiques et nouvelles tâches › » — link, groupe 1/3
- « Langue Français FR › » — link, groupe 2/3
- « Mode hors ligne Tâches du jour téléchargées à 07:40 » — link, groupe 3/3
- (sans libellé) — toggle
- « Assistant IA Généré par IA · à vérifier › » — link, groupe 1/3
- « Parler à un humain Support STARK, 08:00 – 18:00 › » — link, groupe 2/3
- « Confidentialité › » — link, groupe 3/3
- « Se déconnecter » — link, → Main.dc.html

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Interventions terminées 18 ce mois › », « Mes disponibilités Absent le 24/12 › », « Documents techniques Fiches onduleurs, schémas › », « Notifications Alarmes critiques et nouvelles tâches › », « Langue Français FR › », « Mode hors ligne Tâches du jour téléchargées à 07:40 », « toggle », « Assistant IA Généré par IA · à vérifier › », « Parler à un humain Support STARK, 08:00 – 18:00 › », « Confidentialité › »

<details><summary>41 chaînes (clés i18n)</summary>

- Cap Bon Énergie
- ▾
- KJ
- Compte et réglages
- Plus
- Karim Jebali
- Technicien · k.jebali@exemple.tn
- ›
- Travail
- Mon organisation
- Cap Bon Énergie · changer
- Interventions terminées
- 18 ce mois
- Mes disponibilités
- Absent le 24/12
- Documents techniques
- Fiches onduleurs, schémas
- Application
- Notifications
- Alarmes critiques et nouvelles tâches
- Langue
- Français
- FR ›
- Mode hors ligne
- Tâches du jour téléchargées à 07:40
- Aide
- Assistant IA
- Généré par IA · à vérifier
- Parler à un humain
- Support STARK, 08:00 – 18:00
- Confidentialité
- Se déconnecter
- STARK Technicien · version 1.4.0
- Aujourd’hui
- 3
- Alarmes
- Planning
- Sites
- Navigation
- <!DOCTYPE html>
- Technicien – Plus

</details>

---

## Technicien — Sites

- Fichier : `STARK — Conception design - Technicien — Sites.html`
- Rôle : **technicien** · Titre : Mes sites · Route : `/v2/technicien/sites` · Composant partagé : sites
- Canevas : 390×1240 · langue fr · dir ltr
- Éléments par type : link 6 · input 1 · button 8

### Navigation

| Zone | Entrée | Cible | Phase | Badge |
|---|---|---|---|---|
| Navigation | Aujourd’hui | TE-Taches.dc.html |  |  |
| Navigation | 3 Alarmes | TE-Alarmes.dc.html |  | 3 |
| Navigation | Planning | TE-Planning.dc.html |  |  |
| Navigation | Sites (courant) | TE-Sites.dc.html |  |  |
| Navigation | Plus | TE-Plus.dc.html |  |  |

### Éléments interactifs

**header[Mes sites]**

- « Cap Bon Énergie ▾ » — link, → TE-Organisation.dc.html

**main**

- « Rechercher un site » — input, type=search, placeholder « Rechercher un site ou une ville »
- « Itinéraire » — button, groupe 1/2
- « Fiche du site » — button, groupe 2/2
- « Itinéraire » — button, groupe 1/2
- « Fiche du site » — button, groupe 2/2
- « Itinéraire » — button, groupe 1/2
- « Fiche du site » — button, groupe 2/2
- « Itinéraire » — button, groupe 1/2
- « Fiche du site » — button, groupe 2/2

### Graphiques

- **graphique** — type area (344×274) — séries : Complément STEG #c3454e, Autoconsommation #168760, Production #3f65ae — aria : Carte de mes sites dans le Cap Bon

Contrôles sans effet visible dans le design (action évidente à implémenter, cf. DECISIONS.md) : « Itinéraire », « Fiche du site », « Itinéraire », « Fiche du site », « Itinéraire », « Fiche du site », « Itinéraire », « Fiche du site »

<details><summary>43 chaînes (clés i18n)</summary>

- Cap Bon Énergie
- ▾
- KJ
- Cap Bon Énergie · 7 sites
- Mes sites
- Tunis →
- Golfe de Tunis
- Golfe de Hammamet
- Cap Bon
- Vous
- En défaut
- Hors ligne
- En service
- Rechercher un site
- Maison Korba
- Korba · à 18 km
- Intervention 14:30
- En défaut · dernière mesure 14:45
- Itinéraire
- Fiche du site
- Villa Hammamet
- Hammamet · à 2 km
- Intervention 16:30
- Hors ligne · dernière mesure 11:35
- Résidence Nabeul Centre
- Nabeul · à 11 km
- En service · dernière mesure 14:45
- Kiosque Soliman
- Soliman · à 41 km
- MES 09/12
- En mise en service · dernière mesure 14:30
- Sites de Cap Bon Énergie sur lesquels vous intervenez · 3 autres sites
- Aujourd’hui
- 3
- Alarmes
- Planning
- Sites
- Plus
- Carte de mes sites dans le Cap Bon
- Rechercher un site ou une ville
- Navigation
- <!DOCTYPE html>
- Technicien – Sites

</details>