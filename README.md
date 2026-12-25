# Mousom.OS · Interactive portfolio

[Live portfolio](https://mousom-os-portfolio.vercel.app/) · [Résumé](public/resume/MOUSOM_OPTIMALRESUME.pdf) · [Homepage](app/page.tsx) · [Project data and interactions](public/portfolio.js)

Mousom Koley’s Next.js portfolio gives each project two views. Recruiter mode summarizes the problem and outcome. Developer mode shows how the implementation works.

The canvas animation runs behind translucent panels. Visitors can pause it or use their system’s reduced motion setting. Press **Ctrl+K** or **Cmd+K** to search, then select a project or section.

## Run locally

### Requirements

- Node.js 24.x
- npm
- Git
- Visual Studio Code or another editor

### Commands

```bash
npm ci
npm run dev
```

Open [the development server](http://localhost:3000).

### Production checks

```bash
npm run lint
npm run build
npm start
```

## Main files to edit

| File | Purpose |
|---|---|
| `app/page.tsx` | Profile, navigation, links, skills, education, credentials and contact details |
| `app/globals.css` | Glass effects, typography, responsive layouts and motion preferences |
| `public/portfolio.js` | Project data, illustrations, filters, quick access, navigation and canvas animation |
| `public/resume/MOUSOM_OPTIMALRESUME.pdf` | Downloadable résumé |
| `public/mark.svg` | Monogram and site icon |
| `public/fonts/` | DM Sans web fonts and license |

Edit the `work` array in `public/portfolio.js` to update a project. Each record contains the title, category, recruiter summary, developer summary, technologies and GitHub repository name. A new project also needs a matching illustration and palette in `art()`. The previous components and `data/portfolio.ts` are no longer used by the homepage.

## Deployment

Check the Vercel preview on the feature branch before merging into the production branch. Test both project views, search, résumé download, mobile navigation and motion controls.
