# Ashford Rebelo — Portfolio

A responsive, single-page portfolio built with React and Vite. It presents Ashford's experience, projects, technical skills, education, awards, and contact links.

**Live site:** [ashfordr.github.io/Portfolio](https://ashfordr.github.io/Portfolio/)

## Features

- Responsive layout with sections for experience, projects, skills, education, awards, and contact
- Dark mode with the selected theme saved in browser storage
- Experience duration calculated from the role start date
- GitHub Pages deployment through GitHub Actions

## Requirements

- Node.js 22 or later
- npm

## Run locally

```bash
git clone https://github.com/AshfordR/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

## Test and build

Run the experience-duration tests:

```bash
node --test tests/experience.test.js
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Deployment

The [Build and Deploy Portfolio workflow](.github/workflows/deploy.yml) runs on pushes to `main` and pull requests targeting `main`. It tests and builds the app for both; pushes to `main` also deploy to GitHub Pages. The workflow can also be started manually from the repository's Actions tab.

Vite's base path is configured for the `Portfolio` repository in [`vite.config.js`](vite.config.js).
