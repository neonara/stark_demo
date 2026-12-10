# STARK — Parité design ⇄ application

Généré par `scripts/parity.mjs` contre http://localhost:3218 — 1 écrans/états.

Colonnes : **Dans le design** (élément visible et nommé dans le rendu du design) · **Dans l’app** · **Fonctionne** (clic/saisie exécutés dans l’app ; l’effet du design — menu, modale, tiroir, toast, changement d’état — doit se reproduire ; liens résolus ; aucune erreur console).

**Total :** 40/40 éléments présents · 40/40 contrôles fonctionnels · 0 MISSING/BROKEN (éléments, tableaux, graphiques).

## Synthèse

| Écran / état | Route testée | Éléments | Dans l’app | Fonctionnent | Tableaux | Graphiques | Chaînes absentes | Statut |
|---|---|---|---|---|---|---|---|---|
| Installateur – Support | `/v2/installateur/support?etat=creer-acces` | 40 | 40/40 | 40/40 | 1/1 | 0/0 | 3/99 | ❌ |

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
