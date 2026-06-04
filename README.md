# Surendra Yenika — Portfolio

This repo is my personal portfolio site: one scrollable page where I introduce myself, show what I’ve built, and make it easy for recruiters or collaborators to reach me.

I wanted something that felt calm and polished—not another generic dark-mode template—so the layout uses a soft ivory palette, serif headings, and a bento-style grid for projects and experience.

**Live focus:** Full Stack Developer with AI — MERN apps, RAG/LLM work, and production deployments on Render and Streamlit.

Deploy Link:https://portfolio-ti86.onrender.com
---

## What’s on the site

- **Hero** — name, role, quick stats (CGPA, projects, internships)
- **About** — short bio and focus areas
- **Skills** — progress bars plus AI/ML, full-stack, and tooling tags
- **Projects** — 8 featured builds with GitHub and live demo links where available
- **Education** — IIIT Kottayam, B.Tech CSE
- **Experience** — OptionMate and QuickIntell internships (both completed)
- **Certifications** — React frontend certification
- **Contact** — email, phone, LinkedIn, GitHub, and a simple contact form (demo only until you wire up a backend)

---

## Tech stack

| Layer | Choice |
|--------|--------|
| UI | React 19 |
| Styling | Tailwind CSS 3 |
| Build | Vite 6 |
| Fonts | Cormorant Garamond, DM Sans, JetBrains Mono (Google Fonts) |

No backend in this repo—everything is static after `npm run build`.

---

## Run it locally

You’ll need **Node.js 18+** and npm.

```bash
# clone your fork or this repo, then:
cd portfolio
npm install
npm run dev
```

Open **http://localhost:5173** — Vite will hot-reload when you save files.

### Production build

```bash
npm run build
npm run preview
```

The built files land in `dist/`. Upload that folder to Netlify, Vercel, Render (static site), or GitHub Pages.

---

## How to customize (the important part)

Almost all copy lives in one file:

**`src/data/content.js`**

Update your name, tagline, email, projects, internships, skills, and links there. You usually don’t need to touch the React components unless you’re changing layout or adding a new section.

Other handy edits:

| What you want | Where to look |
|---------------|----------------|
| Colors, fonts, shadows | `tailwind.config.js` |
| Global styles, buttons, cards | `src/index.css` |
| Page title & SEO meta tags | `index.html` |
| Favicon | `public/favicon.svg` |
| Profile photo | `src/components/About.jsx` — swap the placeholder for an `<img src="..." alt="..." />` |

### Projects

Each project in `content.js` supports:

- `id` — matches the logo in `ProjectLogo.jsx`
- `link` — GitHub repo (or live site if there’s no repo)
- `liveDemo` — deployed URL (Render, Streamlit, etc.)

### Contact form

The form shows a success message locally but doesn’t send email yet. To make it real, hook it to [Formspree](https://formspree.io), EmailJS, or your own API.

---

## Project structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Sticky nav + mobile menu
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectLogo.jsx     # Per-project icons
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Reveal.jsx          # Scroll-in animation wrapper
│   │   └── icons.jsx
│   ├── data/
│   │   └── content.js          # ← main content file
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Featured projects (source of truth in `content.js`)

| Project | Live (when set) |
|---------|------------------|
| AI Notes | [ai-notes on Render](https://ai-notes-0zwe.onrender.com) |
| trademilaan | [trademilaan.in](https://trademilaan.in/) |
| NextDirect | GitHub only |
| RAG Application | GitHub only |
| Invoice Reader | [Streamlit](https://inovicesreader.streamlit.app/) |
| ResearchMind | [Streamlit](https://multiagentresearchsystemgit-kndp9slvewlj5f4njdrwvr.streamlit.app/) |
| StockFlow | [Render](https://saas-inventory-app-stockflow.onrender.com) |
| Realtime ChatApp | [Render](https://realtimechatapp-cxha.onrender.com) |

Repo links point to [github.com/surendra123-ops](https://github.com/surendra123-ops).

---

## Deploy quickly (static hosting)

**Vercel / Netlify**

1. Push this repo to GitHub.
2. Import the project in the dashboard.
3. Build command: `npm run build`
4. Output directory: `dist`

**GitHub Pages** — use a workflow or `gh-pages` branch; set base path in `vite.config.js` if the site isn’t at the domain root.

---

## Scripts

| Command | What it does |
|---------|----------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve `dist/` locally |

---

## Contact

- **Email:** surendrayenika@gmail.com  
- **LinkedIn:** [linkedin.com/in/surendrayenika](https://www.linkedin.com/in/surendrayenika/)  
- **GitHub:** [github.com/surendra123-ops](https://github.com/surendra123-ops)

---

If you’re browsing this repo to hire me or collaborate—thanks for taking the time. The fastest way to see the real work is the **Projects** section on the site and the repos linked from there.

*Built with React + Tailwind. Content lives in `src/data/content.js` so updates stay simple.*
