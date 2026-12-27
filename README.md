# AdrienTritarelli.github.io

Site personnel et CV en ligne (FR / EN) : https://adrientritarelli.github.io/

Construit avec [Astro](https://astro.build/) et déployé automatiquement sur GitHub Pages via GitHub Actions.

## Modifier le contenu

- Profil, présentation, formation, compétences, langues : [`src/data/profile.ts`](src/data/profile.ts)
- Projets sélectionnés et expériences : [`src/data/projects.ts`](src/data/projects.ts)
- CV PDF téléchargeable : remplacer `public/files/CV_Adrien_Tritarelli.pdf`
- Photo de profil : remplacer `public/images/profile.jpg`
- Favicon : remplacer `public/favicon.svg`

## Commandes locales

```bash
npm install
npm run dev      # Aperçu en direct sur http://localhost:4321
npm run build    # Compilation statique dans dist/
```

Tout `git push` sur la branche `main` déclenche automatiquement `.github/workflows/deploy.yml` et met à jour `https://adrientritarelli.github.io/`.
