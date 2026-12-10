# Sudhir Gupta — Developer Portfolio

Personal portfolio built with **React 18 + Vite**. Dark/light themes, live GitHub data
(public REST API, no tokens), accessible and responsive, deployed to **GitHub Pages**
with GitHub Actions.

## Features
- Hero, About, Skills, Featured Projects, live GitHub section, Experience, Contact, Footer
- Live repositories, stats and language filters from the GitHub REST API (cached 30 min)
- Dark/light theme (remembered), mobile menu, scroll reveals, subtle cursor glow
- Contact form with validation (opens your mail app — no backend, no secrets) and copy-email
- SEO meta tags, Open Graph, JSON-LD, `robots.txt`, respects `prefers-reduced-motion`

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # test the production build
```

## Edit your content
Everything is in **`src/data/profile.js`**: bio, skills, projects, timeline, certificates.
Items marked `TODO` are placeholders (e.g. the Hyperlocal Shop project's description and tech stack).

- **Project screenshots:** put an image in `public/` (e.g. `public/findmydoctor.webp`) and set `image: './findmydoctor.webp'`.
- **Live demo:** set `liveUrl` on a project; until then it shows "Demo coming soon".
- **Profile photo:** put `photo.webp` in `public/` and set `avatar: './photo.webp'`.
- **Résumé:** replace `public/resume.pdf`.

## Deploy to GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/Sudhir7pro/portfolio.git
git push -u origin main
```
Then on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
Your site will be at `https://sudhir7pro.github.io/portfolio/`.

For the shorter URL `https://sudhir7pro.github.io/`, name the repository `Sudhir7pro.github.io` instead.
