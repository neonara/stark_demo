# STARK — Routes, langues et 404

Généré par `scripts/route-check.mjs` contre http://localhost:3100 : 85 URL × fr/en/ar = 255 chargements.
Contrôles : HTTP 200, aucune erreur console / requête échouée, aucune clé i18n brute visible, `lang`/`dir` (ar → rtl), pas de débordement horizontal, pas d'écran « placeholder ».

**Résultat : 255/255 OK.**

## URL inconnues → 404

| URL | HTTP | |
|---|---|---|
| `/v2/zzz` | 404 | ✅ |
| `/v2/admin/zzz` | 404 | ✅ |
| `/v2/admin/sites/not-a-site` | 404 | ✅ |
| `/v2/client/zzz/yyy` | 404 | ✅ |
| `/v2/super-admin/organisations/does-not-exist` | 404 | ✅ |
| `/zzz` | 404 | ✅ |
| `/v2` | 404 | ✅ |

## Problèmes

Aucun.

## Détail

| URL | fr | en | ar |
|---|---|---|---|
| `/login?etat=erreur` | ✅ | ✅ | ✅ |
| `/login?etat=suspendu` | ✅ | ✅ | ✅ |
| `/v2/super-admin` | ✅ | ✅ | ✅ |
| `/v2/super-admin/organisations` | ✅ | ✅ | ✅ |
| `/v2/super-admin/organisations/nouvelle` | ✅ | ✅ | ✅ |
| `/v2/super-admin/organisations/cap-bon-energie` | ✅ | ✅ | ✅ |
| `/v2/super-admin/referentiels?onglet=tarifs-steg` | ✅ | ✅ | ✅ |
| `/v2/super-admin/support` | ✅ | ✅ | ✅ |
| `/v2/super-admin/ia?onglet=configuration` | ✅ | ✅ | ✅ |
| `/v2/super-admin/ia?onglet=sous-traitants` | ✅ | ✅ | ✅ |
| `/v2/super-admin/acces` | ✅ | ✅ | ✅ |
| `/v2/super-admin/audit` | ✅ | ✅ | ✅ |
| `/v2/admin` | ✅ | ✅ | ✅ |
| `/v2/admin/energie` | ✅ | ✅ | ✅ |
| `/v2/admin/sites` | ✅ | ✅ | ✅ |
| `/v2/admin/sites?vue=carte` | ✅ | ✅ | ✅ |
| `/v2/admin/sites/villa-hammamet` | ✅ | ✅ | ✅ |
| `/v2/admin/utilisateurs` | ✅ | ✅ | ✅ |
| `/v2/admin/tickets` | ✅ | ✅ | ✅ |
| `/v2/admin/interventions` | ✅ | ✅ | ✅ |
| `/v2/admin/planning` | ✅ | ✅ | ✅ |
| `/v2/admin/factures` | ✅ | ✅ | ✅ |
| `/v2/admin/rapports` | ✅ | ✅ | ✅ |
| `/v2/admin/support` | ✅ | ✅ | ✅ |
| `/v2/admin/ia` | ✅ | ✅ | ✅ |
| `/v2/admin/sites?assistant=ouvert` | ✅ | ✅ | ✅ |
| `/v2/admin/acces` | ✅ | ✅ | ✅ |
| `/v2/admin/audit` | ✅ | ✅ | ✅ |
| `/v2/admin/organisation` | ✅ | ✅ | ✅ |
| `/v2/admin/explorateur` | ✅ | ✅ | ✅ |
| `/v2/admin/mode-expert` | ✅ | ✅ | ✅ |
| `/v2/admin/langues` | ✅ | ✅ | ✅ |
| `/v2/exploitant` | ✅ | ✅ | ✅ |
| `/v2/exploitant/energie` | ✅ | ✅ | ✅ |
| `/v2/exploitant/sites` | ✅ | ✅ | ✅ |
| `/v2/exploitant/equipe?etat=inviter` | ✅ | ✅ | ✅ |
| `/v2/exploitant/tickets` | ✅ | ✅ | ✅ |
| `/v2/exploitant/interventions` | ✅ | ✅ | ✅ |
| `/v2/exploitant/planning` | ✅ | ✅ | ✅ |
| `/v2/exploitant/validation-mes` | ✅ | ✅ | ✅ |
| `/v2/exploitant/factures` | ✅ | ✅ | ✅ |
| `/v2/exploitant/controle-donnees` | ✅ | ✅ | ✅ |
| `/v2/exploitant/rapports` | ✅ | ✅ | ✅ |
| `/v2/exploitant/acces` | ✅ | ✅ | ✅ |
| `/v2/exploitant/support` | ✅ | ✅ | ✅ |
| `/v2/installateur` | ✅ | ✅ | ✅ |
| `/v2/installateur/clients?etat=creer-acces` | ✅ | ✅ | ✅ |
| `/v2/installateur/sites` | ✅ | ✅ | ✅ |
| `/v2/installateur/sites/nouveau?etape=3` | ✅ | ✅ | ✅ |
| `/v2/installateur/mise-en-service` | ✅ | ✅ | ✅ |
| `/v2/installateur/tickets` | ✅ | ✅ | ✅ |
| `/v2/installateur/planning` | ✅ | ✅ | ✅ |
| `/v2/installateur/energie` | ✅ | ✅ | ✅ |
| `/v2/installateur/rapports` | ✅ | ✅ | ✅ |
| `/v2/installateur/support?etat=creer-acces` | ✅ | ✅ | ✅ |
| `/v2/technicien` | ✅ | ✅ | ✅ |
| `/v2/technicien/alarmes` | ✅ | ✅ | ✅ |
| `/v2/technicien/planning` | ✅ | ✅ | ✅ |
| `/v2/technicien/sites` | ✅ | ✅ | ✅ |
| `/v2/technicien/plus` | ✅ | ✅ | ✅ |
| `/v2/technicien/plus?etat=organisation` | ✅ | ✅ | ✅ |
| `/v2/technicien/interventions/int-2041` | ✅ | ✅ | ✅ |
| `/v2/technicien/explorateur` | ✅ | ✅ | ✅ |
| `/v2/client` | ✅ | ✅ | ✅ |
| `/v2/client?lang=ar` | ✅ | ✅ | ✅ |
| `/v2/client/energie` | ✅ | ✅ | ✅ |
| `/v2/client/facture` | ✅ | ✅ | ✅ |
| `/v2/client/facture?etat=comparee` | ✅ | ✅ | ✅ |
| `/v2/client/facture?etat=report-en-attente` | ✅ | ✅ | ✅ |
| `/v2/client/facture?etat=lecture-seule` | ✅ | ✅ | ✅ |
| `/v2/client/facture?etat=vide` | ✅ | ✅ | ✅ |
| `/v2/client/facture?etat=chargement` | ✅ | ✅ | ✅ |
| `/v2/client/facture/report` | ✅ | ✅ | ✅ |
| `/v2/client/demandes` | ✅ | ✅ | ✅ |
| `/v2/client/maintenances` | ✅ | ✅ | ✅ |
| `/v2/client/alerte` | ✅ | ✅ | ✅ |
| `/v2/client/assistant` | ✅ | ✅ | ✅ |
| `/v2/client/compte` | ✅ | ✅ | ✅ |
| `/v2/admin/codes-alarme` | ✅ | ✅ | ✅ |
| `/v2/exploitant/codes-alarme` | ✅ | ✅ | ✅ |
| `/v2/admin/sites/nouveau` | ✅ | ✅ | ✅ |
| `/v2/exploitant/sites/nouveau` | ✅ | ✅ | ✅ |
| `/v2/installateur/codes-alarme` | ✅ | ✅ | ✅ |
| `/login` | ✅ | ✅ | ✅ |
| `/offline` | ✅ | ✅ | ✅ |
