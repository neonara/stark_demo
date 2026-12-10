# STARK — Décisions de conversion

Chaque écart, choix ou action « évidente » prise là où le design ne tranchait pas est consigné ici. Aucune commande du design n'a été supprimée ou simplifiée : quand un écart existe, il est listé. La partie 1 regroupe les décisions transverses ; la partie 2 reprend, famille par famille, les décisions prises pendant la conversion des écrans.

## 1. Décisions transverses

### Périmètre et inventaire
- **82 fichiers au lieu de ~90.** L'export contient 82 fichiers HTML (6 rôles + Login). Les 82 écrans/états sont inventoriés dans `docs/INVENTORY.md` et tous convertis. Le « ~90 » du cahier des charges est une estimation ; aucun fichier n'a été écarté.
- **Inventaire en 3 couches** (statique, rendu Chromium, exploration par clics) : les états masqués (`sc-if`, menus, modales, tiroirs) sont donc comptés comme des éléments à reproduire.
- **Routes.** `/login` et `/v2/[role]/...` avec `generateStaticParams` + `dynamicParams = false` : toute route inconnue est un vrai 404. États du design joignables par `?etat=`, `?onglet=`, `?vue=`, `?lang=ar`, `?assistant=ouvert` et des liens profonds (`?modal=`, `?invitation=ouvert`, `?verification=ouvert`, `?q=`).

### PWA
- **Serwist :** `@serwist/turbopack` fonctionne avec Next 16.5 / Turbopack (route handler `src/app/serwist/[path]/route.js`). Le repli `@serwist/next` + `next build --webpack` n'a donc **pas** été nécessaire.
- Le service worker est désactivé en `next dev`, enregistré uniquement en production par `SwRegister`, avec capture des erreurs d'enregistrement (`@serwist/window` lève sinon « reading 'waiting' »).
- Mise en cache : pré-cache coque/polices/icônes, NetworkFirst pour les pages, **jamais** de cache pour `/api/` ni les données personnelles ; page `/offline` dans le style du design.
- Invite « Installer l'application » (Technicien et Client, téléphone) : `beforeinstallprompt` sur Android/Chrome, astuce « Partager → Sur l'écran d'accueil » sur iOS, masquée si déjà installée ou refusée.
- Lighthouse n'est pas installé dans l'environnement : l'installabilité est prouvée par `scripts/pwa-check.mjs` (Chromium CDP : `Page.getInstallabilityErrors`, service worker actif, manifeste, mode hors ligne).

### Coquille et en-tête
- **En-tête unifié.** Le design varie légèrement d'une page à l'autre (présence de la recherche, du bouton Assistant, etc.). L'application utilise un seul en-tête par rôle, qui contient l'union des contrôles du design ; la recherche n'existe que pour le Super Admin (→ `/v2/super-admin/organisations?q=`). Le bouton Assistant n'affiche son libellé qu'à partir de `2xl` (icône seule en dessous, avec `aria-label`).
- **Cloche de notifications :** la cible de chaque notification est validée contre la table de routes (pas de 404 au prefetch). Les compteurs du design diffèrent d'un rôle à l'autre (3 contre 5) : le compteur est calculé depuis les données.
- **Sélecteur de langue :** le lien vers les règles de langue n'apparaît que pour Admin / Super Admin.
- **Bandeau d'organisation** masqué pour l'Admin sur sa propre page « Organisation » (redondant).
- **Essai :** durée calculée en jours calendaires par rapport à la date figée du jeu de données (`NOW_ISO`) ; au-delà de 15 jours, lecture seule.
- **Lecture seule :** les contrôles d'écriture restent visibles, désactivés, avec l'info-bulle « Compte en lecture seule ». Seul le Super Admin change le statut d'une organisation, toujours avec un motif.

### Données et sécurité
- Toutes les données viennent de `src/mocks/` (store à tranches nommées, réinitialisable) ; aucune requête Influx/Flux dans le navigateur, aucun nom de base, de bucket ou de champ (`pzem_total`, `energy_cumul`, `power_w`) affiché, aucune zone de requête libre.
- **Adresses/URL de contact :** `support@stark.tn` du design est remplacé par un domaine d'exemple (`exemple.tn`) ; aucun lien externe réel n'est utilisé.
- **Excel / PDF :** « préparé par le serveur » → toast ; CSV réel (blob téléchargé) partout où le design propose un export.
- **Données manquantes jamais à zéro** : « — » avec explication ; un total avec une phase manquante exclut le site et le dit.
- **Facture STEG :** crédit = REPORT validé + injection ; net = max(import − crédit, 0) ; REPORT à transférer = max(crédit − import, 0) ; DT à 3 décimales ; fuseau Africa/Tunis. Tarifs : grille fictive « d'exemple » (aucun prix de plan, aucun paiement en ligne).
- **IA :** réponses toujours marquées « Généré par IA » + « À vérifier avant toute décision » ; « Parler à un humain » toujours visible ; l'IA ne déclenche aucune action technique ; le client peut refuser l'IA.

### Accessibilité et i18n
- 17 espaces de noms × fr/en/ar (`npm run i18n:check` : toutes les clés fr existent en en et ar). Arabe en `dir="rtl"`, flèches inversées, nombres et unités dans `<bdi>`, langue mémorisée.
- Motifs RTL : aides hors-écran en `clip` (`.sr-only-abs`) plutôt que `left:-9999px` ; conteneurs défilants en `relative`.
- Échelle d'opacité Tailwind 3.3 incomplète → valeurs arbitraires `/[.15]`.

### Écarts connus avec le design (non corrigés volontairement)
- **Client `?etat=chargement` :** le design montre en même temps l'état de chargement et l'état d'erreur ; l'application les enchaîne (squelette puis erreur). ~8 éléments comptés « absents » par l'outil de parité pour cette raison.
- **Menus « Exporter ▾ » :** le collecteur du design lit le texte du menu masqué (`textContent`) alors que l'app est lue en `innerText` ; les libellés sont identiques à l'écran.
- **Incohérences internes du design** (mêmes chiffres différents d'un rôle à l'autre, ex. Dar Kélibia 171 vs 137,2 kWh) : chaque écran reproduit son propre chiffre.
- Chaînes présentes seulement dans les données de démonstration du design (noms, numéros) : reprises dans les mocks, pas comparées comme « contrôles ».

### Outillage
- `distDir` configurable (`NEXT_DIST_DIR`) pour exécuter plusieurs serveurs de développement en parallèle ; les dossiers `.next-*` sont ignorés par git et ESLint.
- `docs/screens/` (captures design ⇄ app) est un livrable versionné.

## 2. Révision du cahier des charges (RGPD, codes alarme, création de site, client final, connexion)

Ces décisions remplacent celles du design là où elles se contredisent ; les écrans concernés sont listés ci-dessous et ne comptent plus dans la parité (`docs/PARITY.md` les signale).

### Connexion
- « caret » lu comme « card » : la carte de connexion est à gauche (côté début), le panneau de marque sombre (visuel solaire, titre, sélecteur de langue) de l'autre côté. En arabe les deux côtés s'inversent (ordre DOM, pas de CSS physique). Sur téléphone, seule la carte s'affiche (logo, formulaire, comptes de démonstration, sélecteur de langue en dessous).

### Super Admin et RGPD
- Le Super Admin (personnel STARK) ne voit une entreprise que comme une **fiche** : nom, statut, dates d'essai, contact, compteurs (sites, utilisateurs, appels IA sur 30 jours). Jamais ses utilisateurs, clients, sites, équipements, énergie, tickets, factures ni son historique de connexion.
- **Retirés de ses pages :** Énergie, Sources de mesure, Factures estimées, explorateur de données, mode expert (le commutateur disparaît de son en-tête), onglet « Codes défauts onduleurs » des référentiels (les codes appartiennent désormais à l'organisation, voir « Codes alarme »), onglets Utilisateurs et Sites de la fiche organisation, colonne « Production 30 j » de la liste, courbe de production et activités « site hors ligne » / « utilisateur invité » du tableau de bord, notifications « source hors ligne » et « factures à valider ». Le tableau de bord affiche à la place les appels IA ; la fiche organisation affiche « Les données de cette entreprise … ne sont pas accessibles à STARK ».
- **Choix de la facture :** la page « Factures estimées » du Super Admin agrégeait les factures de toutes les entreprises ; elle est retirée (la grille tarifaire STEG reste dans Référentiels).
- **Journal de la plateforme** (audit) : uniquement les actions du personnel STARK sur les fiches d'organisation. **Historique d'accès** : uniquement les connexions du personnel STARK (jeu de données remplacé ; plus de colonne ni de filtre « Organisation »).
- **Application dans le code :** (1) toute page entreprise demandée par le Super Admin (énergie, sources, sites, utilisateurs, tickets, factures, codes alarme…) affiche **« Accès refusé »** (`src/screens/AccessDenied.jsx`, garde dans `registry.js`) ; (2) `scripts/rgpd-check.mjs` (lancé avant chaque `npm run build` et par `npm run rgpd`) échoue si un écran Super Admin importe autre chose que les organisations, les compteurs de plateforme et les tarifs STEG, si une route/menu entreprise réapparaît pour ce rôle, ou si les journaux partagés listent autre chose que le personnel STARK ; (3) le périmètre de sites du Super Admin est vide.
- **Support niveau 2 :** ne reçoit que les demandes qu'un **Admin client choisit de transmettre** (case « Transmettre à STARK » du formulaire de support, décochée par défaut). Hypothèse à confirmer : les demandes de l'exploitant et de l'installateur restent suivies par leur Admin client (statut « En cours ») ; le contexte technique (site, onduleur, compteur) n'est plus joint automatiquement.

### Codes alarme, création de site, client final
#### Codes alarme
- Codes alarme — page ajoutée (absente du design) à la demande de la spec révisée : route `codes-alarme` pour Admin client, Installateur et Exploitant, composant unique `src/screens/alarmcodes/AlarmCodesPage.jsx` (prop `role`). Entrée de menu « Codes alarme » (icône cloche) avant « Support » ; clés `nav.<rôle>.alarmCodes` et `titles.alarmCodes` ajoutées à `common.json` (seule modification de ce fichier partagé).
- Périmètre — les codes appartiennent à l'organisation (`orgId`) : la liste est filtrée par l'organisation de la session (les trois rôles sont rattachés à Cap Bon Énergie dans les mocks). Les anciens « codes défauts onduleurs » de la plateforme sont repris comme données de départ de cette organisation (marques ramenées à Huawei / Kstar / Solax) ; le Super Admin n'y a plus accès.
- Droits — Admin client et Installateur : ajouter / modifier / supprimer (contrôles `write` : désactivés avec « Compte en lecture seule » si l'organisation est en lecture seule). Exploitant : liste seule, aucun contrôle d'écriture affiché, avis « lecture seule » en tête de page.
- Modèle — `{ id, orgId, brand, alarmType, manufacturerCode, severity, description, createdAt }`. Gravité : `critical | major | minor | info` (libellés Critique / Majeure / Mineure / Information, comme ailleurs dans l'app). « Type d'alarme » est un texte libre avec suggestions (types déjà utilisés dans l'organisation) car le modèle backend ne fixe pas de liste.
- Formulaire — modale (Esc, piège de focus) avec react-hook-form : Marque, Type d'alarme, Code constructeur, Gravité, Description (tous obligatoires, erreurs en français), boutons « Annuler » et « Ajouter » (« Enregistrer » en modification). Unicité (marque, code constructeur) par organisation, insensible à la casse : « Ce code existe déjà pour cette marque. »
- Liste — recherche, filtres Marque et Type d'alarme, pastilles Gravité avec compteurs, tuiles (total + une par marque), tableau triable et paginé (8 par page), menu « ⋯ » Modifier / Supprimer (confirmation avant suppression), export CSV réel (Excel = toast « préparé par le serveur »), états vides (aucun code / aucun résultat).
- Journal d'audit — création, modification et suppression inscrivent une entrée (types `creation` / `modification`) ; la suppression est une « modification » avec le détail « Code supprimé » (le journal n'a pas de type « suppression »).
- Hors périmètre — pas de lien code → ticket ni d'import CSV (non demandés). `scripts/route-map.mjs` ne connaît pas cette route (aucun écran de design correspondant) : elle n'est donc pas vérifiée par `npm run routes` ni par la parité.

#### Création de site et signalement client
- Créer un site (admin · exploitant · installateur) — UN seul formulaire : l'assistant en 5 étapes de l'installateur est déplacé dans `src/screens/sites/NewSitePage.jsx` (prop `role`) et enregistré en `admin|exploitant|installateur:sites/nouveau`. L'ancienne modale « Ajouter un site » de l'admin est supprimée : tous ses champs (nom, ville, kWc, raccordement, client) existent dans le formulaire ; `?modal=creer` redirige vers `sites/nouveau`. « + Ajouter un site » (admin, exploitant) et « + Créer un site » (installateur) sont des liens d'écriture (désactivés en lecture seule).
- Créer un site — exploitant : il devient l'exploitant du site (périmètre) ; admin : exploitant par défaut Med Trabelsi (affectation ensuite par « Affecter un exploitant ») ; installateur : `installerId` = lui. « Retour » mène à la liste des sites (au tableau de bord pour l'installateur, comme avant).
- Champ Client — champ de recherche (combobox Headless UI, clavier + rôles ARIA) sur ses propres clients : admin = clients de l'organisation ; exploitant = clients de ses sites + ceux qu'il crée ; installateur = sa liste de clients + clients de ses sites + ceux qu'il crée (`src/mocks/clients.js`, `clientDirectory`). Le lien du design « Créer un accès client » du texte d'aide ouvre maintenant la même popup que l'entrée « + Créer un nouveau client » en bas de la liste.
- Popup « Nouveau client » — nom, e-mail, téléphone facultatif (react-hook-form, erreurs en français). Le client est créé (tranche `people`, rôle client, bonne organisation, aussi visible dans « Clients » de l'installateur en accès « invité »), sélectionné aussitôt, l'invitation par e-mail est simulée (toast « Invitation envoyée à … ») et inscrite au journal d'audit (« Accès client créé »). Pas de notification in-app : l'invitation est un e-mail.
- E-mail déjà connu (insensible à la casse) — avis « Un client avec cet e-mail existe déjà. » + bouton « Sélectionner ce client » (aucun doublon créé). Si l'e-mail appartient à un compte hors du périmètre de l'utilisateur, le bouton n'est PAS proposé (on n'expose pas les clients d'une autre organisation) : message « adresse déjà utilisée par un autre compte ».
- Lien client ↔ site — à la création, `sites.clientId` + `people.siteIds` (le client « Famille Gharbi » etc. issus de la liste de l'installateur reçoivent une fiche `people` à cette occasion) ; le nom du client reste copié dans `sites.client` (modèle existant).
- Client final — « Signaler un problème » : lu comme un NOUVEAU bouton de la page Alerte (`client/alerte`) ; il est aussi proposé sous « + Nouvelle demande » dans « Mes demandes ». Feuille : installation, type (Pas de production · Production faible · Coupure / onduleur en défaut · Facture / compteur · Autre), description (obligatoire, 10 caractères mini), photo facultative (image ≤ 5 Mo, aperçu, retrait ; gardée en data-URL dans le store). Crée une demande de type alerte « Nouvelle » en tête de « Mes demandes » (la photo y est affichée) ; l'installation choisie devient l'installation active pour que la demande soit visible. L'IA n'exécute aucune action. Contrôle d'écriture (désactivé en lecture seule).
- Kit (correctif additif) — `Modal tone="dark"` : `bg-white` et `bg-navy-3` s'annulaient selon l'ordre du CSS, le texte blanc se retrouvait sur fond blanc (modale « Nouvelle demande » incluse) ; la classe de fond dépend maintenant du ton.

## 3. Décisions par famille d'écrans

### Super Admin

- Organisations / Dashboard — Changement de statut : un seul flux (`changeOrgStatus`, modale OrgFlow) pour prolonger, activer, passer en lecture seule, suspendre, réactiver ; motif obligatoire ≥ 10 caractères, réservé au Super Admin ; met à jour la tranche `orgs` du noyau (pilote le mode lecture seule des autres rôles), journalise `orgStatusLog` et l’audit.
- Organisations — Jeu de données : 28 organisations (6 essai, 18 actif, 3 lecture seule, 1 suspendu) pour coller aux compteurs du design ; les incohérences du design (Sahel, Tozeur, domaine e-mail admin, horodatages futurs « 21:30 ») sont alignées sur l’horloge fixe lun. 07/12/2026 14:47.
- Organisations — Liste : tri par défaut sur la fin d’essai ; `?statut=` ouvre l’onglet correspondant ; export CSV et taille de page ajoutés ; nom d’organisation limité à 200 px (retour à la ligne) pour que le tableau tienne à 1440 px.
- Création d’organisation — Formulaire : l’exemple pré-rempli (matricule fiscal volontairement invalide, comme le design) est affiché sauf `?etat=vide` ; création → statut essai + redirection vers la fiche ; aucun prix, plan ni paiement.
- Fiche organisation — `?etat=motif` : ouvre la modale « Prolonger » avec 4 jours et motif « Attente » pour montrer l’erreur de motif trop court ; organisation inconnue → 404 commun.
- Sources de mesure — Vérifier : diagnostic simulé selon l’état (hors ligne / en retard / non rattachée / OK), panneau + toast ; ligne « Connexion… ✓ · Lecture… ✕ » conservée telle que dans le design ; jeu de 214 sites généré de façon déterministe (KPI 631/642, 13, 11, 4).
- Référentiels / Codes défauts — Éditeur : placé sous le tableau (le tableau à 9 colonnes ne tient pas à côté à 1440 px) avec défilement vers l’éditeur à la sélection ; règle « code critique ⇒ fermeture client impossible » ; import CSV (; ou ,) validé ; doublon code+marque refusé.
- Référentiels / Tarifs STEG — Valeurs : placeholders du design conservés ([PRIX n], [MONTANT], [TAUX], [RÈGLE]) car tarifs réglementaires ; une grille en vigueur ou archivée ne se modifie pas, elle se duplique ; simulateur via `estimateBill`.
- IA / Configuration — Interrupteur général : le couper demande un motif (modale) ; garde-fous affichés non modifiables ; données manquantes affichées « — », jamais 0.
- IA / Sous-traitants — Formulaire : placé sous le tableau (8 colonnes) ; transfert hors Tunisie ⇒ garanties obligatoires ; « Retirer » demande un motif et la ligne reste dans l’historique ; accord = PDF uniquement ; noms entre crochets conservés comme dans le design.
- Toutes pages — i18n : namespace `sa` (fr/en/ar, pluriels arabes complets), propriétés CSS logiques, aucun fichier du kit ni de la coquille modifié.
- Dashboard — « Gérer ▾ » : lien vers la fiche organisation (comme le design) au lieu d’un menu ; les actions de statut restent dans la liste des organisations et la fiche.
- Organisations (toutes pages de formulaire) — Libellés : le `<label>` porte libellé, astérisque et aide/erreur (nom accessible identique au design) ; composant local `SaField` (shared.jsx) au lieu de `Field` du kit, les `select` gardent leur libellé à part.
- Organisations — Colonne « Actions » visible et menu « ⋯ » par ligne ; ids de fiche énumérés dans `src/mocks/saOrgIds.js` (route-table) : les 28 organisations ont une fiche.
- Fiche organisation — Admin de Cap Bon : e-mail s.ferchichi@capbon-energie.tn (cohérent avec le noyau) et « Usage IA : Non activé » comme dans le design, alors que le tableau « Par organisation » de la configuration IA montre Cap Bon autorisée (incohérence du design conservée).
- Fiche organisation / Créer / Codes défauts — Valeurs saisies (« Attente », « Contact obtenu au salon ENR Tunis. », étapes du guide) : chaînes du design affichées dans des champs de saisie ; `?etat=motif` pré-remplit le motif ; la parité ne lit pas les valeurs de champs, écart accepté. Fils d’Ariane, titres « Super Admin – … », recherche d’en-tête et indicateur de tri « Essai ↑ » : propriété de la coquille / du kit.

### Admin et journaux (audit, accès, utilisateurs, langues…)

- admin:utilisateurs — Actions de ligne : liens texte inline comme le design (Désactiver / Réactiver / Renvoyer), plus « Retirer » (absent du design, nécessaire pour le cycle de vie) ; Désactiver et Retirer passent par une modale de confirmation, toutes écrivent dans le journal d'audit (`#statut`). Le nom de l'utilisateur est en `title` (pas d'aria-label) pour garder le libellé visible identique au design.
- admin:utilisateurs — Ligne du compte connecté : le « — » est un bouton qui explique par toast qu'on ne peut pas modifier son propre accès (le design le montre comme lien inerte).
- admin:utilisateurs — Tiroir d'invitation : react-hook-form (e-mail obligatoire + format, rôle, rattachement dépendant du rôle) ; `?invitation=ouvert` ouvre l'état du design (k.jebali@exemple.tn, technicien) avec l'avis « ce technicien travaille déjà pour une autre entreprise ». Cet avis n'apparaît que si l'e-mail est connu ailleurs (jamais affiché à tort) ; doublon d'e-mail = toast d'erreur.
- admin:utilisateurs — Pagination 8 par page sur 12 utilisateurs (le design montre « 1–8 sur 12 »).
- admin:ia — Les bascules d'accès sont des contrôles d'écriture (désactivés en lecture seule avec info-bulle) ; les bascules par rôle sont désactivées quand l'assistant est coupé ; les règles imposées par STARK sont des bascules figées. Chaque changement = toast + entrée d'audit (`#parametre`, ex. « Installateurs : activé → désactivé »). Le tiroir « conversations récentes » est une invention (le design n'a que le bouton) : réponses affichées avec « Généré par IA » / « À vérifier avant toute décision ».
- admin:organisation — Bandeau selon le statut : essai (J-n, « demain », « aujourd'hui »), lecture seule (forcée par `readOnly` / `?etat=lecture-seule`), actif, suspendu. Aucune commande de changement de statut (seul le Super Admin le modifie) ; le bouton « + Ajouter un site » de l'exemple est désactivé avec info-bulle.
- admin:/ — Courbe jour/semaine/mois/année/personnalisé avec recharts (le design est un SVG à la main) ; données semaine/mois/année/plage générées de façon déterministe ; ligne « maintenant » à 14:45. Le bouton flottant « Ouvrir l'assistant » n'est pas rendu ici (AssistantDrawer appartient au flux sites) ; la carte IA pointe vers `/v2/admin/sites?assistant=ouvert`.
- admin:langues — Page de spécification rendue vivante : le sélecteur change réellement la langue (toast), l'aperçu arabe est un vrai bloc `dir="rtl" lang="ar"` dont les libellés viennent de i18n (`lng:'ar'`), graphique et unités restent en LTR.
- admin:mode-expert — Page de spécification vivante : bascules violettes, première activation qui écrit `prefs.expert` et mène à l'explorateur, formulaire de retour avec message de remerciement. L'exemple de retour est la valeur initiale de la zone de texte (comme le design).
- accès (SA / admin / exploitant) — Composant partagé `{role}` : DataTable triable/paginée, filtres, vrai CSV, Excel/PDF = toast « préparé par le serveur ». Les lignes du design sont datées après le « maintenant » figé (07/12/2026 14:47) : les périodes sont donc calculées à partir de la ligne la plus récente. Lignes plus anciennes générées de façon déterministe (le design affiche « 523 » en dur ; l'app affiche le vrai nombre de lignes).
- audit (SA / admin) — Mêmes principes ; le journal fusionne en tête les entrées réelles de `logAudit()` (action `#type`, pastille « Nouveau », triées en premier) : un export CSV ou une invitation y apparaît immédiatement. Super Admin : la période par défaut « 7 jours » montre toutes les lignes du design tant que l'utilisateur n'a pas choisi une période (sinon la page serait vide à cause de la date figée). Panneau « Détail de l'action » sur sélection de ligne.
- Kit (additif) — `DataTable` : prop optionnelle `rowClassName(row)` (surbrillance de la ligne sélectionnée). `Chips` et `Field` : une vraie espace entre le libellé et le compteur / l'astérisque (rendu quasi identique, texte accessible = « Tous 12 », « Adresse e-mail * » comme le design).
- Écarts non corrigeables ici — (1) éléments « Exporter ▾ » menu : le collecteur lit le menu masqué du design en textContent (« XLSXExcel (.xlsx)… ») et le menu visible de l'app en innerText (« XLSX Excel (.xlsx)… ») : faux MISSING commun à tous les flux. (2) « Ouvrir l'assistant » (bouton flottant) : AssistantDrawer. (3) Fil d'Ariane SA « Traçabilité › … » et libellés de notifications : coque. (4) Pied « 1–6 sur 523 / 1 248 » : chiffres en dur du design, remplacés par le vrai décompte.

### Sites (rôles partagés)

- Sites liste — « + Ajouter un site » (admin) : le design pointe vers « # » ; ouvre une modale « Ajouter un site » (mêmes champs que « Modifier le site ») qui crée le site « En mise en service » dans le store.
- Sites liste — « Demander une intervention » (installateur) : le design réutilise la liste d’exploitants et le bouton « Affecter » ; texte conservé, l’action enregistre une demande d’intervention (tranche siteOps) et un toast.
- Sites liste — Affecter un exploitant : écrit `exploitantId` du site dans la tranche `sites` (Ines Gharsalli / Sahel Maintenance ne sont pas dans PEOPLE : ids `u-ines`, `ext-sahel-maintenance`) ; le site sort du périmètre de l’exploitant précédent. Compteurs « sites suivis » calculés (Med = 7, pas 5 comme le design).
- Sites liste — Désactiver : motif choisi (3 valeurs), statut `disabled` conservé dans la liste ; « Réactiver le site » remplace l’entrée dans le menu pour un site désactivé.
- Sites liste — états `?etat=vide|chargement|erreur` ajoutés (absents des routes du design) ; Dar Kélibia affiche « Estimées » (design) via l’extension de données, sans toucher à data.js (sauf ci-dessous).
- Carte — les positions de repères du design étaient cassées (opérateur virgule JS) ; positions intentionnelles rétablies. Zoom +/− réel, pas de tuiles ni d’URL.
- Fiche site — le design ne montre que l’onglet Aperçu ; onglets Équipements, Sources de mesure, Photos et documents, Historique MES construits (tableaux triables + export CSV, aperçu de fichier, frise MES). `?onglet=` et `?verification=ouvert` (tiroir ouvert, comme le design).
- Fiche site — « Créer un ticket » ouvre `/v2/<rôle>/tickets?site=<id>` (le flux tickets décide de l’accueil du paramètre) ; « Client lié » n’est un lien que pour l’installateur (→ Mes clients) ; « Itinéraire » = toast (pas de fournisseur de carte).
- Fiche site — courbe du jour : bandes grisées « Données manquantes » via la propriété additive `bands` de TimeChart ; totaux exclus des trous et mention explicite.
- Technicien Sites — pas de route `technicien:sites/:id` : « Fiche du site » ouvre une fiche résumé (modale) ; badge « Intervention hh:mm » / « MES jj/mm » issus de l’extension ; Karim ajouté aux techniciens de Kiosque Soliman dans data.js (le design l’affiche dans sa liste) ; en-tête réutilise TechHeader du flux technicien.
- Assistant — réponses prédéfinies par intention ; mots techniques (flux, bucket, pzem_…) refusés et masqués ; refus de l’IA (« Je ne souhaite pas utiliser l’assistant ») et réactivation ; « Prévenir l’exploitant » est une action de l’utilisateur (toast + audit), pas de l’IA.
- Parity pass: accessible names now equal the design's (no per-row « — Site » suffix on « Vérifier » / « Itinéraire » / « Fiche du site »; fiche tabs read « Équipements (4) »; the assistant input reads « Votre question➤ »). Zoom-out/zoom-in buttons use `aria-disabled` (never `disabled`) at their limits, like the design where they stay enabled and simply clamp. « Envoyer » is likewise aria-disabled while the draft is empty.
- DataTable got an optional `actionsHeader` prop (kit, additive): the sites lists label the hidden actions column « Actions » as in the design (default stays « Ouvrir »).
- `?modal=modifier|affecter|desactiver|creer` on the Sites list opens that dialog on first load (Maison Korba), so the dialog texts (« Désactiver le site ? », « Motif », « Sahel Maintenance », « Sous-traitant · contrat jusqu’au 31/12/2026 », « Les équipements et compteurs se modifient depuis la fiche du site… ») can be visited by the parity script through a route-map entry. They are NOT reachable otherwise because the script never clicks inside a row menu.
- Not fixable from the sites stream (parity-script / kit artefacts): menu-item and menu strings that the design concatenates without spaces (innerText of an OPEN menu inserts line breaks; the design was read while closed), the kit AiAnswer wording (« ✦ Généré par IA », « À vérifier avant toute décision. » with a period), and the fiche verification-drawer variants for sources in good health, which appear on sites other than Villa Hammamet.
- Technician sites: Karim's perimeter holds 5 of the 7 org sites in the shared mocks (the design shows 4 cards and « 3 autres sites »); the footer is computed (« 2 autres sites ») rather than hard-coded, so it stays consistent with the data the other streams use (exploitant team table: Karim, 5 sites).

### Tickets et planning (rôles partagés)

- Tickets (tous rôles) — jeu de données : le design se contredit d'un rôle à l'autre (1043 « Non affecté » chez l'exploitant, « En cours / Rami Jlassi » chez l'admin ; TK-2026-1031 = Dar Kélibia chez l'exploitant, Kiosque Soliman chez l'admin). Un seul jeu d'exemples (union) alimente tous les écrans ; les compteurs (KPI, onglets) sont CALCULÉS, pas figés ; le ticket « Mise en service à terminer » devient TK-2026-1033.
- Tickets — KPI « Non affectés » : calculé (design : 2 contre 1 dans l'onglet) ; « Résolus ce mois » = 30 derniers jours ; délai moyen calculé.
- Tickets — « (garantie ?) » n'est affiché que pour l'installateur (comme dans son design).
- Tickets — « Ouvrir › » (admin/installateur) ouvre un tiroir de détail (chronologie, commentaires, clôture) ; l'exploitant a le panneau d'affectation à droite. Installateur : commentaire seulement (pas de clôture). Admin : commentaire + clôture ; exploitant : affecter/réaffecter, mettre en attente, clôturer. Toute clôture/affectation est inscrite au journal d'audit.
- Tickets — formulaires « Signaler un problème » / « Ouvrir un ticket » / « Clôturer » : non dessinés dans le design ; champs et erreurs français ajoutés (site, sévérité, objet ≥ 5 c., description ≥ 10 c., résolution obligatoire).
- Tickets exploitant — liste d'affectation : technicien présélectionné = premier de la liste (comme le design) ; Rami Jlassi ajouté comme 3e technicien assignable car il apparaît chez l'admin.
- Interventions — onglet « À venir » = planifiées + à planifier (3), « En cours » = en route (1) : le design montre 4 lignes sous « À venir (3) » ; on suit le décompte. Le panneau de droite montre le rapport de la dernière intervention terminée (INT-2026-0318) par défaut ; cliquer une ligne affiche son détail.
- Interventions — menu « ⋯ » (exploitant) ajouté pour planifier / replanifier (date, plage, technicien) : absent du design mais nécessaire pour « les planifier ».
- Planning — le jour entouré « Mar 08 » du design est traité comme jour sélectionné (défaut) ; cliquer un jour le sélectionne ; « Aujourd'hui » revient à lundi 07.
- Planning exploitant — glisser une demande « À planifier » sur un jour ouvre la modale (date, heure, technicien) ; alternative clavier : menu « ⋯ » de la ligne (« Planifier… »). Annuler un créneau : exploitant (tous) et installateur (ses MES).
- Planning installateur — « Planifier une MES » crée une MES « À valider par l'exploitant » ; « Résidence Kélibia » (hors périmètre) est conservée comme cible du design.
- Planning/agenda technicien — l'agenda de Karim (design) est distinct du planning des bureaux (autre jeu de dates dans le design) ; les pastilles de jour filtrent la liste (re-cliquer = semaine complète). « Déclarer une indisponibilité » ajoute une entrée « Indisponible ».
- Alarmes technicien — périmètre : tickets actifs non « info » des sites du technicien + tickets qui lui sont affectés (1038 Grombalia lui est affecté bien que le site soit à Sami). 1042/1043 sont « Non affectée » (le design les montre « Affectée à vous », état postérieur à l'affectation par l'exploitant). Carte → feuille (Prendre en charge, Mettre en attente, Ouvrir l'intervention).
- Intervention technicien (int-2041…2043) — alignées sur les tâches du technicien (stream technicien) ; int-2041 reste « En cours » avec le ticket 1042 « Non affecté » côté bureau (états du design incompatibles) ; la clôture ferme le ticket et ajoute une intervention terminée avec rapport. Le bouton « Clôturer » reste désactivé tant que checklist (6/6) et photos (≥ 3) ne sont pas complètes ; compte rendu obligatoire. La barre fixe recouvre les onglets du bas (z-50) : pas de changement de la coquille.
- Rapports — « Télécharger » : CSV réel (cellule vide pour une mesure manquante), PDF/Excel → toast « préparé par le serveur » ; chaque téléchargement est audité. Menu « ⋯ » ajouté aux envois automatiques (suspendre/reprendre/supprimer) ; export de mesures impossible en PDF (erreur française).
- Rapports — champ « Sites » : « Tous mes sites (n) » = périmètre de la session ; « Période » propose 3 mois (le design n'en montre qu'un).
- Mise en page — la colonne de formulaire Rapports n'étire pas les champs (artefact de grille du design).

#### Parity pass (work)
- Exploitant tickets: no KPI card selected by default = all open tickets (the design list shows all five); a card filters, a second click clears it.
- Technicien alarmes: a new/assigned ticket on one of his sites reads « Affectée à vous »; cards are links (`<a>`) that open the sheet.
- Accessible names aligned with the design: « Télécharger », « Ouvrir ›», « Moins » / « Plus » (no extra aria-label text); Reports Type/Sites/Période labels carry no « * ».
- Dev server note: after editing locale JSON, run `npm run locales` AND restart the dev server (the server-side i18n singleton does not hot-reload, hydration mismatch otherwise).

### Énergie (rôles partagés)

- Énergie (admin/exploitant/installateur) — graphiques : composants recharts propres à la famille (`src/screens/energy/charts.jsx`) au lieu de `TimeChart` : le design exige deux piles côte à côte (production / consommation), hachures « Incomplet » / « Données manquantes », double axe, zoom. Mêmes règles que le kit : `null` = trou, jamais 0 ; couleurs fixes de `SERIES`.
- Énergie — données du design incohérentes entre écrans (Dar Kélibia : 171 kWh côté admin, 137,2 kWh côté client ; Villa Hammamet : 148 kWh côté admin, 206,1 kWh côté Super Admin) : chaque écran reproduit SON design via un « profil » de données (`org` / `sa` / `client`) dans `src/mocks/energy-data.js`.
- Énergie — Total avec une phase manquante : le site est exclu du total du jour (le jour est « Incomplet »), les vues par phase affichent les phases mesurées. Ainsi 1 459 kWh = somme des sites du tableau et le 03/12 est hachuré comme dans le design.
- Énergie — « Facture estimée » (Super Admin P2, client) : au lieu d’un graphique en kWh sans sens, une note + lien vers la page des factures estimées. « Qualité des données » : barres « % de mesures reçues » (jour sans mesure = trou hachuré, jour estimé = pointillés).
- Énergie — filtre Équipement (Super Admin) : Onduleur = production seule ; Compteur = consommation, injection, complément STEG ; le reste devient trou (jamais 0).
- Énergie — Organisations Djerba / Sahel sans site dans les données : état vide « Aucun site dans ce périmètre ».
- Énergie — menu Exporter du design Super Admin affiché ouvert dans la maquette : ici un vrai menu (CSV réel, Excel/PDF = toast), audité.
- Énergie — pas de temps des rôles : Jour / Semaine ; périodes : 3 semaines + novembre + décembre en cours (le design ne montrait qu’une option par liste).
- Client — « Mon énergie » : barres en `div` (comme le design) avec contour pointillé pour les jours estimés ; boutons ≥ 44 px ; bouton Assistant → `/v2/client/assistant`.
- Explorateur — libellés « ONDULEUR · GROWATT » / « COMPTEUR · PZEM » conservés tels que dans le design (marques d’équipement, pas des noms de champ) ; aucun nom de base/bucket/champ, pas de zone de requête, pas de client Influx/Flux : le modèle ne connaît que des identifiants conviviaux (`acPower`, `voltage`…).
- Explorateur — la fenêtre « 24 h » se termine à 21:15 comme dans le design ; Villa Hammamet n’a rien envoyé après 11:15 : toute la fin de fenêtre est hachurée et comptée dans « Manquants » (les sites en ligne n’ont pas de hachure pour le futur).
- Explorateur — limites 6 courbes / 2 unités appliquées : les cases qui dépasseraient sont désactivées avec une infobulle. Phase « Total » exclusive des phases 1-3 ; sites monophasés : phases 2-3 désactivées.
- Explorateur — « Enregistrer la vue » est un contrôle d’écriture (`write`) ; « Mes vues » charge/applique une vue ; « Copier le lien » copie l’URL + toast ; Exporter : CSV réel (valeurs manquantes = cellules vides).
- Explorateur admin — l’ouverture de la page active le mode expert (le design affiche l’interrupteur activé).
- Explorateur technicien — la feuille « Construire la vue » est ouverte par défaut (design) ; fermer = `?vue=resultat`. Ajout d’une section « Période » (Dernière heure / 24 h / 7 jours) et des 9 mesures (le design n’en montrait que 3).
- Toutes les pages énergie — `?etat=vide|chargement|erreur` gérés ; `lecture-seule` via la session.

### Factures estimées et REPORT

- Factures estimées (admin / exploitant / super-admin) — grille tarifaire : le design affiche des tranches, redevance, taxe et TVA « d'exemple » (grille fictive EX-2026.1, `src/mocks/billGrid.js`). Reproduit tel quel ; seul le calcul crédit / net / REPORT passe par `estimateBill()`, la grille ne sert qu'à valoriser l'énergie nette. Aucun prix d'abonnement, plan ni paiement en ligne.
- Factures estimées — exports : le design n'a aucun bouton d'export sur ces pages, aucun n'a été ajouté.
- Factures estimées — tiroir : ouvert par clic sur une ligne (bouton « Ouvrir l'estimation de … » dans la 1re cellule pour le clavier) ou par `?estimation=<id>` (le design est rendu avec un tiroir ouvert : kel-11 en admin, ham-11 en exploitant, aucun en super-admin). Le tiroir utilise le kit `Drawer` (arrondi, 640 px) au lieu du panneau plein-hauteur du design.
- Factures estimées — « Lecture seule » dans l'en-tête du tiroir : libellé statique du design conservé (les montants ne sont pas modifiables) ; les boutons d'écriture sont `write` (désactivés + « Compte en lecture seule » en organisation en lecture seule).
- Factures estimées — validation impossible : bouton `aria-disabled` (focusable) avec infobulle au survol/focus + phrase sous les boutons ; un clic affiche un toast d'erreur. Le rejet reste possible (design : « Rejeter » actif).
- Factures estimées — rejet : motif obligatoire (« Écrivez le motif du rejet. »), l'estimation reste « Calcul provisoire » avec la mention « Rejetée par … : « motif » » (comme la ligne nab-09 du design) ; journalisé dans l'audit. Valider/rejeter un REPORT : idem (motif de refus envoyé au client).
- REPORT — le REPORT compté dans le crédit d'une estimation est le REPORT VALIDÉ (dernière version) de la facture précédant la période ; un REPORT en attente ou refusé ne compte jamais. Valider la version 2 (61 kWh) fait donc passer le crédit de la période 01/11–31/12 de 209 à 212 kWh et recalcule le montant.
- Exploitant — « + Saisir un REPORT pour le client » : le design n'a pas de formulaire ; modale (valeur, période, motif obligatoire), REPORT validé immédiatement, affiché au client comme « Saisi par l'exploitant » avec le motif.
- Client facture — état par défaut : le REPORT en attente (version 2) existe dans les données (vu par l'admin) mais n'est affiché côté client que pour `?etat=report-en-attente` ou s'il a été créé pendant la session (le design par défaut ne montre pas de version en attente).
- Client facture — « aujourd'hui » : les écrans de facture sont figés sur le 08/12/2026 (jour du calcul dans le design, `BILL_DAY`), alors que l'horloge globale est le 07/12 ; sert à « Correction envoyée aujourd'hui à 20:31 » et « Période en cours · calcul au 08/12/2026 ».
- Client facture — écart réel/estimation : le pourcentage du design (+4,7 %) est calculé par rapport à la facture réelle (1,346 / 28,410) ; reproduit tel quel.
- Client facture — `?etat=chargement` : squelette puis erreur (EST-503) après ~1,6 s, « Réessayer » recharge puis affiche les données ; `?etat=erreur` affiche l'erreur directement. `?etat=vide` : première fois (site « Maison Sidi Bou Saïd » du design).
- Client facture — comparaison : « Enregistrer et comparer » enregistre le montant (validation : obligatoire, nombre, > 0) et passe l'estimation en « Comparée à la facture réelle » ; impossible si des mesures manquent. Justificatif : photo/PDF/vidéo, 50 Mo max.
- Client REPORT — le formulaire s'ouvre comme dans le design (valeur 77, début 01/11/2026, justificatif d'exemple, fin vide avec l'erreur « Ce champ est obligatoire. » affichée d'emblée). `?corriger=<id>` préremplit la période d'un REPORT existant : la correction crée une nouvelle version, l'ancienne reste visible.
- Client — bulle assistant : le design la place sur chaque écran client ; rendue localement dans `ClientBill` (sticky au-dessus des onglets), à retirer si la coquille la fournit un jour.
- Registre — `src/screens/bills/index.js` importe directement les composants `'use client'` (pas `next/dynamic`) : la page serveur ne peut pas passer une fonction de chargement à `<ScreenHost>` (erreur « Functions cannot be passed directly to Client Components »). À signaler aux autres flux qui utiliseraient `dynamic()`.
- DataTable (kit, additive): optional prop `rowLabel(row)` gives clickable rows tabIndex 0, an aria-label and Enter/Space activation. Client app: period arrows use aria-disabled (not disabled) at the range ends; in read-only accounts the real-invoice amount input is readOnly (not disabled) and submit is ignored.

### Applications téléphone : Client et Technicien


- Shell — page `/v2/[role]/[[...slug]]` : un composant d'écran (`next/dynamic`) ne peut pas être passé en prop d'un composant client (erreur 500 « Functions cannot be passed… ») ; la page serveur rend désormais `<Screen role params />` directement et garde `ScreenHost` pour le repli « placeholder ». Changement minimal et rétrocompatible.
- Client — Accueil — sélecteur « Dar Kélibia · 2 installations ▾ » : menu déroulant de deux installations fictives (Dar Kélibia, Atelier Kélibia) avec chiffres propres ; le choix est conservé dans la tranche `client` et filtre accueil, entretiens et demandes. Le périmètre de session (1 site) n'est pas modifié.
- Client — Accueil — cloche : réutilise `NotificationBell tone="dark"` du shell (libellé « Notifications, 1 non lue » au lieu de « 1 nouvelle »).
- Client — Accueil — montants/valeurs : issus de `mocks/client.js` (62 % = direct / (direct + acheté)), pas de `estimateBill` (la facture est gérée par le flux « bills »).
- Client — FAB assistant : masqué quand le client a refusé l'IA (Compte) ; la page Assistant reste accessible avec « Parler à un humain » et un message d'explication.
- Client — Assistant : réponses pré-écrites par mots-clés (jamais d'action technique ; une demande d'action reçoit une réponse « je ne peux pas agir »). Chaque réponse est dans `<AiAnswer>` ; « Parler à un humain » crée une demande traitée par des personnes et reste visible en permanence.
- Client — Alerte — « Problème résolu » / « J'ai besoin d'un technicien » : contrôles d'écriture (désactivés en lecture seule). Résolu clôture la demande TK-2026-1044 (elle passe dans « Demandes précédentes ») ; technicien demandé marque la demande. Pour une alerte critique le bouton « Problème résolu » est masqué (logique prête, pas de variante dans le design).
- Client — Alerte — guide IA : enveloppé dans `<AiAnswer>` (badge « Généré par IA » en tête de carte, phrase « Ne touchez jamais aux câbles… » avant « À vérifier avant toute décision »). Masqué si l'IA est refusée.
- Client — Maintenances — « Ajouter à mon agenda » : télécharge un vrai fichier .ics. « Changer la date » : modale (date ≥ demain) qui met à jour la date. « Rapport » : modale de résumé + téléchargement texte.
- Client — Demandes — « + Nouvelle demande » : formulaire (sujet + message ≥ 10 caractères) qui crée TK-2026-10xx visible aussitôt ; les demandes précédentes ouvrent une modale avec leur chronologie.
- Client — Compte — consentements : le refus de l'IA, l'export de données et la déconnexion restent actifs même en lecture seule (droits du client) ; les préférences de notification, infos, mot de passe sont des contrôles d'écriture. Refus de l'IA et export sont audités (`logAudit`).
- Client — Compte — « Télécharger mes données » : JSON réel selon les cases cochées (mesures, demandes, compte). « En savoir plus sur l'IA et mes données » : modale explicative avec le même interrupteur de consentement.
- Client — Compte — e-mail « toumi.r@exemple.tn » et « 2 installations » : texte du design conservé (différent de l'e-mail de `PEOPLE`).
- Technicien — Mes tâches — les tâches sont filtrées par organisation active ET par périmètre (sites du technicien) ; compteurs d'en-tête calculés. « Démarrer l'intervention » passe la tâche « en cours » et ouvre `/v2/technicien/interventions/:id` (écran d'un autre flux). « Itinéraire » : toast (pas d'URL de carte réelle).
- Technicien — Changer d'organisation — `?etat=organisation` (aussi via la pastille d'organisation de l'en-tête et la ligne « Mon organisation ») : choisir une organisation met à jour `orgId` de Karim dans la tranche `people` → la session (org, périmètre), les tâches, l'en-tête et le sélecteur changent. « Accepter » ajoute Sahel Solaire Services à ses organisations, « Refuser » supprime l'invitation. Ajout d'un lien « Retour à Plus » (absent du design).
- Technicien — Plus — lignes « Interventions terminées », « Mes disponibilités » (ajout/suppression d'absences), « Documents techniques » (téléchargement fictif), « Notifications », « Langue », « Mode hors ligne » (interrupteur), « Assistant IA » (chat dans une modale), « Parler à un humain » (toast), « Confidentialité », profil (modale + changement de mot de passe), « Se déconnecter » (→ /login) : chacune ouvre une modale ou agit sur la tranche `technicien`.
- Phones — espace de noms supplémentaire `phone` (modales partagées : langue, mot de passe, informations, sessions, chat).
- Phones — arabe : valeurs numériques et unités isolées avec `<bdi>` ; montants en `dir="ltr"` (« 92,300 د.ت ») ; chevrons miroirs (`rtl:-scale-x-100`), coins de bulles logiques (`rounded-ee/es`).
- Parité — libellés : les chevrons « › / ‹ » sont du texte (aria-hidden, miroir en RTL) pour que le nom accessible soit identique au design ; cartes de tâches = un seul lien (comme le design) ; ligne « Mode hors ligne » = bouton `aria-pressed` avec interrupteur décoratif ; champ de saisie de l'assistant = `<label>` contenant champ + bouton (comme le design).
- Parité — écarts volontaires : « ✦ Généré par IA » et « À vérifier avant toute décision. » viennent du `AiAnswer` du kit (icône au lieu de ✦, phrase de prudence ajoutée à part) ; les titres de document « Client – Accueil… » dépendent de `route-table`/`common` (coquille) ; « 2px solid … » = fuite de style du design.
- Shell (additif) — `NotificationBell` : prop optionnelle `ariaLabel` (« Notifications, 1 nouvelle » du design) ; `lib/query.js` : `pushState/replaceState` notifient les abonnés (de façon asynchrone) pour qu'un lien vers la même route avec une autre `?query` (onglet « Plus » depuis `?etat=organisation`) rafraîchisse l'écran.

### Exploitant, Installateur et Support


#### Exploitant
- Tableau de bord — KPI, liste « À surveiller », interventions, énergie, techniciens : dérivés du périmètre de la session, de `exTeam` et de `mesValidation` ; chaque KPI mène à la page correspondante. « MES à valider » compte les MES en attente hors extensions (la maquette ne précise pas la règle).
- Mon équipe — onglets Installateurs / Clients : inventés (la maquette ne montre que Techniciens) ; mêmes colonnes et même tri que Techniciens, `?onglet=` pour les atteindre.
- Mon équipe — « Inviter un technicien » : `?etat=inviter` ouvre la modale pré-remplie (h.mansouri@exemple.tn, compte existant), `?etat=inviter-vide` la rouvre vide. Un e-mail inconnu affiche « Nouveau compte » ; un e-mail déjà dans l’équipe bloque l’envoi.
- Mon équipe — « Sites à lui affecter » : `<select>` natif dont la première option affiche le résumé de la maquette (« Villa Hammamet, Maison Korba (2) ») ; choisir un site le coche/décoche (coche ✓), rouvrir pour en ajouter un autre.
- Validation MES — « Refuser » exige un commentaire (`#mes-comment`) ; « Valider » passe le site en service et le journalise ; un refus renvoie la carte de l’installateur dans « À corriger » avec la note. Le compteur « Validées ce mois » part d’une base mock (2) pour retrouver le « 3 » de la maquette après une validation.
- Contrôle des données — valeurs des KPI statiques par période (24 h / 7 j / 30 j) ; 24 h = blocs de 4 h ; 30 j contient des cellules « sans objet » pour un site pas encore en service ; une cellule manquante est hachurée, jamais « 0 ».
- Contrôle des données — « Vérifier » : bouton nommé exactement « Vérifier » (nom accessible identique à la maquette), contexte donné par `aria-describedby` sur le nom du site. Le tiroir « Vérification » est en lecture seule ; « Relancer » recalcule (Villa Hammamet reste « retard de plus de 30 min ») ; « Créer un ticket » renvoie vers la route Tickets d’un autre flux. `?site=<id>` ouvre le tiroir.
- Contrôle des données — chaînes CSS de la maquette (`repeating-linear-gradient(...)`) : non reprises comme texte, le hachurage est rendu par un style équivalent.

#### Installateur
- Tableau de bord — « Mes sites » : ordre de la maquette (alertes, puis le site en MES), nouveaux sites créés en tête ; 6 sites maximum, « Tous mes sites → » pour le reste. Carte « Actions rapides » : fond dégradé sombre en style inline (le verre sombre du kit rendait le texte illisible).
- Mes clients — « Créer un accès client » : `?etat=creer-acces` = état de la maquette (e-mail invalide pré-rempli), `?etat=creer-acces-vide` = vide. Le champ e-mail est un `<label>` qui contient aussi son message d’erreur, comme dans la maquette. Si « Créer son site juste après » est coché, on enchaîne sur Créer un site avec le client choisi.
- Mes clients — « Voir » (fiche client en modale) et « Renvoyer » (toast) : actions non dessinées dans la maquette, ajoutées pour que chaque lien fonctionne.
- Créer un site — assistant en 5 étapes : seule l’étape 3 « Équipements » est dessinée ; les étapes 1, 2, 4, 5 (client/site, puissance/phase, passerelle, récapitulatif) sont inventées dans le même style. `?etape=3` reproduit l’écran de la maquette (client « Mounir Khelifi » proposé uniquement dans cette démo, compteur L3 sans numéro de série en erreur).
- Créer un site — champ « Phase » des compteurs : modifiable (comme dans la maquette), valeur par défaut « Phase N ». Les numéros de série d’exemple PZ-0311 / PZ-0312 sont des valeurs de champs, pas du texte : non comptés par la parité.
- Créer un site — à la validation : site ajouté au store (statut « En mise en service »), toast, retour à la liste des sites. La fiche du nouveau site n’est pas atteignable tant que les routes statiques ne la déclarent pas.
- Mise en service — « Planifier une MES » (`?etat=planifier`), checklist en tiroir (18 points en triphasé, 14 en monophasé), « Envoyer à l’exploitant » déplace la carte vers « À valider » et crée l’enregistrement visible dans Validation MES ; « Corriger et renvoyer » reprend les points refusés.
- Support Installateur — `?etat=creer-acces` ouvre le tiroir « Créer un accès client » (même composant que Mes clients, mêmes valeurs pré-remplies que la maquette) par-dessus la page Support ; aucun contrôle de la maquette ne l'ouvre autrement.

#### Support (partagé, prop `role`)
- Une seule page : `admin`, `exploitant`, `installateur` = vue membre ; `super-admin` = vue niveau 2 (KPI, filtre, tableau, détail avec réponse, note interne et menu de statut).
- Liste de sites du formulaire : tirée du périmètre de la session (la maquette cite « Ferme Menzel Temime », « Atelier Nabeul », « Résidence Kélibia », qui n’existent pas dans le jeu de données) ; « Copie envoyée à » affiche l’e-mail de l’utilisateur courant (@exemple.tn) plutôt que celui de la maquette. Ce sont les seules chaînes « manquantes » de Support admin et exploitant.
- Boutons « Envoyer » des fils : jamais `disabled` (le champ vide est ignoré, `aria-disabled` + opacité réduite) pour rester conformes à la maquette.
- Support reste utilisable quand l’organisation est en lecture seule : contrôles non protégés par `write`.
- Assistant IA : modale ; réponses dans `<AiAnswer>`, « Parler à un humain » toujours visible, rappel « l’assistant n’agit pas à votre place ». Discussion avec un humain : modale de chat simulée (conseiller mock).
- « Créer une demande » escalade vers le niveau 2 : la demande apparaît dans la vue Super Admin avec la même référence.
- Le lien « Contacter STARK › » du bandeau (clé `common`) pointe vers `/v2/admin/organisation`, route d’un autre flux.

#### Général
- Les données vivent dans des slices en mémoire : les passages de relais installateur → exploitant fonctionnent dans la SPA, un rechargement complet réinitialise.
- Aucun fichier du kit ni de la coquille n’a été modifié. `scripts/route-map.mjs` : ajout de `query` (états de la maquette) pour Mon équipe (`etat=inviter`), Mes clients (`etat=creer-acces`) et Créer un site (`etape=3`).
- PAGEERROR d’hydratation et « script tag » dans la console de toutes les pages : viennent de la coquille (cloche de notifications dont le libellé diffère serveur/client), pas de ces écrans.
