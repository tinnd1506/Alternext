# Analyse de l'existant et des concurrents

*ESP Idéation · ALTERNEXT · dernière vérification des sources : 6 décembre 2026*

## 1. Méthode

Cartographie en trois cercles : **(A)** services publics et jobboards de l'alternance en France, **(B)** copilotes de recherche d'emploi (surtout anglo-saxons), **(C)** contournements manuels. Pour chacun : ce qu'il fait, où il échoue pour notre persona prioritaire (étudiant·e Epitech sans réseau), ce qui fait qu'on l'utilise quand même. Les chiffres sont sourcés ; ce que nous n'avons pas pu vérifier est marqué **[non vérifié]**.

## 2. Cercle A — l'alternance en France

| Acteur | Ce qu'il fait (vérifié) | Limites pour notre persona | Pourquoi on y reste |
|---|---|---|---|
| **La bonne alternance** — service public édité par la DGEFP | Agrège les offres du site et de partenaires (France Travail, Hellowork) ; identifie des entreprises susceptibles de recruter sans offre publiée ; **> 1,5 M de candidatures spontanées envoyées en 2026** ; gratuit ; API ouverte. [À propos](https://labonnealternance.apprentissage.beta.gouv.fr/a-propos) · [data.gouv](https://www.data.gouv.fr/dataservices/api-la-bonne-alternance) | Ne garantit pas de contrat ; **1 offre partenaire sur 5 n'a pas passé les contrôles** (fév. 2025 – oct. 2026) ; le marché caché « profite d'abord aux candidats ayant un réseau » ; ni suivi avancé, ni CV/lettre sur mesure, ni préparation. | Gratuit, officiel, visible depuis Parcoursup / Mon Master / Onisep. **C'est aussi notre source de données** : un complément, pas un rival frontal. |
| **Walt** | Plateforme d'alternance fondée en 2018 par six réseaux d'écoles ; gratuite ; met en relation jeunes, entreprises et CFA. [TourMaG](https://www.tourmag.com/Walt-la-plateforme-dediee-au-recrutement-d-alternants_a99418.html) (chiffres 2019, possiblement dépassés) | Orientée information + matching par la plateforme ; pas d'outillage de candidature ni de suivi côté étudiant. | Réseau d'écoles et de CFA. |
| **JobTeaser** | Plateforme carrière des écoles, avec offre « recrutement alternant » côté entreprises. [JobTeaser](https://www.jobteaser.com/fr/corporate/recrutement-alternant) | Dépend de l'abonnement de l'école ; vue « jobboard », pas copilote. | Accès fourni par l'école ; offres exclusives. |
| **Welcome to the Jungle** | Page dédiée aux offres en alternance et contenus carrière. [WTTJ](https://www.welcometothejungle.com/fr/pages/emploi-alternance) | Un job board de plus ; pas de pipeline unifié multi-sources. | Marque employeur forte, contenu riche. |
| **Indeed, LinkedIn, Hellowork, France Travail** | Jobboards généralistes avec filtre alternance **[généralités, non détaillées ici]**. | Filtres peu adaptés au calendrier scolaire ; aucune aide à la rédaction ni à la préparation d'entretien dans le même flux. | Audience massive. |

> **Signal de marché** : L'Étudiant rapporte des étudiants ciblés par de fausses offres d'alternance ([article](https://www.letudiant.fr/etudes/alternance/je-suis-encore-sous-le-choc-les-etudiants-cibles-des-arnaques-et-fausses-offres-de-contrats-d-alternance.html)). La confiance dans les sources est donc un critère produit, d'où notre départ sur des **API officielles**.

## 3. Cercle B — copilotes de recherche d'emploi

| Acteur | Positionnement | Limites pour l'alternance en France | Pourquoi on l'utilise |
|---|---|---|---|
| **Rezi** | Constructeur de CV optimisé ATS + outils IA | Marché US ; pas d'offres d'alternance, pas de calendrier scolaire. MRR public ≈ **229 k$** (TrustMRR, cité dans le deck) | CV builder abouti |
| **Teal** | Tracker de candidatures + CV builder + extension navigateur | Orienté emploi anglophone ; pas d'école dans la boucle. | Suivi propre, extension Chrome |
| **Huntr** | Tableau de suivi de candidatures + outils IA | Idem ; pas de découverte d'offres propre à l'alternance. | Tracker visuel |
| **Dataford** | Copilote de recherche ; MRR public ≈ 38 k$ (deck) | Hors France / alternance **[détails produit non vérifiés]** | — |
| **DirectRoles** | MRR public ≈ 29 k$ (deck) | **[non vérifié en détail : cité uniquement comme preuve de marché]** | — |

**Lecture** : le marché des copilotes payants existe (revenus récurrents publics), mais **aucun ne combine** *offres d'alternance françaises + calendrier scolaire + école dans la boucle + communauté d'anciens*.

## 4. Cercle C — les contournements

| Contournement | Pourquoi ça marche | Où ça casse |
|---|---|---|
| Tableur / Notion | Gratuit, souple | Zéro rappel, zéro match, saisie manuelle |
| ChatGPT pour les lettres | Rapide | Pas de contexte (offre, profil, historique) ; qualité inégale ; pas de suivi |
| Messages LinkedIn, cooptation | Confiance, conversion élevée | Inégal selon le réseau ; ne passe pas à l'échelle |
| Service carrière de l'école | Accompagnement humain | Ressources limitées, peu de personnalisation |

## 5. Matrice de comparaison

| Critère | ALTERNEXT | La bonne alternance | Jobboards | Rezi / Teal / Huntr | Tableur + IA |
|---|:-:|:-:|:-:|:-:|:-:|
| Offres d'alternance FR | ✔ (via API) | ✔ | ✔ | ✘ | ✘ |
| Offres cachées / candidature spontanée | ✔ | ✔ (partiel) | ✘ | ✘ | ✘ |
| CV + lettre sur mesure par offre | ✔ | ✘ | ✘ | ✔ (CV) | ✔ (manuel) |
| Pipeline + rappels + synchro mail | ✔ | ✘ | ✘ | ✔ (tracker) | ✘ |
| Préparation d'entretien communautaire | ✔ | ✘ | ✘ | ✘ | ✘ |
| Calendrier scolaire / école dans la boucle | ✔ | ✘ | ✘ | ✘ | ✘ |
| Gratuit | ✘ (freemium visé) | ✔ | ✔ | ✘ | ✔ |

*Lecture honnête : ALTERNEXT ne gagne pas sur le prix ; il gagne sur l'intégration des quatre étapes pour un public précis. Les cases « ✔/✘ » des concurrents sont notre lecture à la date indiquée et doivent être revérifiées avant toute communication externe.*

## 6. Positionnement et risques

- **Notre angle** : l'alternance en France, étudiant comme utilisateur unique, écoles/CFA comme partenaires payants dès S2.
- **Limites assumées** : marché plus étroit que l'emploi généraliste ; offres saisonnières (pic de recrutement au printemps-été).
- **Risque concurrentiel** : La bonne alternance ou un jobboard pourrait ajouter un suivi. Parade : l'avantage est dans la **communauté** (questions, entretiens passés, alumni) et dans la qualité des candidatures produites.
- **Risque données** : CGU des sources et fraîcheur → API officielles d'abord.

## 7. Sources

- [La bonne alternance — à propos](https://labonnealternance.apprentissage.beta.gouv.fr/a-propos)
- [API La bonne alternance — data.gouv.fr](https://www.data.gouv.fr/dataservices/api-la-bonne-alternance)
- [Walt — TourMaG](https://www.tourmag.com/Walt-la-plateforme-dediee-au-recrutement-d-alternants_a99418.html)
- [JobTeaser — recrutement alternant](https://www.jobteaser.com/fr/corporate/recrutement-alternant)
- [Welcome to the Jungle — alternance](https://www.welcometothejungle.com/fr/pages/emploi-alternance)
- [L'Étudiant — recul de l'apprentissage 2025](https://www.letudiant.fr/etudes/alternance/le-nombre-d-apprentis-recule-en-2025-une-premiere-depuis-la-creation-de-l-apprentissage.html)
- [L'Étudiant — étudiants sans réseau](https://www.letudiant.fr/etudes/alternance/alternance-les-etudiants-sans-reseau-professionnel-ont-l-impression-d-avoir-ete-exclus-du-marche.html)
- [L'Étudiant — fausses offres](https://www.letudiant.fr/etudes/alternance/je-suis-encore-sous-le-choc-les-etudiants-cibles-des-arnaques-et-fausses-offres-de-contrats-d-alternance.html)
- [Teal vs Huntr](https://www.tealhq.com/post/teal-vs-huntr) · [Rezi](https://rezi.ai/pricing) · MRR : TrustMRR (valeurs reprises du deck)
