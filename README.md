# Mousom.OS — Interactive AI/ML Portfolio

A production-ready, one-page portfolio for **Mousom Koley**, positioned for:

- AI/ML Software Engineer
- Python Developer
- Generative AI Developer
- Data Analyst
- Machine Learning Engineer

The interface is intentionally original. It uses a cinematic dark visual system, glass panels, an animated neural canvas, a rotating intelligence core, project-card tilt, responsive motion, recruiter/developer modes, project filters and a `Ctrl + K` command palette.

## Included portfolio content

- Professional summary and target roles
- Python-first technical stack
- AI/ML, data analytics, database and AWS skills
- Seven linked GitHub projects
- Education and Anudip training
- Leadership and hackathon activity
- Completed-learning section
- IBM/Oracle credential roadmap
- Public email and phone contact
- Downloadable PDF résumé
- Optional professional photograph stored but not displayed

## Run locally

### Requirements

- Node.js 20 or newer
- npm
- Git
- Visual Studio Code or another editor

### Commands

```bash
npm install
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

Both linting and the production build were successfully tested before delivery.

## Main files to edit

| File | Purpose |
|---|---|
| `data/portfolio.ts` | Name, links, skills, projects, credentials, locations and timeline |
| `app/page.tsx` | Page sections and interaction logic |
| `app/globals.css` | Visual design, responsive behaviour and animation |
| `public/resume/Mousom_Koley_Resume.pdf` | Downloadable résumé |
| `public/profile/photo-optional.jpeg` | Optional photo, currently not shown |

## Updating a project

Open `data/portfolio.ts`, locate the project and edit:

```ts
{
  title: "Project name",
  repo: "https://github.com/...",
  recruiterSummary: "Business-facing description",
  developerSummary: "Technical description",
  impact: "Outcome or value",
  stack: ["Python", "Streamlit"],
  highlights: ["Feature one", "Feature two"]
}
```

## Updating credentials

The public site separates:

- `credentials.completed`: learning already listed on the current résumé
- `credentials.roadmap`: future IBM and Oracle targets

Move an item from the roadmap into completed only after completing it. Credential IDs and verification links are intentionally not displayed in this version.

## Deployment

Use the detailed guide in:

```text
DEPLOYMENT_GUIDE.md
```

The simplest free deployment is GitHub + Vercel.
