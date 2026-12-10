# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3215 — 10 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 637/645 éléments présents · 571/637 contrôles fonctionnels · 74 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Admin client — Factures à valider | `/v2/admin/factures` | 172 | 172/172 | 152/172 | 1/1 | 0/0 | 25/288 | ❌ |
| Client — Ajouter un REPORT | `/v2/client/facture/report` | 8 | 8/8 | 8/8 | 0/0 | 0/0 | 1/22 | ❌ |
| Client — Facture, REPORT en attente de validation + confirmation | `/v2/client/facture?etat=report-en-attente` | 14 | 14/14 | 13/14 | 0/0 | 0/0 | 6/131 | ❌ |
| Client — Facture, chargement et erreur | `/v2/client/facture?etat=chargement` | 14 | 6/14 | 6/6 | 0/0 | 0/0 | 5/19 | ❌ |
| Client — Facture, compte en lecture seule | `/v2/client/facture?etat=lecture-seule` | 15 | 15/15 | 13/15 | 0/0 | 0/0 | 6/128 | ❌ |
| Client — Facture, première fois (vide) | `/v2/client/facture?etat=vide` | 7 | 7/7 | 7/7 | 0/0 | 0/0 | 1/30 | ❌ |
| Client — Ma facture STEG estimée (P2) | `/v2/client/facture` | 15 | 15/15 | 14/15 | 0/0 | 0/0 | 6/124 | ❌ |
| Client — Ma facture STEG, période comparée à la facture réelle | `/v2/client/facture?etat=comparee` | 13 | 13/13 | 12/13 | 0/0 | 0/0 | 6/124 | ❌ |
| Exploitant — Factures à valider | `/v2/exploitant/factures` | 170 | 170/170 | 130/170 | 1/1 | 0/0 | 26/276 | ❌ |
| Super Admin — Factures estimées | `/v2/super-admin/factures` | 217 | 217/217 | 216/217 | 1/1 | 0/0 | 25/229 | ❌ |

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
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN page.goto: net::ERR_ABORTED at http://localhost:3215/v2/admin/factures |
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
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/05/2026 – 30/06/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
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

## Client — Facture, REPORT en attente de validation + confirmation

Route : `/v2/client/facture?etat=report-en-attente` — état : REPORT en attente + confirmation

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Période précédente <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | ok |
| button · Période suivante <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | BROKEN disabled |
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
| button · Période suivante <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | BROKEN disabled |
| disclosure · Détail du calcul ▾ <sub>main[Ma facture STEG]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Ajouter <sub>main[Ma facture STEG] › section[Mon REPORT]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Demander à l'assistant <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| link · Parler à un humain <sub>main[Ma facture STEG] › section[Aide]</sub> | ✓ | ✓ | ok |
| input · Montant TTC de la factureDT <sub>main[Ma facture STEG] › section[Ma facture réelle]</sub> | ✓ | ✓ | BROKEN disabled |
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
| button · Période suivante <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | BROKEN disabled |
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
| button · Période précédente <sub>main[Ma facture STEG] › nav[Période de facturation]</sub> | ✓ | ✓ | BROKEN disabled |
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
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN page.goto: net::ERR_ABORTED at http://localhost:3215/v2/exploitant/factures |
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
| clickable · Résidence Nabeul Centre Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Résidence Nabeul Centre <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Nabeul <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/09/2026 – 31/10/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 157,833 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/11/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/07/2026 – 31/08/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/07/2026 – 31/08/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 32,290 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Estimation validée <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/09/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Ouvrir l'estimation de Rania Toumi, 01/05/2026 – 30/06/2026 <sub>main[Factures estimées à valider P2] › section[Factures esti</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Rania Toumi <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Dar Kélibia Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Dar Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · Kélibia <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/05/2026 – 30/06/2026 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 27,064 DT <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ⚖ Comparée à la facture réelle <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | ok (revealed by a click) |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · ✓ Oui <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
| clickable · 01/07/2026 07:00 <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN target not clickable |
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
| clickable · ◷ Calcul provisoire <sub>section[Factures estimées à valider] › table[Factures estimé</sub> | ✓ | ✓ | BROKEN page.goto: net::ERR_ABORTED at http://localhost:3215/v2/super-admin/factures |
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
