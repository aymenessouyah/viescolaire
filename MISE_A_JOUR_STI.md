# Vie scolaire — hors ligne et synchronisation dans les deux sens

## 4SI2 — domaine PHP des séances de novembre — `v1.34.28` (mise à jour 2026-11-11, GMT+1)

Les domaines des séances **18, 19 et 20** de la 4SI2 sont passés à **PHP** dans `data/fiches.js` et `data/repartition4SI2.js` :

- séance 18 — **23 novembre 2026** ;
- séance 19 — **27 novembre 2026** ;
- séance 20 — **30 novembre 2026**.

Seuls les champs de domaine sont modifiés : les titres, les contenus et les dates sont conservés. Un test de non-régression vérifie ces trois associations date/domaine dans les deux fichiers.

Tests : **304/304**.

## 4SI2 — domaines, résumés et objectifs des fiches JavaScript — `v1.34.27` (mise à jour 2026-11-11, GMT+1)

Les fiches **23 à 28**, du **4 au 22 janvier 2027**, sont corrigées dans `data/fiches.js` et harmonisées avec `data/repartition4SI2.js` :

- domaine **JavaScript** pour les six séances ;
- résumés `axes` réécrits, sans les anciens contenus SQL ou bases de données ;
- trois objectifs distincts pour chaque partie de la séance ;
- prérequis, critères de réussite, déroulé et travail à la maison alignés sur JavaScript.

Les titres personnalisés enregistrés dans le navigateur sont conservés. Le champ `contenuRevision` permet d’actualiser les anciennes copies locales sans effacer ces titres. Les dates, numéros de séance et évaluations sont inchangés.

Tests : **303/303**.

## 4SI2 — séances JavaScript du 2e trimestre — `v1.34.26` (mise à jour 2026-11-11, GMT+1)

Les six premières séances du 2e trimestre, du **4 au 22 janvier 2027**, sont réorientées vers **JavaScript**, en cohérence avec les fiches du Smart Book (pages 91 à 94) :

- sélection et modification des éléments du DOM ;
- événements et écouteurs ;
- validation d'un formulaire ;
- fonctions du cours et méthodes de chaînes ;
- objets natifs : tableaux, `Date` et `Math` ;
- atelier de mini-projet interactif avant le DC3.

Les dates, les numéros de séance, les devoirs et les séances postérieures sont conservés. `data/repartition4SI2.js` reste un fichier de données modifiable sans toucher au code de l'application.

Tests : **300/300**.

## Dates des devoirs modifiables — `v1.34.24` (mise à jour 2026-11-16, GMT+1)

Le professeur reste maître des dates. Celles du pré-remplissage « DC / DS officiels » ne sont que des propositions.

**Défaut corrigé.** Une épreuve créée ne pouvait plus être modifiée : aucun écran, aucune fonction. Changer une date supposait de **supprimer l’épreuve et toutes ses notes**. Le bouton **Modifier** ouvre désormais un formulaire pré-rempli (titre, type, date, barème, notions).

**Rien n’est perdu.** Modifier une épreuve ne touche ni aux notes déjà saisies, ni aux présences, et ne crée aucun doublon. Vérifié dans un DOM : la date passe de `2026-10-20` à `2026-10-27`, les notes (`17`, `ABS`) et les présences restent identiques.

**Garde-fou sur le barème.** Ramener le barème sous une note existante (20 → 10 avec une note de 17) demande une confirmation nommant les élèves concernés, puis abaisse ces notes au nouveau barème.

**Annuler** referme le formulaire sans rien changer.

`tests/epreuves-dates.test.js` (7 cas) verrouille : existence de la modification, pré-remplissage, absence de suppression de notes, confirmation du barème, et validité syntaxique. Total **292/292**.

## Mes classes & élèves — onglets réparés et imports réels — `v1.34.23` (mise à jour 2026-11-16, GMT+1)

Révision de la partie « Mes classes &amp; élèves » à partir des fichiers réels du lycée.

**Défaut bloquant corrigé.** Les huit gestionnaires de la page (`elVue`, `elClasse`, `elDate`, `elEpreuve`, `elEleve`, `elTriCompetence`, `elTriBulletin`) écrivaient dans une copie exposée sur `window`, alors que le rendu lisait la variable interne du module. Conséquence : **les onglets Présences, Épreuves, Points faibles, Compétences et Bulletins ne s’ouvraient jamais**, et changer de classe, de date ou de trimestre ne faisait rien. Une fonction unique `elEtat(...)` remplace ces huit gestionnaires et modifie le véritable état. Vérifié par de vrais clics dans un DOM : les six vues s’ouvrent, sans erreur JavaScript.

**Import d’un fichier « une colonne par épreuve »** (`dc1`, `dc2`, `ds1`…), format des relevés du lycée. L’aperçu s’affiche avant toute écriture ; les épreuves manquantes sont créées à la confirmation seulement. `ABS` et `*` deviennent des absences, une cellule vide ne change rien, une valeur hors barème est ignorée et comptée.

**Import du classeur Excel du lycée** (`.xlsx` : العدد | القسم | الاسم واللقب | DC1…DS3). Nouveau module `assets/xlsx-lire.js`, sans bibliothèque externe : il ouvre l’archive ZIP, décompresse avec un `inflate` écrit sur place, puis lit le XML des feuilles. Un élève est rapproché par son nom arabe **mot par mot**, l’ordre des mots variant d’une source à l’autre ; un élève non reconnu est **conservé et signalé**, jamais supprimé silencieusement.

**Contrôle des noms** (bouton « Vérifier les noms ») : les minuscules et les espaces surnuméraires sont détectés et proposés, jamais appliqués d’office. Deux noms proches ne sont jamais fusionnés.

**Nettoyage** : le tatweel et les caractères invisibles sont retirés, les particules (`ben`, `el`, `bou`…) restent en minuscules, et le contrôle porte sur le nom comme sur le prénom.

**Tests** : `tests/eleves-imports.test.js` (11 cas) et `tests/xlsx-lire.test.js` (10 cas, avec un vrai classeur en fixture). Total **285/285**.

## Carnet de liens utiles — `v1.34.22` (mise à jour 2026-11-13, GMT+1)

Nouvelle page **Mon carnet de liens**, dans le menu juste après « Mon cours Ai ».

- `Carnet de liens/carnet.html` (nouveau) : formulaire d'ajout, liste recherchable, modification et suppression avec confirmation. Chaque lien s'ouvre dans un nouvel onglet (`rel="noopener noreferrer"`).
- `assets/liens-cloud.js` (nouveau) : lecture et écriture dans la table Supabase `liens_utiles`. Validation locale avant tout appel réseau : seules les adresses `http`/`https` sont acceptées, `javascript:`, `data:` et `file:` sont refusés ; titre obligatoire, longueurs bornées aux limites de la base.
- `supabase/migrations/20261112_liens_utiles.sql` (nouveau) : table par professeur, RLS, quatre politiques, `anon` exclu, contrainte SQL refusant elle aussi les URL non http(s), et date de modification tenue par un trigger.
- `sw.js` : page et module ajoutés au cache hors ligne.
- `tests/carnet-liens.test.js` (nouveau, 8 cas) : lien du menu, migration, validation, cycle ajout/modification/suppression, remontée des erreurs Cloud, échappement du rendu.

La base du projet `oaahxobzbnmaohcmdrbu` a été mise à jour et contrôlée : RLS active, 4 politiques, `anon` sans accès, trigger présent, injections `javascript:`, titre vide et catégorie inconnue rejetées.

## Diagnostic des documents réparé — `v1.34.21` (mise à jour 2026-11-12, GMT+1)

Le diagnostic ajouté en 1.34.19 s'arrêtait sur « authValid is not defined » et laissait « Diagnostic en cours… » affiché.

- `assets/app.js` : le bloc du diagnostic avait été ajouté **après la fermeture du module** de l'application ; il ne voyait donc ni `cloudCfg`, ni `authValid`, ni `activeProfessorProfile`. Il est désormais à l'intérieur.
- `authValid` et `authClear` sont exposés sur `window`, comme les autres fonctions d'authentification.
- Chaque étape est isolée : une fonction manquante ou en échec n'interrompt plus le reste, elle est signalée sur sa propre ligne.
- Le message « Diagnostic en cours… » est retiré à la fin — il l'était mal, et restait donc affiché.
- `tests/documents-diagnostic.test.js` : trois cas ajoutés, dont une **exécution réelle** du diagnostic (256 tests au total).

Vérifié aussi sur la page complète chargée dans un DOM : aucune erreur JavaScript au lancement, diagnostic complet de bout en bout.

## Alerte quand l'appareil ne consulte pas le projet Cloud publié — `v1.34.20` (mise à jour 2026-11-12, GMT+1)

Cause profonde du signalement « énoncés, ressources et corrigés indisponibles » : un réglage Cloud saisi à la main dans le navigateur primait silencieusement sur `supabase/config.js`. L'appareil interrogeait un autre projet Supabase, qui répondait sans erreur mais ne contenait aucun document.

- Bandeau d'alerte sur toutes les vues : il nomme les deux projets et explique que les documents, fiches et sauvegardes peuvent sembler absents.
- Trois actions : **Revenir au projet publié** (reprend l'URL et la clé du dépôt, puis demande la reconnexion — la session de l'ancien projet est effacée), **Voir les réglages**, **Me le rappeler plus tard** (masqué 3 jours).
- Rien n'est modifié sans accord : la configuration n'est jamais remplacée automatiquement.
- `tests/cloud-project-warning.test.js` (nouveau, 7 cas).

## Énoncés, ressources et corrigés : ne plus dire « aucun fichier » à tort — `v1.34.19` (mise à jour 2026-11-11, GMT+1)

Signalement : les documents de devoir semblaient avoir disparu alors qu'ils étaient toujours dans le Cloud.

- `assets/fiche-devoir-documents.js` : quand une seule source échoue (Cloud indisponible ou anciens fichiers locaux illisibles), l'application affichait **« aucun fichier disponible »**. Elle écrit désormais qu'elle n'a pas pu vérifier, avec un bouton « Réessayer ». Le message « aucun fichier » est réservé aux vérifications complètes.
- `index.html` + `assets/app.js` : bouton **« Diagnostic des documents »** dans les réglages Cloud. Il vérifie, dans l'ordre : projet interrogé (et signale un ancien réglage du navigateur différent de `supabase/config.js`), compte connecté, année scolaire, puis les fichiers réellement visibles séance par séance.
- `tests/documents-diagnostic.test.js` (nouveau) : verrouille les deux comportements.

État constaté dans le Cloud au moment du diagnostic : les 5 documents sont intacts (4SI2 séance 12 : énoncé, ressources, corrigé ; 3SI1 séance 12 : énoncé, corrigé), avec le bon identifiant de professeur et la bonne année.

## Retrait du cours SQL — `v1.34.18` (mise à jour 2026-11-11, GMT+1)

Le cours vidéo « Pour mieux comprendre GROUP BY et HAVING » est retiré de la plateforme.

- Page `Cours SQL/groupby-having.html`, vidéo et affiche supprimées.
- Entrée **Mon cours SQL** retirée du menu ; la rubrique **Mon cours Ai** reste en place.
- `tools/sql-video-data.js` et son test supprimés.
- `sw.js` : les fichiers ne sont plus pré-cachés, et le mensonge « cache d'abord » ne s'applique plus qu'à la vidéo du cours IA.

Remarque : `1.34.17` n'a jamais servi en production, il est donc remplacé sur place par `1.34.18` plutôt qu'annoncé comme une nouvelle fonctionnalité.

## « يْكُولّي » / « أنتي » / « الرانديفو » — `v1.34.16` (mise à jour 2026-11-11, GMT+1)

Trois retouches de prononciation signalées à l’écoute :

- **« يا يْكُولّي ما نعرفش »** au lieu de « يقولي » (le ج se prononce « y » dans ce verbe) : scène des limites du LLM, et « يْكُولك صباح النور » dans la scène du LLM.
- **« أنتي »** partout, jamais « أنت » : reformulations dans les scènes 3, 4, 5, 6, 7 et 8, et dans les textes des plans correspondants.
- **« وقتاش الرانديفو الجاي مع محمد؟ »** au lieu de « الموعد الجاي » : la question du plan d’exemple, avec la réponse « يا يْكُولّي ما نعرفش ».

Conséquence : les scènes 3 à 8 ont été réenregistrées et le film remonté à **6 min 12** ; les 27 plans visuels restent identiques, les coupes et la barre de progression sont recalculées, et les 40 sous-titres sont recalés sur la nouvelle timeline (contrôle : aucun chevauchement, aucun débordement de scène).

Version de l’application, version attendue, cache hors ligne et journal synchronisés.

## « هوني الحكاية » — `v1.34.15` (mise à jour 2026-11-11, GMT+1)

Dans la scène du workflow, la voix disait « **هنا** الحكاية » à l’arabe standard (*houna al-hikaya*). La phrase est passée en tunisien : « **هوني الحكاية تولّي مفيدة** » (*houni l-ħkēya*), et la scène a été réenregistrée.

- `Cours Ai/video/agent-ia-darija.mp4` : scène 4 réenregistrée (41,3 s au lieu de 43,2 s), film remonté à **6 min 13** ; les 27 plans restent identiques, coupes et barre de progression recalculées.
- `Cours Ai/agent-ia-guide.html` : horodatages des chapitres et sous-titres recalés sur la nouvelle timeline (décalage de −3,8 s à partir de la scène 5, contrôlé cue par cue).
- Version de l’application, version attendue et cache hors ligne synchronisés.

## Narration tunisienne retravaillée — `v1.34.14` (mise à jour 2026-11-11, GMT+1)

La vidéo du cours était lue par une voix égyptienne : le **ج** y sonne « g » dur (*ynaguim*), alors qu’en tunisien il sonne « j » (*ynajjim*). La narration a été **entièrement réenregistrée avec une voix qui prononce le ج « j »**, et le film remonté.

- `Cours Ai/video/agent-ia-darija.mp4` : nouvelle narration, **6 min 15** (contre 5 min 57). Les **27 plans sont conservés à l’identique** ; les coupes ont été recalées sur les silences de la nouvelle voix et la barre de progression redessinée plan par plan.
- Texte : « وبسّ » (tournure égyptienne) remplacé par « **وكهو** ».
- `Cours Ai/agent-ia-guide.html` : horodatages des 9 chapitres et sous-titres recollés sur la nouvelle voix ; durée affichée mise à jour.
- Version de l’application, version attendue et cache hors ligne synchronisés.

## Vidéo « Les agents IA en darija » dans Mon cours Ai — `v1.34.13` (mise à jour 2026-11-11, GMT+1)

La page « Mon cours Ai » explique l’architecture d’un agent IA en français ; elle s’ouvre maintenant par une **vidéo de 5 min 57 entièrement narrée en tunisien**. Elle reprend la progression du cours, en trois niveaux, avec des exemples de la classe.

- `Cours Ai/video/agent-ia-darija.mp4` (nouveau, 9 Mo, 1920×1080, 30 i/s, H.264/AAC) : neuf chapitres — introduction, LLM et ses limites, workflow (dont le RAG et l’exemple des absences), agent (but, outils, boucle), comparaison chiffrée, conclusion. Les coupes tombent sur les silences de la narration.
- `Cours Ai/video/poster.jpg` et `poster-1280.jpg` : affiche et miniature de la carte.
- `Cours Ai/agent-ia-guide.html` : section **La vidéo : les agents IA en darija** en tête de page, entrée dans la navigation et dans le menu du héros, neuf boutons de chapitres (clic = saut dans la vidéo), sous-titres arabes affichés dans la page (bouton *Sous-titres*), sélecteur de vitesse, téléchargement du MP4 et transcription dépliable par chapitre.
- `sw.js` : la vidéo et son affiche entrent dans le cache hors ligne, derrière une règle propre (cache d’abord) pour ne pas retélécharger 9 Mo à chaque visite.
- Version de l’application, version attendue et cache hors ligne synchronisés.

## Titre de la fiche pédagogique modifiable — `v1.34.12` (mise à jour 2026-11-11, GMT+1)

La fenêtre de formulaire de la fiche pédagogique n’offrait aucun champ pour le titre : une fiche marquée « (modifiée) » continuait donc d’afficher « CSS3 — pseudo-classes, pseudo-éléments et sélecteurs d’attributs » alors que la séance avait changé de contenu.

- `assets/fiche-formulaire.html` : nouveau champ **Titre de la séance** (pleine largeur, au-dessus des modules), version du formulaire `v1.6.6`.
- `assets/fiches.js` : le champ est prérempli avec le titre de la fiche, relu à l’enregistrement, enregistré dans la fiche et reporté sur le document imprimé, la liste, la recherche et les sélecteurs d’impression (`list()` rend désormais les fiches effectives).
- La fiche suit le titre saisi dans la fiche de séance du cahier de textes ; la synchronisation automatique ne remplace plus un titre renommé (`titleFromFiche` n’est vrai que pour un titre encore automatique). Une fiche « modifiée » dont le titre n’a pas bougé reprend donc le nouveau titre de la séance.
- Guide du professeur (`docs/AIDE-ENSEIGNANT.md`) et test `tests/fiche-titre.test.js` ajoutés.
- Version de l’application, version attendue et cache hors ligne synchronisés.

## Logo du ministère dans la barre latérale — `v1.34.11` (mise à jour 2026-11-06, GMT+1)

Place le logo fourni dans la marque persistante du menu latéral (celle de « Cahier de Texte »), conserve l’icône livre du bandeau de page et adapte l’affichage aux différentes largeurs. Le logo reste inclus dans le cache hors ligne; versions et date sont synchronisées.

## Logo du Ministère de l’Éducation — `v1.34.10` (mise à jour 2026-11-06, GMT+1)

Ajoute le fichier officiel du logo du ministère au dépôt et au cache hors ligne. Son emplacement dans la marque persistante du menu latéral est précisé en `v1.34.11`. Cette révision était basée sur `v1.34.9` de `main`.

## Cadrage de l’Agent IA — étape 2 — `v1.34.3` (mise à jour 2026-11-07, GMT+1)

Documente le fournisseur et modèle actuels, l’assemblage des prompts, les schémas et validations, les plafonds de génération, ainsi qu’une proposition de versionnement des prompts, schémas et protocoles. Aucun changement d’exécution de l’agent n’est inclus; les choix restent à valider avant implémentation. Version de l’application, version attendue et cache hors ligne sont synchronisés.

## Guide autonome — boutons restaurés — `v1.34.2` (mise à jour 2026-11-07, GMT+1)

Le guide « Mon cours Ai » retrouve un lien explicite de retour à la plateforme et un bouton accessible pour remonter en haut, avec respect de la préférence de réduction des animations et du thème clair/sombre du site. La page n’importe plus de police distante. Version de l’application, version attendue et cache hors ligne sont synchronisés.

## Atelier d’épreuve pratique et relevé de correction — `v1.34.0`

Corriger une épreuve pratique ne demande plus d’ouvrir l’agent pour chaque élève : les copies
d’une même épreuve se corrigent à la suite, avec un sujet et un barème communs, puis se
retrouvent dans un relevé exportable.

- `assets/agent-epreuve.js` (nouveau, `STI_AGENT_EPREUVE`) : import d’un dossier de rendus
  (**un sous-dossier par élève**), sélection des 8 fichiers les plus utiles par copie
  (HTML, CSS, JS, PHP, SQL, JSON, TXT · 200 Ko chacun), création des copies « en attente »,
  calcul des moyennes et export du relevé en **CSV** (séparateur `;`, virgule décimale) et en
  **XLSX** via le classeur existant. Stockage **IndexedDB** local `sti_agent_epreuve_v1`,
  cloisonné par compte professeur.
- `assets/agent-sti.js` : panneau « Atelier d’épreuve » dans le formulaire de correction —
  choix de l’épreuve, nom, dossier des rendus, file de correction, tableau des copies
  (note proposée, note retenue, statut), enregistrement de la copie courante, réouverture
  d’une copie déjà corrigée, exports et suppression du relevé. Version d’agent **2.8.0**.
- Les copies déjà corrigées peuvent être rouvertes avec leur proposition, leurs justifications
  et leur validation, pour ajuster des points sans repartir de zéro.
- Aucune tâche serveur nouvelle : l’atelier réutilise exclusivement les tâches **`correction`**,
  **`bareme`** et **`transcription`** déjà déployées. Aucun redéploiement de `assistant-ia`
  n’est nécessaire et le protocole `sti-pedagogique-2026-10-27` reste inchangé.
- Limites explicites : 60 copies par relevé, 8 fichiers par copie, 200 Ko par fichier,
  6 millions de caractères en file d’attente. Les contenus des fichiers sont oubliés dès que la
  copie est corrigée ; seuls les noms restent, et le relevé rappelle que **les notes ne sont pas
  saisies dans le registre des élèves**.
- `assets/agent-sti.css` : styles de l’atelier (tableau du relevé, statuts, mode sombre, mobile).
- `data/aide.js` + `docs/AIDE-ENSEIGNANT.md` (régénéré) : nouvelle rubrique « Corriger une
  épreuve pratique » dans le guide du professeur.
- `tests/agent-epreuve.test.js` (12 tests) : import et classement des dossiers, limites de
  lecture, transitions en attente → proposée → validée, statistiques, échappement du CSV,
  export XLSX, validation du stockage local, intégration au formulaire de correction, absence de
  nouvelle tâche serveur, réouverture d’une copie, versions synchronisées.
- Version **`v1.34.0-epreuve-pratique`** (application, `index.html`, service worker) ;
  `agent-epreuve.js` ajouté au cache hors ligne.
- Suite complète : **203 tests**, tous verts.

## Guide du professeur — bouton « Aide » et touche F1 (`v1.33.0`)

Toutes les fonctions de la plateforme sont désormais documentées dans l'application elle-même.

- `data/aide.js` : **contenu unique** du guide — 29 rubriques réparties en cinq thèmes (découvrir,
  préparer et donner cours, suivre les élèves, organiser l'année, données et sécurité) et 5 questions
  fréquentes. Chaque rubrique porte un résumé, un objectif, des étapes numérotées, des points d'attention
  et, si elle concerne un écran, l'onglet à ouvrir.
- `assets/help.js` (`STI_HELP`) : fenêtre plein écran avec sommaire groupé, recherche instantanée sans
  accents, ouverture directe sur la rubrique de l'écran courant, bouton « Ouvrir l'écran concerné » et
  impression de la page affichée. Raccourcis : **F1** ou **?** pour ouvrir, **Échap** pour fermer.
- `assets/help.css` : mise en page à deux colonnes (une seule sur mobile), styles d'impression qui ne
  laissent sortir que la page d'aide (classe `body.aide-ouverte`).
- `index.html` : bouton **Aide** dans la barre d'outils (à côté du centre d'impression), entrée
  « Aide et guide » dans le menu Compte, dialogue `#aide-dialog`.
- `tools/aide-md.js` + `docs/AIDE-ENSEIGNANT.md` : le guide au format Markdown est **généré** depuis les
  mêmes données (`node tools/aide-md.js`) ; `tests/help.test.js` échoue si le fichier diverge.

Vérifications :

- version **`v1.33.0-aide-enseignant`** (application, `index.html`, service worker) ; `help.css`,
  `help.js` et `data/aide.js` ajoutés au cache hors ligne ;
- `tests/help.test.js` (7 tests) : couverture de **tous** les onglets de `TABS`, rubriques complètes et
  identifiants uniques, recherche, rendu et filtrage de la fenêtre, présence des boutons et du cache,
  synchronisation du Markdown ;
- correction au passage du bilan de trimestre : le code d'appel `e` (exclu) était libellé « absence
  justifiée » ; il est désormais compté et affiché comme **exclusion**, avec les sorties et entrées par
  billet ;
- suite complète : **191 tests**, tous verts.

## Recherche globale, bilan de trimestre et contrôle des données — `v1.32.0`

Trois ajouts de confort, sans migration Supabase ni modification des données existantes.

### 1. Recherche globale (Ctrl + K)

- `assets/global-search.js` construit un index unique à partir des onglets, des séances
  (`window.SESSIONS`), des notions des deux livres (`STI_DATA.livresSTI`), des 234 éléments d'annexes
  (`STI_ANNEX_TRACK.items`), des compétences (`STI_DATA.competences`), des documents (`STI_DATA.docs`) et
  des élèves du store.
- Normalisation sans accents ni majuscules ; les balises de mise en forme sont retirées mais un intitulé qui
  *est* une balise (`<sup>`, `<div>`…) reste lisible et cherchable.
- Classement : intitulé exact, puis début d'intitulé, puis présence dans l'intitulé, puis ailleurs.
- Palette `#gs-palette` (index.html) : `↑` `↓` parcourent, `Entrée` ouvre, `Échap` ferme ; le bouton
  « Rechercher » de la barre d'état fait la même chose au doigt.
- `STI_TRACK.focusNotion(c, id)` et `STI_ANNEX_TRACK.focus(id)` permettent d'atterrir directement sur la
  notion ou l'élément d'annexe trouvé.

### 2. Bilan de fin de trimestre par classe

- `assets/class-report.js` (`STI_CLASS_REPORT.build`) calcule, sans rien enregistrer : séances assurées,
  reportées, à confirmer et à venir avec les heures, couverture des notions par domaine et des annexes,
  évaluations de la période (nombre, moyenne de classe, extrêmes, part des élèves ≥ 10), assiduité
  (absences, retards, absences justifiées, taux de présence), synthèse des compétences officielles et
  liste des élèves à suivre (moyenne < 10, 3 absences ou 2 compétences à renforcer, plus un cran
  « vigilance »).
- Nouvel onglet **Bilan & données** (`#v-bilan`) : sélecteurs de classe et de trimestre, phrase de synthèse,
  bouton **Imprimer / PDF** et feuille de style d'impression dédiée (`assets/plateforme-plus.css`).
- Les sessions sont classées par leur champ `tri` ; les épreuves par leur date dans la période du trimestre.

### 3. Contrôle d'intégrité et sauvegarde JSON complète

- `assets/data-audit.js` (`STI_DATA_AUDIT.audit`) signale : fiches d'une séance supprimée, notions ou
  annexes cochées inconnues, identifiants dupliqués dans le référentiel, épreuves en double, notes d'une
  épreuve supprimée ou d'un élève retiré, appels un jour sans séance, élèves en double, classes sans
  séances. Niveaux : **À corriger**, **À vérifier**, **Information**.
- `exportBundle` / `exportJSON` produisent un fichier `espace-pedagogique-sti` daté et versionné contenant
  tout le store et le rapport de contrôle ; `readBundle` relit un export actuel **ou** l'ancien format
  (`donnees`), puis affiche un aperçu avant que `restore` ne remplace les sections connues après confirmation.

### Vérifications

- Version **`v1.32.0-recherche-bilan-donnees`** (application, `index.html`, service worker).
- Nouveaux tests : `tests/global-search.test.js` (6), `tests/class-report.test.js` (7),
  `tests/data-audit.test.js` (9). Suite complète : **184 tests**, tous verts.
- `tests/agent-shared-prompts.test.js` compare désormais la version de `index.html` et du service worker à
  celle de `assets/app.js` au lieu de la répéter.

## Partie 1 suivie : systèmes, réseaux et IoT — dénominateur 3SI1 à 298 notions

La **partie 1** du Smart Book (« Systèmes, technologies et Internet », p. 5 à 13) n'était suivie par aucune
notion. Dix notions de synthèse la représentent désormais, une par sous-partie du livre, et deux séances
les accompagnent.

| Domaine | Notions | Pages | Identifiants |
|---|---|---|---|
| Systèmes | 3 — rôles et fonctionnement ; types de systèmes et logiciels ; installation, virtualisation et sécurité | 5–7 | `3si-r289` à `3si-r291` |
| Réseaux | 4 — équipements et topologies ; paramètres et configuration ; protocoles et architectures ; activités et usages | 8–10 | `3si-r292` à `3si-r295` |
| IoT | 3 — principes et usages ; composants et domaines ; communication | 10–11 | `3si-r296` à `3si-r298` |

Le référentiel 3SI1 passe de **288 à 298 notions** et de **4 à 7 domaines** ; le cumul des deux livres passe
de 621 à **631 notions**. Les 288 identifiants précédents sont inchangés : aucune coche enregistrée n'est perdue.

### Deux séances ajoutées (55 et 56)

Le calendrier 3SI1 compte **exactement 54 créneaux** entre le 15/09/2026 et le 29/05/2027, tous occupés.
Insérer des séances en septembre aurait décalé les 54 séances existantes, donc **réaffecté les fiches déjà
enregistrées** (clé `classe|numéro`). Les deux séances de la partie 1 sont par conséquent **ajoutées à la fin
de l'année**, sans toucher à la numérotation :

| Séance | Date | Contenu | Notions pré-cochées |
|---|---|---|---|
| 55 | mardi 1<sup>er</sup> juin 2027 | Systèmes d'exploitation : rôles, types et sécurité | `r289` `r290` `r291` |
| 56 | jeudi 3 juin 2027 | Réseaux et objets connectés : synthèse | `r292` à `r298` |

- `data/reference.js` : fin d'enseignement 3SI1 portée du 29/05 au **05/06/2027** (deux créneaux de plus) ;
- `data/repartition.js` : deux blocs ajoutés **en fin** de la répartition 3SI1, avec leur champ `notions` ;
- `data/repartition3SI1.js` : entrées **55** et **56** datées, mêmes champs `notions` ; les numéros 1 à 54
  ne bougent pas ;
- `assets/suivi-sti.js` : à l'ouverture d'une fiche, si aucune notion n'a encore été enregistrée pour la
  séance, le panneau **pré-coché** les notions prévues par la répartition et l'indique
  (« Notions proposées par la répartition de la classe : décochez celles qui n'ont pas été traitées ») ;
- `assets/fiches.js` : la classe 3SI1 annonce **56 séances / 112 h** et les modules
  « Systèmes · Réseaux · IoT · HTML5 · CSS3 · JavaScript · SQL / BD ».

### Écrans et textes

- Phrase d'édition unique (`STI_TRACK.editionText`) : « Référentiel 3SI1 : 298 notions, version finale du
  31 octobre 2026, partie 1 p. 5 à 13 — tableaux p. 67 à 81 (HTML5 67-70 · CSS3 71-75 · JavaScript 76-79 ·
  SQL / BD 80-81), dont 19 notions des encadrés « Complément » (CSS3 9 · JavaScript 9 · SQL / BD 1).
  Les pourcentages portent sur 298 notions. »
- Carte de couverture du tableau de bord : « 3SI1 : 298 notions · version finale (31 octobre 2026) ».
- Repère de pages : « Votre livre 5–81 · Pages du livre » ; la note parle des « notions suivies du livre ».
- Version **`v1.31.0-partie-1-seances-3si`** (application, `index.html`, service worker).
- Tests : `tests/smart-book-3si.test.js` (298 entrées, répartition par domaine, dix notions de la partie 1,
  séances 55/56 et absence de renumérotation) et `tests/smart-book-3si-ui.test.js` (sept compteurs de domaine,
  `4/298`, `0/333`, pré-cochage de la séance 55 à trois notions). Suite complète : **162 tests**.

## Version finale du Smart Book 3e SI — 81 pages, tableaux p. 67 à 81

Le livre fourni (« STI-Smart Book-3SI-2026 », **Version finale**, 81 pages) remplace l'édition de 72 pages
intégrée précédemment. Les tableaux récapitulatifs ont été recomposés et renumérotés, mais **chaque ligne
du référentiel se retrouve à l'identique** : le référentiel 3SI1 reste de **288 notions** (4SI2 reste à 333).

| Tableau | Édition précédente | Version finale | Notions |
|---|---|---|---|
| HTML5 — balises et attributs | p. 58–61 | **p. 67–70** | 76 |
| CSS3 — aide-mémoire par thèmes | p. 62–66 | **p. 71–75** | 92 |
| JavaScript — syntaxe et API | p. 67–70 | **p. 76–79** | 88 |
| Bases de données et SQL | p. 71–72 | **p. 80–81** | 32 |

Ce que la mise à jour change dans le site :

- `docs/sti-smart-book-3si-2026.pdf` : version finale déposée (2 707 885 octets, md5 `aaabc102…`) ; `sw.js`
  retire la copie hors ligne de l'édition précédente pour que le nouveau fichier soit retéléchargé sans
  vider les autres documents ;
- `data/livres-sti.js` : les **288 identifiants** `3si-r001…r288` sont conservés et seules les pages changent
  (+9) ; `start`/`end` passent à **67 / 81** ; le bloc `edition` décrit la version finale — `label`,
  `date`, `pages` (67–81), `tables` par domaine et `complements: { total: 19, domains: … }` — avec
  `added: 0` et `removed: 0` ;
- les 19 notions des encadrés **« Complément »** (p. 71, 76 et 80) restent distinguées dans la liste :
  elles portent `complement: true` (au lieu de `added: true`) et le badge affiche « complément » ;
  aucune notion n'est marquée absente ou supprimée, donc les coches déjà enregistrées restent valides ;
- `data/repartition3SI1.js` et `data/fiches3SI1.js` : toutes les références au livre passent de « p. 58–72 »
  à « p. 67–81 » (45 + 44 remplacements, séances et fiches comprises) ;
- **grille des domaines (avancement)**, **tableau de bord initial** et **référentiel** reprennent la même
  phrase, construite une seule fois dans `STI_TRACK.editionText` : « Référentiel 3SI1 : 288 notions,
  version finale du 31 octobre 2026 — tableaux p. 67 à 81 (HTML5 67-70 · CSS3 71-75 · JavaScript 76-79 ·
  SQL / BD 80-81), dont 19 notions des encadrés « Complément » (CSS3 9 · JavaScript 9 · SQL / BD 1).
  Les pourcentages portent sur 288 notions. » Les dénominateurs restent **76 / 92 / 88 / 32** et **288** :
  aucune couverture déjà enregistrée ne baisse ;
- la carte de couverture du tableau de bord affiche « 3SI1 : 288 notions · version finale (31 octobre 2026) » ;
- version **`v1.29.0-version-finale-3si`** (application, `index.html`, service worker) ;
- tests : `tests/smart-book-3si.test.js` contrôle les pages par domaine, l'empreinte MD5 du PDF déposé, le
  bloc `edition` et l'absence de notion absente ; `tests/smart-book-3si-ui.test.js` vérifie les textes
  réellement rendus (grille 1/76 · 1/92 · 1/88 · 1/32, 4/288, 0/333, note d'édition, 19 badges « complément »).
  Suite complète : **159 tests**.

## Mise à jour du Smart Book 3e SI — édition 2026 (pages 62, 67 et 71)

Le livre de 3<sup>e</sup> année SI a été remplacé. Trois encadrés **« Complément »** ont été ajoutés
aux tableaux récapitulatifs ; ils portent le référentiel 3SI1 de **269 à 288 notions** (4SI2 reste à 333).

| Page | Encadré | Notions ajoutées |
|---|---|---|
| 62 | Complément — variantes utilisées dans les fiches (CSS3) | `transform` : `translateX(px)`, `translateY(px)`, `skewX(deg)`, `skewY(deg)` · fonds : `linear-gradient(direction, couleur1, couleur2, …)` · couleurs : `rgb(r, v, b)`, `hsl(h, s%, l%)` · filtres : `blur(px)`, `invert(%)` |
| 67 | Complément — autres API utilisées dans les fiches (JavaScript) | `parseInt(ch)`, `parseFloat(ch)`, `x.valueOf()`, `confirm(message)` · minuteurs : `setTimeout(fonction, délai)`, `clearInterval(id)`, `removeEventListener(événement, fonction)` · dates : `d.getTime()`, `d.setTime(ms)` |
| 71 | Complément — fonction utilisée dans les fiches (SQL) | `NOW()` |

Ce que la mise à jour change dans le site :

- `docs/sti-smart-book-3si-2026.pdf` : nouvelle édition déposée (même chemin, 72 pages, tableaux p. 58–72) ;
- `data/livres-sti.js` : 19 entrées ajoutées avec leurs pages, aux identifiants `3si-r270` à `3si-r288` ;
  les 269 identifiants existants sont **inchangés**, donc les notions déjà cochées dans les fiches et
  les séances assurées restent valides ;
- `data/livres-sti.js` publie aussi un bloc `edition` (date du 31 octobre 2026, libellé, pages 62/67/71,
  19 notions ajoutées par domaine) qui sert de source unique aux textes affichés ; chaque complément
  porte `"added": true` ;
- les pages affichées, les filtres par domaine et les exports CSV reprennent automatiquement le nouveau
  référentiel ; le regroupement par sous-catégorie de l'annexe reste inchangé ;
- l'édition est signalée là où un pourcentage est lu : grille des domaines de l'avancement (76 / 92 / 88 / 32
  notions), tableau de bord (« Avancement — points de suivi », moyenne des deux livres), carte de couverture
  et référentiel. Un badge **nouveau** distingue les 19 compléments dans la liste du référentiel, dans le
  détail d'une notion et dans le sélecteur de notions des fiches ; un `+9 / +9 / +1` est affiché sur les
  cartes de domaine. Le dénominateur reste 288 : aucune notion retirée, aucun identifiant renommé ;
- `sw.js` : version `v1.28.0-referentiel-3si` et suppression ciblée de l'ancienne copie hors ligne du
  livre 3e SI, pour que le PDF mis à jour soit retéléchargé sans vider les autres documents ;
- les **234 éléments des annexes** et leurs `id` (calculés sur le libellé et le titre de section) ne
  changent pas : aucune coche d'annexe n'est perdue ;
- `tests/smart-book-3si.test.js` vérifie le nombre d'entrées, l'unicité des identifiants, la présence
  des 19 compléments avec leur page, le bloc `edition` et le dépôt du PDF ; `tests/smart-book-3si-ui.test.js`
  contrôle les textes réellement rendus (1/76, 1/92, 1/88, 1/32, 4/288, 0/333, note d'édition, 19 badges).

Les annexes de cours (PDF d'A. Essouyah) ne sont pas modifiées : elles restent la référence des
234 éléments suivis séparément.

**Version préparée : `v1.4.5-cahier-confirmation`**  
**Dépôt existant :** https://github.com/aymenessouyah/viescolaire  
**État : code préparé et testé localement, non publié.** Aucune écriture n’a été faite dans votre dépôt ou votre base réelle. Le script SQL reste à appliquer dans votre environnement.

## Correction 1.4.5 — dernières séances non confirmées dans le Cahier

Le **Cahier de textes** s’ouvre maintenant sur les séances de date **antérieure à aujourd’hui**, **ni assurées ni reportées**, de la plus récente à la plus ancienne. Les deux classes et tous les trimestres sont inclus par défaut ; les séances d’aujourd’hui ou à venir n’apparaissent pas dans cette liste de dates passées.

Les filtres permettent de choisir la classe, le trimestre et l’état : **À confirmer**, **Toutes les séances**, **Assurées** ou **Reportées**. Les choix agissent uniquement sur l’affichage : aucune fiche n’est supprimée. Après avoir coché puis enregistré « assurée » ou « reportée », la séance quitte la liste à confirmer mais reste dans l’historique. En décochant les deux choix et en enregistrant, elle revient dans la liste si sa date est passée.

Le bouton **Vérifier la fiche** ouvre le formulaire conservé. Un contenu de référence est identifié comme « Préparation prévue », jamais comme du contenu réellement enseigné. Les compteurs indiquent les séances affichées et les fiches du périmètre classe/trimestre sélectionné.

Cette correction concerne le **Cahier de textes**. L’ordre du **Suivi des cours** (prochaines séances en premier) reste inchangé, tout comme les règles de la cloche précédemment ajoutées.

## Ajout 1.4.4 — Compte & sauvegarde repliable sur mobile

Sur téléphone (largeur de 700 px ou moins), toute la section **Compte & sauvegarde** est désormais **repliée par défaut**. Une barre compacte reste visible, avec un résumé d’état (hors ligne, à jour, en attente, conflit…). Un appui déploie les boutons Connexion, Cloud, envoyer, recevoir, export, impression et détails de synchronisation ; un deuxième appui replie le bloc. L’en-tête récupère environ **206 px** dans le test à 390 px de large.

La cloche et le bouton clair/sombre restent directement accessibles. Sur ordinateur, les commandes du compte restent affichées comme avant. Le volet conserve son état pendant la navigation, puis redémarre replié au rechargement sur téléphone. Le clavier est pris en charge (Entrée pour basculer, Échap pour replier lorsque le focus est dans le volet). Aucun enregistrement de données ni appel Cloud n’est déclenché par cette ouverture/fermeture.

Les écrans courts peuvent faire défiler le contenu du volet. Le bandeau d’installation ne recouvre plus les boutons d’une fenêtre de connexion ou de saisie ouverte.

## Correction 1.4.3 — bouton clair / sombre

Le bouton soleil/lune en haut **change maintenant le mode d’affichage**, sans ouvrir le Cloud. Le choix clair ou sombre est mémorisé sur cet appareil, restauré au rechargement et disponible hors ligne. La préférence reste locale : aucun changement dans les fiches, notes ou paramètres Cloud.

Le mode sombre couvre les écrans, formulaires, menus et notifications. Les impressions restent claires et les documents PDF/images ne sont pas inversés. Le mode clair conserve la présentation crème existante. La configuration et la connexion restent accessibles par les boutons **Cloud** et **Connexion** de la barre permanente.

## Ajout 1.4.2 — cloche des séances non confirmées

La cloche porte un compteur et s’anime par petites oscillations lorsqu’une séance a une **date antérieure à aujourd’hui** et que sa case **« assurée » n’est pas cochée** (`done !== true`). Les séances d’aujourd’hui et futures ne déclenchent pas cette alerte. Les séances marquées reportées mais non confirmées restent dans la liste avec une indication distincte.

Un clic affiche les séances à vérifier, de la plus récente à la plus ancienne. **Vérifier la fiche** ouvre le formulaire existant ; seule une confirmation cochée puis enregistrée retire la séance des rappels. Aucune date passée n’est automatiquement déclarée assurée. Lorsque toutes les séances passées sont confirmées, le compteur et l’animation disparaissent.

Le rappel se met à jour après enregistrement ou réception Cloud, au retour dans l’application et après changement de jour (contrôle local toutes les 30 secondes si la page est visible). Il fonctionne sans Internet. Les échéances futures restent présentes dans le menu. Il s’agit d’une **animation visuelle**, sans vibration physique du téléphone, son, notification système ou message aux élèves.

L’animation s’arrête pendant la lecture du menu. Un bouton permet aussi de la mettre en pause pour la session ouverte, sans masquer le compteur ; la préférence système de réduction des animations est respectée.

## Correction 1.4.1 — ordre du Suivi des cours

Le tableau commence désormais par les séances d’aujourd’hui et à venir, de la plus proche à la plus lointaine. Les séances passées viennent ensuite, de la plus récente à la plus ancienne. Cet ordre est conservé dans les filtres, la recherche, la pagination et l’export CSV. Aucune fiche ni date du planning n’est modifiée.

## 1. Ce que cette version ajoute

- Utilisation de l’interface sans Internet après un premier chargement complet en ligne.
- Enregistrement local des changements et état de synchronisation conservés dans le navigateur, avec une copie IndexedDB en complément du stockage existant.
- Envoi **et réception** automatiques à la reconnexion, au retour dans l’application et lors d’une vérification périodique d’environ 30 secondes, lorsque l’application est ouverte et visible.
- Fusion des changements compatibles, par champ et par identifiant d’entité.
- **Conflits : conservation des deux versions et choix explicite.** Une suppression concurrente à une modification est aussi un conflit. Aucune règle « dernier appareil arrivé = gagnant ».
- États visibles : hors ligne, modifications en attente, synchronisation en cours, à jour, conflit, connexion ou installation SQL à vérifier.
- Bouton permanent **Hors ligne & synchronisation**, avec état du cache, nombre de PDF disponibles, synchronisation manuelle et export des versions locales.
- Mise à jour de l’application téléchargée en arrière-plan, puis appliquée **sur validation**, sans rechargement automatique au milieu d’une fiche.

**Conditions :** navigateur compatible, premier chargement en HTTPS, stockage du site conservé, compte connecté pour le Cloud, configuration automatique activée, et installation de la fonction SQL fournie. Une application fermée ne synchronise pas en tâche de fond. Sans Internet, une première connexion à un compte n’est pas possible, mais les données déjà présentes restent utilisables.

## 2. Utilisation quotidienne

1. Ouvrir le site avec Internet, se connecter et attendre **À jour**.
2. Dans **Hors ligne & synchronisation**, vérifier **Interface hors ligne : prête**. Les PDF ont leur propre compteur : un document non encore téléchargé n’est pas garanti hors ligne.
3. Sans Internet, modifier puis **enregistrer** les fiches, notes ou présences normalement. Le bandeau signale le fonctionnement local.
4. Au retour du réseau, laisser l’application ouverte. Les changements partent vers le Cloud et les nouveautés des autres appareils sont reçues. Fermer les fenêtres de saisie pour autoriser leur application à l’écran.
5. Si un conflit apparaît, lire les deux valeurs, choisir celle à retenir pour chaque champ, puis valider. Les copies des deux versions restent archivées localement et exportables.

Les boutons **Envoyer au Cloud** et **Recevoir du Cloud** sont conservés. Ils déclenchent désormais le même échange sécurisé dans les deux sens : « Recevoir » ne remplace plus brutalement l’ensemble du navigateur.

### Première synchronisation et changement de compte

Si des données locales existent déjà, l’application demande comment les associer au compte : **fusionner mes données avec ce compte** ou **ouvrir les données de ce compte**. Une copie locale est conservée avant l’opération. Un désaccord avec une sauvegarde distante inconnue peut demander des choix supplémentaires : c’est une précaution, pas une perte de données.

Pour un autre compte, aucun envoi automatique des données du compte précédent n’est effectué. L’ouverture de l’autre espace doit être confirmée. Les copies locales en attente de chaque compte sont reprises lorsqu’on revient dans cet espace. Éviter d’utiliser simultanément des comptes différents dans plusieurs onglets du même navigateur : un changement d’espace bloque l’ancien onglet et demande son rechargement.

## 3. Installer sur le projet existant

### A — Sauvegarder

- Exporter le JSON depuis **chaque appareil contenant des changements non synchronisés**.
- Conserver une sauvegarde de la base et du code actuel ; travailler d’abord sur une branche ou un environnement de test.
- Ne communiquer aucun mot de passe, jeton ou clé `service_role`.

### B — Installer la fonction SQL, une seule fois

Ouvrir **votre projet Supabase existant**, puis SQL Editor. Examiner et exécuter :

```text
installation/synchronisation-atomique.sql
```

Ce fichier est dans l’archive. Il ajoute/remplace uniquement la fonction `public.sti_sync_snapshot` et règle ses droits d’exécution. Il **ne crée pas une nouvelle base, ne supprime aucune ligne et ne remplace pas les politiques RLS**.

Prérequis attendus, conformes au schéma public du dépôt :

- table `public.espace_pedagogique` ;
- colonnes `id bigint`, `created_at`, `prof`, `lycee`, `annee`, `device`, `prof_id uuid` et `payload jsonb` ;
- comptes authentifiés autorisés à lire et insérer leurs propres lignes, et uniquement les leurs ;
- `prof_id = auth.uid()` pour l’isolation des comptes ; droits de table et de séquence existants valides.

La fonction reste **SECURITY INVOKER** : elle n’élève pas les droits et respecte les politiques existantes. Elle verrouille l’échange par compte/année et vérifie l’identifiant du dernier instantané avant d’en créer un autre. Si un autre appareil a écrit entre-temps, elle répond « réessayer », sans écrasement.

**Ne réexécutez pas aveuglément les anciens scripts de création ou de migration du dépôt.** Si votre base réelle diffère de ces prérequis, il faut d’abord examiner ses colonnes et politiques. Les anciennes lignes sans propriétaire ne sont pas attribuées automatiquement à un compte.

Si la fonction n’existe pas ou n’est pas accessible, l’application garde les changements localement et signale le problème. Elle ne revient pas à l’ancien envoi direct non sécurisé contre les conflits.

### C — Fusionner l’archive dans le dépôt

Décompresser **`Vie-scolaire-hors-ligne-synchronisation.zip`** et fusionner son contenu à la racine du dépôt existant, sans créer un dossier supplémentaire.

**Ne supprimez pas les dossiers existants.** C’est une mise à jour, pas un projet autonome. Conserver notamment les fichiers d’origine de `data/`, `assets/eleves.js`, `assets/admin.js`, les icônes, les documents, les outils OCR, `manifest.webmanifest` et **votre `supabase/config.js`**. Ce dernier n’est pas inclus dans l’archive et n’est pas remplacé.

Les nouveaux fichiers spécifiques à cette version sont :

```text
assets/color-mode.js                   bascule clair/sombre et préférence locale
assets/color-mode.css                  palette sombre, impression claire conservée
assets/offline-sync.js                 synchronisation, file locale, conflits et comptes
assets/offline-sync.css                fenêtres de statut et de résolution
assets/sync-merge.js                   moteur de fusion trois voies
installation/synchronisation-atomique.sql   fonction serveur sur la table existante
```

`assets/app.js`, `index.html` et `sw.js` sont aussi modifiés. L’archive inclut l’ensemble de l’interface fusionnée, le suivi STI, les référentiels et les huit PDF ajoutés précédemment. Elle contient un manifeste SHA-256 et un diff des fichiers d’origine modifiés.

Référence du code d’origine utilisé pour construire le paquet : commit `890e66c183d1bfcca9e926b09102cc3a23a1056c`. **Si le dépôt a changé depuis, comparer les modifications avant de remplacer des fichiers.** Les ajouts ultérieurs au code ne sont pas automatiquement fusionnés par cette archive.

### D — Mettre tous les appareils à jour

1. Publier après validation sur la branche de test.
2. Dans la configuration Cloud, garder la table `espace_pedagogique`, l’URL et la clé publique du projet existant, activer **Accès protégé par mot de passe** et **Synchroniser automatiquement dans les deux sens**.
3. Mettre à jour les onglets et les applications installées sur **tous les appareils qui écrivent sur ce compte**, avant de reprendre un travail simultané.
4. Vérifier la version `v1.4.5-cahier-confirmation`, puis la connexion et la première association.

**Important : les anciens clients font des insertions directes et ne participent pas au verrou de synchronisation.** La protection contre les écritures concurrentes exige que tous les clients écrivains utilisent cette nouvelle version. Ne continuez pas à modifier les fiches dans un ancien onglet.

Pour les versions futures, une nouvelle interface complète est préparée en cache avant activation. Si un fichier obligatoire manque, l’ancienne version reste disponible hors ligne. La validation de la mise à jour est refusée tant qu’une saisie ou un échange est en cours.

### E — Valider dans votre environnement réel

Sur deux appareils de test ou avec des données réversibles et sauvegardées :

- modifier une fiche en ligne sur A et vérifier sa réception sur B ;
- couper Internet sur A, modifier et enregistrer, recharger hors ligne ;
- modifier un champ différent sur B, reconnecter A et vérifier que les deux changements sont conservés ;
- modifier le même champ sur les deux appareils et vérifier la demande de choix ;
- vérifier le fonctionnement des notes, présences, export et profil ;
- contrôler les journaux et droits de votre projet si une erreur serveur apparaît.

La connexion réelle, les permissions de votre projet et l’hébergement GitHub Pages restent **à valider au déploiement**. Les tests locaux ne remplacent pas cette étape.

## 4. Limites et précautions

- IndexedDB et le stockage local ne remplacent pas une sauvegarde indépendante. Une suppression des données du navigateur, un mode privé ou une éviction par le système peuvent les effacer. Exporter régulièrement le JSON et les versions locales.
- Les copies locales ne sont pas chiffrées par l’application. Sur un appareil partagé, protéger la session système et les fichiers exportés, notamment ceux contenant des notes ou des présences.
- Le cache concerne l’interface et les ressources statiques, **pas les appels Cloud ou les jetons d’authentification**. Les jetons restent gérés par le mécanisme de connexion existant ; ils ne sont pas copiés dans les archives de conflit.
- Les PDF ne bloquent pas la préparation de l’interface. Leur absence est signalée par le compteur. Le bouton de retéléchargement permet de rafraîchir les documents disponibles. Les outils OCR restent des ressources chargées à la demande ; leur fonctionnement hors ligne nécessite leur téléchargement préalable.
- En cas de manque de stockage, exporter les données et traiter l’alerte avant de poursuivre ; ne pas vider le site tant que des changements sont en attente.
- L’indication **À jour** correspond au dernier échange confirmé, pas à une garantie qu’aucun autre appareil ne modifiera ensuite le Cloud.
- La synchronisation utilise des instantanés avec fusion, pas une coédition caractère par caractère. Une fenêtre de saisie ouverte retarde la réception pour protéger le brouillon.

## 5. Ce qui reste conservé de l’interface et du suivi STI

- **Connexion / compte, Cloud, envoyer, recevoir, imprimer et exporter** dans la barre permanente sur ordinateur, et dans le volet **Compte & sauvegarde** dépliable sur téléphone ; profil, administration, installation selon navigateur et déconnexion restent accessibles.
- **Emploi du temps** et **Répartition — 1er / 2e / 3e trimestre** directement visibles dans le menu.
- Les cinq écrans du modèle : tableau de bord, suivi des cours, fiche papier, avancement et calendrier des devoirs, reliés aux données réelles ; les outils STI existants restent accessibles.
- **3SI1 en bleu, 4SI2 en vert**. Identifiants et clés historiques `classe|numéro` conservés.
- Deux groupes de 2 h par classe et par jour, avec **suivi partagé** : 3SI1 mardi 08–12 et jeudi 13–17 ; 4SI2 lundi/vendredi 08–12. Cela représente 4 h par groupe et 8 h enseignant par semaine pour chaque classe.
- Référentiels séparés : **288 entrées 3SI1**, **333 entrées 4SI2**. Une notion compte une seule fois dans la couverture, uniquement si cochée dans une séance explicitement assurée et non future. Le taux mesure les tableaux du livre, pas tout le programme ni la maîtrise des élèves.
- Aucun historique fictif, aucune coche ajoutée automatiquement. Les préparations et propositions ne certifient pas le contenu réellement enseigné.
- PHP en 4SI2 à partir du **9 octobre 2026**, DC1 au **2 novembre 2026** ; calendrier tunisien et propositions déjà préparés conservés. Les titres personnalisés ne sont pas remplacés automatiquement.
- Les fiches, notions, horaires, profil, classes, élèves, épreuves, notes et présences gardent leur structure métier. Le nouveau stockage IndexedDB ajoute des métadonnées de synchronisation et des copies de secours, pas une nouvelle base métier distante.

## 6. Vérifications locales

**Correction 1.4.5 :** 30 contrôles du Cahier réussis : filtre par défaut, exclusion des séances assurées/reportées et des dates non passées, ordre décroissant, classes et trois trimestres, historique complet, confirmation/report/décochage par le formulaire natif, conservation des champs supplémentaires, cas vide et mobile sombre à 320/390 px. Les suites d’interface (86), de mode clair/sombre (45) et des commandes essentielles (33) ont aussi été relancées avec succès. Aucun changement au SQL ou au moteur de synchronisation.

**Ajout 1.4.4 :** 34 contrôles du volet mobile réussis : repli par défaut, boutons accessibles après ouverture, clavier, états réseau, mode sombre, passage mobile/ordinateur, hauteur réduite de 393 à 187 px, écrans étroits/courts et données inchangées. Les suites des commandes essentielles (33, adaptées au volet), fusion d’interface (86), clair/sombre (45), cloche (27) et trimestres (38) ont été relancées avec succès. Aucun changement au moteur de synchronisation ni au SQL dans cette version.

**Correction 1.4.3 :** 45 contrôles du mode clair/sombre réussis : bascule, absence d’ouverture du Cloud, conservation du choix, treize vues, formulaires, clavier, mobile, impression claire et données inchangées. Les 10 contrôles de cache/mise à jour incluent un véritable rechargement hors ligne en mode sombre. Les suites synchronisation simulée (30), commandes essentielles (33), fusion d’interface (86), cloche (27) et tri des cours (12) ont été relancées avec succès. Aucune opération sur la base ou le dépôt réels.

**Ajout 1.4.2 :** 27 contrôles de la cloche réussis (compteur, animation, liste, confirmation/décochage, changement de date, mobile, pause, réduction des animations, aucune écriture automatique). Les 33 contrôles des commandes essentielles, les 86 contrôles de fusion et les 12 contrôles du tri des cours ont été relancés avec succès. La synchronisation et le SQL ne changent pas dans cet ajout.

**Correction 1.4.1 :** 12 contrôles ciblés ont réussi (ordre complet sur toutes les pages, deux classes, recherche, CSV, séance du jour, début/fin d’année, mobile et données inchangées). La suite de fusion de 86 contrôles a également été relancée avec succès. Les autres résultats ci-dessous proviennent de la validation 1.4.0 ; le moteur de synchronisation n’a pas été modifié par cette correction.

| Suite | Résultat |
|---|---:|
| Fusion trois voies, ajouts, suppressions, listes par ID, choix explicites | 213 contrôles réussis |
| Deux navigateurs isolés, réseau coupé, conflits, CAS, comptes, onglets | 30 contrôles réussis |
| Service worker réel : rechargement hors ligne, mise à jour incomplète, validation sans perte | 9 contrôles réussis |
| Fonction SQL sur PostgreSQL local PGlite, schéma du dépôt et RLS | 13 contrôles réussis |
| Commandes essentielles ordinateur/mobile | 33 contrôles réussis |
| Cinq écrans fusionnés et treize vues ordinateur/mobile | 86 contrôles réussis |
| Trimestres, emploi du temps et navigation | 38 contrôles réussis |
| Régression du suivi des notions et conservation des données | 19 contrôles réussis |

Les échanges Cloud de navigateur ont été **simulés**, sans URL, clé ou données réelles de votre projet. Le test SQL local vérifie l’exécution, le refus d’un identifiant périmé et l’isolation des propriétaires ; il ne reproduit pas deux connexions PostgreSQL concurrentes réelles. Le scénario navigateur force une collision de version et vérifie la reprise.

Le banc de test utilise le véritable service worker et un serveur sans accès à Supabase. Les huit PDF ajoutés sont disponibles dans ce banc ; huit anciens PDF non copiés dans l’environnement local y retournent 404, sans empêcher le cache de l’interface. Leur disponibilité réelle doit être contrôlée via le compteur après publication.

Aucune donnée de test, configuration privée ou dépendance du banc de test n’est incluse dans l’archive. L’aperçu local ne charge pas votre sauvegarde : des compteurs à zéro n’indiquent pas une suppression de vos données.

## 7. Retour arrière

Conserver tous les exports et les deux versions des conflits. Ne supprimer ni la table, ni les instantanés, ni le stockage du navigateur.

Un retour à l’ancien code réintroduit son comportement d’envoi direct : désactiver les échanges automatiques et cesser les modifications simultanées avant cette opération. Ne pas mélanger durablement anciens et nouveaux clients écrivains.

La commande de retrait de la fonction SQL figure en commentaire dans le script ; **ne pas l’exécuter tant que cette version est utilisée**. Garder la fonction en place ne supprime aucune donnée et n’oblige pas à l’utiliser.
