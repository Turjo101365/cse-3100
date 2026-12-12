<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg?v=2">
    <img alt="CSE-3100: Web application development with DevOps — Purrfect Adoption." src="docs/brand/banner-light.svg?v=2" width="100%">
  </picture>
</p>

<h1 align="center">CSE-3100 · Purrfect Adoption</h1>

<p align="center">Web application development with DevOps: course material and the <i>Purrfect Adoption</i> debugging challenge, a deliberately broken React cat-adoption site to fix and extend</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB" alt="React 18">
  <img src="https://img.shields.io/badge/React%20Router-6-CA4245?logo=reactrouter&logoColor=white" alt="React Router 6">
  <img src="https://img.shields.io/badge/Vite-build-646CFF?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/GitHub%20Actions-Pages-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions to Pages">
  <img src="https://img.shields.io/badge/Netlify-config-00C7B7?logo=netlify&logoColor=white" alt="Netlify config">
</p>

<p align="center">My fork of the <b>CSE-3100</b> course repository at AUST.</p>

| | |
|---|---|
| **Course** | CSE-3100 · Web application development with DevOps · AUST |
| **Repository** | <https://github.com/Turjo101365/cse-3100> |

<p align="center">
  <img src="docs/screens/pages/home.webp" width="1200" alt="Purrfect Adoption home page">
</p>

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [The assignment](#the-assignment)
- [Quick start](#quick-start)
- [Deploy](#deploy)
- [Limitations](#limitations)
- [Credits](#credits)
- [Team](#team)

## Overview

The course repository holds lecture and assignment code, one branch per lecture or assignment. The main exercise here is *Purrfect Adoption*: a cat-adoption site whose layout, routing, data fetching and rendering were broken on purpose, to be debugged and then extended with new features.

One rule holds everywhere: **fix the existing code, do not rewrite it from scratch**, and pay attention to console warnings (keys, props).

### Key features

- **Home:** featured cats with photos.
- **Available cats:** the full list, with breed shown for each cat.
- **Filters:** a breed dropdown and a name search box.
- **About and Contact:** two new pages.
- **Course branches:** `git checkout <branch-name>` to move between lectures and assignments.

## Screenshots

Every page, one picture each. Captured from a local run of the `assignment-1-124` branch, with `<BrowserRouter>` wrapped around `<App />` (both branches currently leave it out).

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/home.webp" alt="Home"><br><sub><b>Home</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/available-cats.webp" alt="Available cats"><br><sub><b>Available cats</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/about.webp" alt="About"><br><sub><b>About</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/contact.webp" alt="Contact"><br><sub><b>Contact</b></sub></td></tr>
</table>

## Architecture

```mermaid
flowchart LR
    R["React Router"] --> L["BaseLayout<br/>navigation"]
    L --> H["Home"]
    L --> A["AvailableCats<br/>breed filter · name search"]
    L --> AB["About"]
    L --> C["Contact"]
    H --> I["Cat images<br/>(TheCatAPI CDN)"]
    A --> I
```

| File | Responsibility |
|---|---|
| `src/main.jsx`, `src/App.jsx` | Entry point and routes |
| `src/views/BaseLayout.jsx` | Shared layout and navigation |
| `src/views/Home.jsx` | Featured cats |
| `src/views/AvailableCats.jsx` | Cat list, breed filter and search |
| `src/views/About.jsx`, `Contact.jsx` | New pages |
| `src/index.css` | Layout and styles |
| `.github/workflows/deploy.yml`, `netlify.toml` | GitHub Pages workflow and Netlify build config |

## The assignment

| # | Task | File | Marks |
|---|---|---|---|
| 1 | Fix the layout (Flexbox / Grid; the brief hints at Bootstrap) | `index.css` | 2 |
| 2 | Fix the React Router setup | `BaseLayout.jsx` | 2 |
| 3 | Fix the `useEffect`, the fetch and state updates | `Home.jsx` | 1 |
| 4 | Fix the JSX and the list rendering | `AvailableCats.jsx` | 1 |
| 5 | Add a breed for each cat (Sphynx, Peterbald, Birman, Abyssinian, Persian, Bengal, Siamese) | cats list | 1 |
| 6 | Add a breed dropdown and a name search on Available cats | `AvailableCats.jsx` | 2 |
| 7 | Add About Us and Contact Us pages | new views | 1 |

Course marks: attendance 20 %, assignment 10 %, proposal 5 %, two project checkpoints 15 % each, final project 20 %, lab exam 15 %.

## Quick start

```bash
npm install
npm run dev
npm run build    # production build in dist/
```

## Deploy

| Part | Service | Notes |
|---|---|---|
| Site | GitHub Pages | `deploy.yml` builds with Node 18 on pushes to `main` |
| Site (alternative) | Netlify | `netlify.toml`: `npm run build`, publish `dist`, Node 18; `public/_redirects` for client-side routes |

## Limitations

- Coursework: the cat data is a fixed sample list with images from TheCatAPI CDN.
- The screenshots were taken from the `assignment-1-124` branch with `<BrowserRouter>` added around `<App />`; `master` already routes `/`, `/about`, `/available-cats` and `/contact`.

## Credits

- Course: CSE-3100, Ahsanullah University of Science and Technology. Original course write-up and challenge brief: [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).
- Code citations: [Code Citations.md](%23%20Code%20Citations.md).
- Open-source packages: React, React Router, Vite.
- License: none yet; all rights reserved by the authors until one is added.

## Team

| Name | Role | GitHub |
|---|---|---|
| Tanmoy Chowdhury Turjo | Student | [@Turjo101365](https://github.com/Turjo101365) |

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>
