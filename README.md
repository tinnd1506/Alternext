# ALTERNEXT — Le copilote IA qui décroche ton alternance

Projet ESP Idéation · Epitech Paris · T7 · MSC 1. Site vitrine (GitHub Pages) + rendus demandés.

## Où est quoi (checklist ESP)

| Attendu | Fichier | Statut |
|---|---|---|
| Site vitrine (GitHub Pages) | `index.html` (+ `assets/`) | ✅ |
| Le 50 mots | [`docs/ideation/50-mots.md`](docs/ideation/50-mots.md) | ✅ |
| Analyse de l'existant et des concurrents | [`docs/ideation/analyse-existant-concurrents.md`](docs/ideation/analyse-existant-concurrents.md) | ✅ |
| Présentation | [`docs/ideation/presentation.md`](docs/ideation/presentation.md), `assets/deck/*.pdf` et `*.pptx` | ✅ |
| Affiche (GitHub) | [`docs/affiche/affiche.pdf`](docs/affiche/affiche.pdf) + [`assets/img/affiche.webp`](assets/img/affiche.webp) | ✅ |
| Framing dossier (à rendre sur innovation) | [`docs/ideation/framing.md`](docs/ideation/framing.md) | ⏳ |
| Teaser ≈ 2 min (à rendre sur innovation) | `assets/video/teaser.mp4` | ✅ déposé sur innovation et intégré au site |
| Charge de travail 7 membres / 2 ans | [`docs/ideation/charge-de-travail.md`](docs/ideation/charge-de-travail.md) | ✅ |
| Faisabilité | [`docs/ideation/faisabilite.md`](docs/ideation/faisabilite.md) | ✅ |
| Protocole terrain (Mom Test) | [`docs/ideation/terrain.md`](docs/ideation/terrain.md) | ✅ |

## Déployer en 3 minutes

```bash
./set-site.sh TON-USER-GITHUB alternext     # remplace les URLs (canonical, OG, sitemap, JSON-LD, liens)
git init && git add . && git commit -m "ALTERNEXT : site vitrine ESP"
git branch -M main
git remote add origin https://github.com/TON-USER-GITHUB/alternext.git
git push -u origin main
```

Puis sur GitHub : **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
Site : `https://TON-USER-GITHUB.github.io/Alternext/`

## Affiche et teaser

- ✅ Teaser : déposé sur innovation.epitech.eu et intégré au site (`assets/video/teaser.mp4`)
- ✅ Affiche : déposée dans `docs/affiche/affiche.pdf` + `assets/img/affiche.webp`

## SEO inclus

Titre et meta description, canonical, Open Graph + Twitter Card (`og-image.png`), JSON-LD (WebSite, Organization, SoftwareApplication, WebPage, FAQPage), `sitemap.xml`, `robots.txt`, `llms.txt`, `404.html`, manifeste, hreflang, HTML sémantique, images WebP avec dimensions, polices en `display=swap`, accessibilité clavier/ARIA, `prefers-reduced-motion`.
Après mise en ligne : ajouter le site dans Google Search Console et soumettre `sitemap.xml`.

## Honnêteté des données

Chiffres sourcés dans les docs. Les personas et les gains de temps sont des **hypothèses [à valider]** tant que le journal d'entretiens (`terrain.md`) n'est pas rempli. Les offres de la démo sont fictives.
