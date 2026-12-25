# Mousom.OS — Interactive AI/ML Portfolio

A production-ready, one-page portfolio for **Mousom Koley**, positioned for:

- AI/ML Software Engineer
- Python Developer
- Generative AI Developer
- Data Analyst
- Machine Learning Engineer

A particle field moves behind translucent panels as visitors scroll through the page. The homepage includes a pause control and respects reduced motion preferences. Recruiter and Developer views offer different project descriptions. Use Ctrl+K or Cmd+K to search.

## Included portfolio content

- Professional summary and target roles
- Python-first technical stack
- AI/ML, data analytics, database and AWS skills
- Ten linked GitHub projects
- Education and Anudip training
- Leadership and hackathon activity
- Completed-learning section
- IBM/Oracle credential roadmap
- Public email and phone contact
- Downloadable PDF résumé
- Optional professional photograph stored but not displayed

## Run locally

### Requirements

- Node.js 20.x
- npm
- Git
- Visual Studio Code or another editor

### Commands

```bash
npm ci
npm run dev
```

Open:

```text
http://localhost:3000
```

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
