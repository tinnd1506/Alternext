# ALTERNEXT — Framing Dossier

> Rendu ESP Idéation · Epitech Paris · T7 · MSC 1 · `docs/ideation/framing.md`
> Statut des preuves : **hypothèses de départ + protocole de terrain** (voir [terrain.md](terrain.md)). Chaque affirmation « terrain » est marquée **[à valider]** tant qu'un entretien daté ne l'a pas confirmée.

---

## 1. Le problème central

**Chercher une alternance est un second job, et il est mal outillé.**

L'étudiant·e en alternance cherche seul·e, avec des tableurs, des onglets et des messages LinkedIn. Trois frictions reviennent :

| # | Douleur | Trace / preuve |
|---|---------|----------------|
| 1 | **Des offres partout, aucun fil unique** : job boards, sites d'écoles, réseaux, bouche-à-oreille. | Observation des contournements (tableurs, messages) **[à valider : entretiens]** |
| 2 | **Aucun suivi clair** : dizaines de candidatures, relances oubliées. | Témoignage public : une étudiante a « arrêté son tableau Excel à 200 candidatures » ([L'Étudiant](https://www.letudiant.fr/etudes/alternance/alternance-les-etudiants-sans-reseau-professionnel-ont-l-impression-d-avoir-ete-exclus-du-marche.html)) |
| 3 | **Les meilleures offres ne sont pas publiées** : le marché caché profite d'abord à ceux qui ont un réseau. | 41 % des recrutements via des offres non publiées en 2020 (Randstad SmartData, cité par L'Étudiant) ; La bonne alternance reconnaît que ce marché profite d'abord aux candidats ayant un réseau ([à propos](https://labonnealternance.apprentissage.beta.gouv.fr/a-propos)) |

**Contexte de marché (sourcé)** : les contrats d'alternance débutés en 2025 ont baissé de 4,4 % (ministère du Travail, via L'Étudiant) et le nombre d'apprentis du supérieur a reculé de 4 % en 2025, première baisse depuis 2012 (SIES, via [L'Étudiant](https://www.letudiant.fr/etudes/alternance/le-nombre-d-apprentis-recule-en-2025-une-premiere-depuis-la-creation-de-l-apprentissage.html)). Plus de concurrence entre candidats = plus d'effort par contrat signé.

**Coût de l'échec** : un étudiant sans employeur peut devoir payer ses frais de scolarité (cas cité : 13 000 € pour un M2) ou abandonner.

---

## 2. Personas cibles

> Les personas sont des **hypothèses de segmentation** à confirmer par les entretiens Mom Test.

| Persona | Qui | Journée type | Contournement actuel et limites |
|---|---|---|---|
| **Léa — la chercheuse sans réseau** *(segment prioritaire)* | Étudiante Epitech Paris, MSC 1, cherche une alternance dev/IA dès sept. 2027, aucun contact en entreprise | Soir et week-end : 5 sites, copier-coller de CV, une lettre par offre | Tableur → relances oubliées ; candidatures génériques → peu de réponses ; ne voit pas les offres cachées |
| **Karim — le candidat pressé** | Étudiant en bac+3/bac+5 qui jongle cours, projets et recherche | Postule à la chaîne, 10 min par offre | Modèles de CV non adaptés ; pas de préparation d'entretien structurée |
| **Sana — la candidate en réorientation** | Rejoint une filière tech, profil atypique | Ne sait pas quelles offres lui correspondent vraiment | Se fie à l'intitulé ; passe à côté d'offres compatibles |

**Segment ciblé en premier : Léa.** Raisons : (1) accessible dès maintenant (toute la promo Epitech Paris cherche une alternance), (2) douleur forte et mesurable, (3) l'étudiant est le seul payeur au démarrage (abonnement mensuel), (4) cycle de validation très court.

*Utilisateur unique au quotidien : l'étudiant. Écoles/CFA et entreprises sont des partenaires, pas des utilisateurs, et n'entrent qu'au semestre 2.*

---

## 3. Proposition de valeur

**En termes fonctionnels** — ALTERNEXT est un copilote IA qui prend le relais en quatre gestes :

1. **Trouver** : un fil unique d'offres (publiées + cachées), noté selon filière, zone, calendrier, compétences ; alertes uniquement sur les bons matchs.
2. **Postuler** : CV adapté à l'offre, lettre de motivation et réponses aux e-mails, prêts à envoyer.
3. **Suivre** : pipeline de candidatures, synchronisation de la boîte mail, rappels automatiques.
4. **Préparer** : questions probables et entretiens passés fournis par la communauté ; mise en relation avec des alumni.

**Bénéfice opérationnel explicite (à mesurer)** :

- Temps par candidature : de ~30–45 min à **< 10 min** **[hypothèse à mesurer]**
- Zéro relance oubliée : 100 % des candidatures dans le pipeline avec rappel
- Offres cachées visibles : au moins une candidature spontanée préparée par semaine
- Indicateur nord : **taux d'entretiens obtenus par candidature envoyée**, puis **taux de contrats signés**

**Hypothèse la plus risquée** : l'étudiant paiera-t-il un abonnement mensuel ? Testée en priorité (voir [terrain.md](terrain.md)).

---

## 4. Benchmark concurrentiel (synthèse)

Analyse complète : [analyse-existant-concurrents.md](analyse-existant-concurrents.md).

| Alternative | Type | Où elle échoue pour Léa | Pourquoi on l'utilise quand même |
|---|---|---|---|
| **La bonne alternance** (service public) | Direct | Agrège les offres mais ne suit pas, ne rédige pas, ne prépare pas. N'élimine pas l'avantage du réseau. | Gratuit, officiel, 1,5 M de candidatures spontanées envoyées |
| **Walt, JobTeaser, Welcome to the Jungle, Indeed, LinkedIn** | Direct (jobboards) | Un onglet de plus ; pas de suivi unifié ; pas d'adaptation CV/lettre | Audience massive, offres exclusives, relation école |
| **Rezi, Teal, Huntr** | Indirect (copilotes anglo-saxons) | Pensés pour le marché US : pas de calendrier scolaire, pas d'alternance, pas d'école dans la boucle | CV builder abouti, tracker propre, marque connue |
| **Tableur / Notion + ChatGPT** | Indirect (contournement) | Tout est manuel : pas de rappels, pas de match, données éparpillées | Gratuit, flexible, déjà maîtrisé |
| **Réseau, cooptation, service carrière** | Indirect | Ne passe pas à l'échelle ; inégal selon le réseau | Confiance, taux de conversion élevé |

**Notre angle** : l'alternance en France — calendrier scolaire, école dans la boucle, profils très juniors, données publiques gratuites.

---

*Sources et références détaillées : [analyse-existant-concurrents.md](analyse-existant-concurrents.md). Dernière mise à jour : 6 décembre 2026.*
