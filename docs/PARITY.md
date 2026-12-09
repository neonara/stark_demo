# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3100 — 2 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 11/14 éléments présents · 11/11 contrôles fonctionnels · 3 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Commun — Connexion · mobile 390 | `/login?etat=suspendu` | 5 | 3/5 | 3/3 | 0/0 | 0/0 | 3/11 | ❌ |
| Commun — Connexion | `/login?etat=erreur` | 9 | 8/9 | 8/8 | 0/0 | 0/0 | 1/46 | ❌ |

## Commun — Connexion · mobile 390

Route : `/login?etat=suspendu` — état : mobile 390 px

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| input · Adresse e-mail <sub>main[Connexion]</sub> | ✓ | ✓ | ok |
| input · Mot de passe <sub>main[Connexion]</sub> | ✓ | **MISSING** | — |
| checkbox · Rester connecté <sub>main[Connexion]</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · Se connecter <sub>main[Connexion]</sub> | ✓ | **MISSING** | — |
| link · Mot de passe oublié ? <sub>main[Connexion]</sub> | ✓ | ✓ | ok |

**Chaînes du design introuvables dans l’app (3/11) :**

- L'accès de votre entreprise est suspendu. Contactez STARK : support@stark.tn · +216 71 000 000.
- <!DOCTYPE html>
- Connexion mobile

## Commun — Connexion

Route : `/login?etat=erreur`

| Élément | Dans le design | Dans l’app | Fonctionne |
|---|---|---|---|
| button · Français <sub>section[Pilotez vos installations solaires en toute clar] › </sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| button · العربية <sub>section[Pilotez vos installations solaires en toute clar] › </sub> | ✓ | ✓ | ok |
| button · English <sub>section[Pilotez vos installations solaires en toute clar] › </sub> | ✓ | ✓ | ok |
| input · Adresse e-mail <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok |
| input · Mot de passe Afficher <sub>main[Connexion] › form</sub> | ✓ | **MISSING** | — |
| button · Afficher <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok |
| checkbox · Rester connecté <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok (no visible effect, as designed) |
| link · Mot de passe oublié ? <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok |
| link · Se connecter → <sub>main[Connexion] › form</sub> | ✓ | ✓ | ok (no visible effect, as designed) |

**Chaînes du design introuvables dans l’app (1/46) :**

- <!DOCTYPE html>
