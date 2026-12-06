# Faisabilité d'ALTERNEXT

*Preuve par l'exemple : le [site vitrine](../../index.html) et son prototype interactif sont déployés sur GitHub Pages.*

## 1. Faisabilité technique

| Brique | Approche | Maturité |
|---|---|---|
| **Radar d'offres** | API officielle [La bonne alternance](https://www.data.gouv.fr/dataservices/api-la-bonne-alternance) (gratuite, accès sur demande) → nettoyage/dédoublonnage → scoring IA (filière, zone, calendrier, compétences) → alertes sur bons matchs uniquement | Élevée : données publiques, pipeline classique |
| **Studio IA** | LLM via API + profil étudiant structuré + offre → CV et lettre ; évaluation par grille et relecture humaine | Élevée : cas d'usage standard des LLM ; risque = qualité et hallucinations |
| **Suivi** | Pipeline de candidatures, rappels, synchro boîte mail | Moyenne : OAuth Gmail/Outlook ; certains accès « restreints » exigent une vérification de sécurité côté fournisseur → plan B : transfert d'e-mails / saisie assistée |
| **Préparer** | Banque de questions curée, retours d'entretien contribués, alumni (S2) | Moyenne : le défi est la **masse critique communautaire**, pas la technique |

**Architecture cible (simple, éprouvée)** : front web/mobile → API REST → file de tâches (collecte, génération) → base relationnelle + stockage de documents → service LLM. Hébergement UE.

## 2. Faisabilité données et juridique

- **RGPD** : un CV est une donnée personnelle ; consentement explicite, minimisation, hébergement UE, droit à l'effacement. **Aucun CV partagé avec une entreprise ou une école sans accord de l'étudiant.**
- **CGU des sources** : départ sur des API officielles ; pas de scraping de plateformes qui l'interdisent.
- **Règlement européen sur l'IA** : les systèmes utilisés pour **trier ou filtrer des candidatures côté recruteur** relèvent des usages à haut risque. Notre produit étudiant est moins exposé, mais la fonction « candidats pré-qualifiés » pour les entreprises (S2+) exigera gouvernance, transparence et supervision humaine. Le calendrier d'application est en cours d'ajustement : **[à revérifier avant S2]**.
- **Fraude** : fausses offres d'alternance signalées dans la presse → signalement utilisateur et croisement avec les sources officielles.

## 3. Faisabilité économique

| Payeur | Modèle | Quand | Hypothèse |
|---|---|---|---|
| Étudiant·e | Abonnement mensuel (freemium) | S1 | Il paiera si le temps gagné est visible : **hypothèse la plus risquée** |
| École / CFA | Licence liée au taux de placement | S2 | Elles veulent un taux de placement suivi en direct |
| Entreprise | Moins de tri : candidats pré-qualifiés | S2+ | Valeur à prouver, risque réglementaire |

Marché prouvé : les copilotes de recherche génèrent des revenus récurrents publics (Rezi ≈ 229 k$ de MRR, selon TrustMRR). Le nôtre vise un angle plus étroit mais sans équivalent : l'alternance en France.

## 4. Registre des risques

| Risque | Probabilité | Impact | Mitigation |
|---|:-:|:-:|---|
| L'étudiant ne paie pas | M | H | Test de prix dès S1, freemium, essai à l'entretien décroché |
| Qualité IA insuffisante (CV/lettres génériques) | M | H | Grille d'évaluation, relecture, jeux de tests, boucle de retour utilisateur |
| Données périmées ou frauduleuses | M | M | API officielles, signalement, fraîcheur affichée |
| Accès mail bloqué (OAuth) | M | M | Plan B sans synchro (transfert d'e-mails) |
| Masse critique communautaire | H | M | Démarrer par la promo Epitech Paris, contenus semés par l'équipe |
| Saisonnalité | H | M | Extension stages/premiers emplois (S4), contenu hors pic |
| Conformité IA/RGPD | M | H | Privacy by design, DPO étudiant, audit avant S2 |
| Charge d'équipe | B | M | 7 rôles, lots indépendants, [plan détaillé](charge-de-travail.md) |

## 5. Preuves de faisabilité déjà disponibles

- ✔ Site vitrine déployé sur GitHub Pages avec **prototype interactif** (Trouver, Postuler, Suivre, Préparer)
- ✔ Pitch de 5 slides ([présentation](presentation.md)) ; affiche et teaser : à déposer dans `docs/affiche/` et sur la plateforme innovation
- ✔ Benchmark sourcé, framing, protocole de terrain
- ➜ Prochaine étape : accès API La bonne alternance, 20 entretiens Mom Test, premier prototype de scoring
