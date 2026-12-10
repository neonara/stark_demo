# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3216 — 10 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 102/102 éléments présents · 102/102 contrôles fonctionnels · 0 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Client — Accueil en arabe (RTL) | `/v2/client?lang=ar` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/31 | ❌ |
| Client — Accueil | `/v2/client` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/29 | ❌ |
| Client — Alerte avec guide (P2) | `/v2/client/alerte` | 3 | 3/3 | 3/3 | 0/0 | 0/0 | 3/20 | ❌ |
| Client — Assistant IA (P2) | `/v2/client/assistant` | 5 | 5/5 | 5/5 | 0/0 | 0/0 | 3/21 | ❌ |
| Client — Maintenances (P2) | `/v2/client/maintenances` | 11 | 11/11 | 11/11 | 0/0 | 0/0 | 1/26 | ❌ |
| Client — Mes demandes (P2) | `/v2/client/demandes` | 10 | 10/10 | 10/10 | 0/0 | 0/0 | 1/29 | ❌ |
| Client — Mon compte et mes données (W7) | `/v2/client/compte` | 13 | 13/13 | 13/13 | 0/0 | 0/0 | 1/26 | ❌ |
| Technicien — Changer d'organisation | `/v2/technicien/plus?etat=organisation` | 14 | 14/14 | 14/14 | 0/0 | 0/0 | 3/31 | ❌ |
| Technicien — Mes tâches du jour | `/v2/technicien` | 9 | 9/9 | 9/9 | 0/0 | 0/0 | 1/27 | ❌ |
| Technicien — Plus | `/v2/technicien/plus` | 17 | 17/17 | 17/17 | 0/0 | 0/0 | 1/36 | ❌ |

## Client — Accueil en arabe (RTL)

Route : `/v2/client?lang=ar` — état : langue arabe (RTL)

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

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

> Erreurs console : Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozill · PAGEERROR Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:  - A server/clien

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
