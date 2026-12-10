# Décisions — flux opsupport (Exploitant, Installateur, Support)

## Exploitant
- Tableau de bord — KPI, liste « À surveiller », interventions, énergie, techniciens : dérivés du périmètre de la session, de `exTeam` et de `mesValidation` ; chaque KPI mène à la page correspondante. « MES à valider » compte les MES en attente hors extensions (la maquette ne précise pas la règle).
- Mon équipe — onglets Installateurs / Clients : inventés (la maquette ne montre que Techniciens) ; mêmes colonnes et même tri que Techniciens, `?onglet=` pour les atteindre.
- Mon équipe — « Inviter un technicien » : `?etat=inviter` ouvre la modale pré-remplie (h.mansouri@exemple.tn, compte existant), `?etat=inviter-vide` la rouvre vide. Un e-mail inconnu affiche « Nouveau compte » ; un e-mail déjà dans l’équipe bloque l’envoi.
- Mon équipe — « Sites à lui affecter » : `<select>` natif dont la première option affiche le résumé de la maquette (« Villa Hammamet, Maison Korba (2) ») ; choisir un site le coche/décoche (coche ✓), rouvrir pour en ajouter un autre.
- Validation MES — « Refuser » exige un commentaire (`#mes-comment`) ; « Valider » passe le site en service et le journalise ; un refus renvoie la carte de l’installateur dans « À corriger » avec la note. Le compteur « Validées ce mois » part d’une base mock (2) pour retrouver le « 3 » de la maquette après une validation.
- Contrôle des données — valeurs des KPI statiques par période (24 h / 7 j / 30 j) ; 24 h = blocs de 4 h ; 30 j contient des cellules « sans objet » pour un site pas encore en service ; une cellule manquante est hachurée, jamais « 0 ».
- Contrôle des données — « Vérifier » : bouton nommé exactement « Vérifier » (nom accessible identique à la maquette), contexte donné par `aria-describedby` sur le nom du site. Le tiroir « Vérification » est en lecture seule ; « Relancer » recalcule (Villa Hammamet reste « retard de plus de 30 min ») ; « Créer un ticket » renvoie vers la route Tickets d’un autre flux. `?site=<id>` ouvre le tiroir.
- Contrôle des données — chaînes CSS de la maquette (`repeating-linear-gradient(...)`) : non reprises comme texte, le hachurage est rendu par un style équivalent.

## Installateur
- Tableau de bord — « Mes sites » : ordre de la maquette (alertes, puis le site en MES), nouveaux sites créés en tête ; 6 sites maximum, « Tous mes sites → » pour le reste. Carte « Actions rapides » : fond dégradé sombre en style inline (le verre sombre du kit rendait le texte illisible).
- Mes clients — « Créer un accès client » : `?etat=creer-acces` = état de la maquette (e-mail invalide pré-rempli), `?etat=creer-acces-vide` = vide. Le champ e-mail est un `<label>` qui contient aussi son message d’erreur, comme dans la maquette. Si « Créer son site juste après » est coché, on enchaîne sur Créer un site avec le client choisi.
- Mes clients — « Voir » (fiche client en modale) et « Renvoyer » (toast) : actions non dessinées dans la maquette, ajoutées pour que chaque lien fonctionne.
- Créer un site — assistant en 5 étapes : seule l’étape 3 « Équipements » est dessinée ; les étapes 1, 2, 4, 5 (client/site, puissance/phase, passerelle, récapitulatif) sont inventées dans le même style. `?etape=3` reproduit l’écran de la maquette (client « Mounir Khelifi » proposé uniquement dans cette démo, compteur L3 sans numéro de série en erreur).
- Créer un site — champ « Phase » des compteurs : modifiable (comme dans la maquette), valeur par défaut « Phase N ». Les numéros de série d’exemple PZ-0311 / PZ-0312 sont des valeurs de champs, pas du texte : non comptés par la parité.
- Créer un site — à la validation : site ajouté au store (statut « En mise en service »), toast, retour à la liste des sites. La fiche du nouveau site n’est pas atteignable tant que les routes statiques ne la déclarent pas.
- Mise en service — « Planifier une MES » (`?etat=planifier`), checklist en tiroir (18 points en triphasé, 14 en monophasé), « Envoyer à l’exploitant » déplace la carte vers « À valider » et crée l’enregistrement visible dans Validation MES ; « Corriger et renvoyer » reprend les points refusés.
- Support Installateur — `?etat=creer-acces` ouvre le tiroir « Créer un accès client » (même composant que Mes clients, mêmes valeurs pré-remplies que la maquette) par-dessus la page Support ; aucun contrôle de la maquette ne l'ouvre autrement.

## Support (partagé, prop `role`)
- Une seule page : `admin`, `exploitant`, `installateur` = vue membre ; `super-admin` = vue niveau 2 (KPI, filtre, tableau, détail avec réponse, note interne et menu de statut).
- Liste de sites du formulaire : tirée du périmètre de la session (la maquette cite « Ferme Menzel Temime », « Atelier Nabeul », « Résidence Kélibia », qui n’existent pas dans le jeu de données) ; « Copie envoyée à » affiche l’e-mail de l’utilisateur courant (@exemple.tn) plutôt que celui de la maquette. Ce sont les seules chaînes « manquantes » de Support admin et exploitant.
- Boutons « Envoyer » des fils : jamais `disabled` (le champ vide est ignoré, `aria-disabled` + opacité réduite) pour rester conformes à la maquette.
- Support reste utilisable quand l’organisation est en lecture seule : contrôles non protégés par `write`.
- Assistant IA : modale ; réponses dans `<AiAnswer>`, « Parler à un humain » toujours visible, rappel « l’assistant n’agit pas à votre place ». Discussion avec un humain : modale de chat simulée (conseiller mock).
- « Créer une demande » escalade vers le niveau 2 : la demande apparaît dans la vue Super Admin avec la même référence.
- Le lien « Contacter STARK › » du bandeau (clé `common`) pointe vers `/v2/admin/organisation`, route d’un autre flux.

## Général
- Les données vivent dans des slices en mémoire : les passages de relais installateur → exploitant fonctionnent dans la SPA, un rechargement complet réinitialise.
- Aucun fichier du kit ni de la coquille n’a été modifié. `scripts/route-map.mjs` : ajout de `query` (états de la maquette) pour Mon équipe (`etat=inviter`), Mes clients (`etat=creer-acces`) et Créer un site (`etape=3`).
- PAGEERROR d’hydratation et « script tag » dans la console de toutes les pages : viennent de la coquille (cloche de notifications dont le libellé diffère serveur/client), pas de ces écrans.
