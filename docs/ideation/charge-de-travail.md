# Charge de travail — 7 membres, 2 ans

*Horizon : 4 semestres (S1 → S4), dès septembre 2027. Un projet doit employer 7 membres pendant deux ans : voici les lots, par rôle.*

## Les 7 rôles

| # | Rôle | Responsabilité principale |
|---|---|---|
| 1 | **Product / PM** | Vision, backlog, tests terrain, métriques, arbitrages |
| 2 | **IA / LLM** | Scoring des offres, génération CV/lettres, évaluation, garde-fous |
| 3 | **Back-end** | API, pipeline de collecte, auth, intégrations (LBA, mail) |
| 4 | **Front / Mobile** | App web responsive puis mobile, notifications |
| 5 | **Data** | Nettoyage, dédoublonnage, entrepôt, analytics, tableaux de bord écoles |
| 6 | **UX / UI** | Recherche utilisateur, design system, onboarding, accessibilité |
| 7 | **Growth / Partenariats** | Acquisition étudiants, pilotes écoles/CFA, pricing, communauté |

## Lots de travail par semestre

| Lot | S1 — MVP | S2 — Pilote | S3 — Échelle | S4 — Extension |
|---|---|---|---|---|
| **Trouver** | Collecte API La bonne alternance, nettoyage, scoring v1, alertes | Offres entreprises partenaires, offres cachées (candidature spontanée) | Multi-sources, dédoublonnage avancé, géo-filtres nationaux | Stages, premiers emplois |
| **Postuler** | CV adapté + lettre (Studio IA v1) | Réponses e-mail, versions par profil, évaluation qualité | Personnalisation par école/filière | Portfolio, vidéo de présentation |
| **Suivre** | Pipeline Kanban, rappels | Synchro boîte mail (OAuth) | Analyses de funnel personnelles | Coach hebdo IA |
| **Préparer** | Banque de questions curées | Communauté : entretiens passés, modération | **Alumni** (mise en relation) | Simulateur d'entretien |
| **Plateforme** | Auth, RGPD, observabilité | Portail école/CFA (taux de placement) | Facturation B2B2C, SSO écoles | API partenaires |
| **Terrain & business** | 20+ entretiens, pilote 1 promo | 2–3 écoles/CFA, 1ʳᵉ licence | Expansion France | Pivot stages/emplois |

## Charge par rôle (ordre de grandeur)

| Rôle | S1 | S2 | S3 | S4 | Livrables clés |
|---|---|---|---|---|---|
| Product | ●●● | ●●● | ●●○ | ●●○ | Roadmap, OKR, protocole terrain |
| IA | ●●● | ●●● | ●●● | ●●○ | Scoring, génération, éval offline/online |
| Back-end | ●●● | ●●● | ●●● | ●●○ | API, intégrations, sécurité |
| Front / Mobile | ●●○ | ●●● | ●●● | ●●○ | Web app, app mobile |
| Data | ●●○ | ●●● | ●●● | ●●○ | Pipeline données, dashboards |
| UX / UI | ●●● | ●●○ | ●●○ | ●●○ | Recherche, design system |
| Growth | ●○○ | ●●● | ●●● | ●●○ | Acquisition, pilotes, pricing |

*● = charge soutenue (≥ 60 % du temps), ○ = charge partielle. Ordres de grandeur d'équipe, à affiner au kick-off.*

## Pourquoi c'est suffisant pour 2 ans

- **Quatre briques produit** indépendantes, chacune avec sa propre complexité (collecte, génération, synchronisation, communauté).
- **Trois couches de valeur** : étudiants (S1), écoles/CFA (S2), entreprises (S2+).
- **Dette réglementaire non triviale** : RGPD, protection des CV, et côté recruteur le règlement européen sur l'IA classe les systèmes de tri de candidats parmi les cas à haut risque (voir [faisabilité](faisabilite.md)).
- **Extension naturelle** : mêmes quatre piliers pour stages puis premiers emplois, sans changer d'architecture.

## Jalons

| Date cible | Jalon |
|---|---|
| Fin S1 | MVP Radar + Studio IA, première promo pilote, taux d'entretiens mesuré |
| Fin S2 | 2–3 écoles/CFA partenaires, première licence, communauté active |
| Fin S3 | Offre nationale, alumni, modèle B2B2C stabilisé |
| Fin S4 | Extension stages / premiers emplois, soutenabilité financière |

> **Si le projet n'est pas retenu** : l'équipe rejoint le Mercato et investit son énergie dans un autre projet.
