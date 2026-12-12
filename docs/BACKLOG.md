# STARK — Planning et backlog

Mis à jour le 12/12/2026. État du dépôt : projet migré en TypeScript, 255 routes OK (FR/EN/AR), lint 0 erreur, RGPD-check et build OK.

## Fait

| Lot | Contenu | Preuve |
|---|---|---|
| Fondations | Coques bureau/mobile, kit UI, store de mocks, i18n FR/EN/AR (RTL), registre de routes, PWA (Serwist/Turbopack) | `README.md`, `scripts/pwa-check` |
| Conversion | 82 écrans du design, 6 rôles + connexion | `docs/INVENTORY.md`, `docs/PARITY.md` |
| Révision RGPD | Super Admin = fiches d'organisation seulement, « Accès refusé », journaux limités au personnel STARK, support niveau 2 sur transmission | `docs/DECISIONS.md` §2, `npm run rgpd` |
| Codes alarme | Page Admin client / Installateur (gestion), Exploitant (lecture) | `src/screens/alarmcodes` |
| Création de site | Formulaire unique, recherche client + création, invitation simulée | `src/screens/sites/NewSitePage` |
| Client final | « Signaler un problème » (alerte + Mes demandes) | `src/screens/client/ReportProblem` |
| Connexion | Carte à gauche, panneau de marque à droite (inversé en arabe), carte seule sur téléphone | `src/screens/login` |

## Backlog (par priorité)

| # | Tâche | Pourquoi | Effort |
|---|---|---|---|
| 1 | Ajouter « Parler à un humain » sur la page Alerte du client | Règle métier : toujours visible | S |
| 2 | Relancer `npm run parity` et `npm run screenshots` sur le code TypeScript, puis commit | Les rapports datent d'avant la migration | S |
| 3 | Relancer `npm run pwa` sur le build actuel (+ Lighthouse si installé) | Installabilité non revérifiée | S |
| 4 | Trier les 482 chaînes du design absentes de l'app (réel manque vs écart accepté) ; écrans les plus touchés : Installateur Sites (35), Accès Super Admin (33), Exploitant Sites (32), Admin Sites (26–27) | Parité « zéro perte » | M |
| 5 | État client `?etat=chargement` : afficher chargement et erreur ensemble comme le design (9 éléments) | Dernier écart de parité hors RGPD | S |
| 6 | Tester le doublon d'e-mail du popup « Nouveau client » pour Exploitant et Installateur (testé Admin seulement) | Couverture | S |
| 7 | Supprimer le code mort : clés `create.*` de `sites.json`, `createSite` de `src/mocks/sites.ts` | Hygiène | S |
| 8 | Confirmer l'hypothèse « support niveau 2 = tickets transmis par l'Admin client » | Décision produit en attente | S |
| 9 | Versionner `.github/workflows` et y faire tourner `npm run rgpd` | CI non committée | S |
| 10 | Pousser sur `neonara/stark_demo` | Non fait, attend validation | S |

## Idées (non demandées)

- Codes alarme : lien code → ticket, import CSV.
- Type « suppression » dans le journal d'audit (aujourd'hui journalisé comme « modification »).

Effort : S < ½ jour, M ≈ 1 jour.
