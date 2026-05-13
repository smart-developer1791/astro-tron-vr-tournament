<div align="center">

# 🥽 SYSTRON VR Tournament

**A premium Astro landing page for a Virtual Reality Esports Tournament**

[![Astro](https://img.shields.io/badge/Astro-6.1.2-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2.2-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Sitemap](https://img.shields.io/badge/SEO-Sitemap_Ready-67E8F9?style=for-the-badge)](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
[![Netlify](https://img.shields.io/badge/Netlify-Deploy-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://netlify.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

*Enter the Grid. The ultimate Virtual Reality Esports Tournament featuring immersive procedural soundscapes and a responsive layout tailored for esports registration.*

</div>

---

## ✨ Highlights

- **Tailwind CSS Background:** Infinite perspective neon grid using custom Tailwind utilities.
- **Procedural Audio:** Web Audio API used for atmospheric sound design.
- **Reference-Level SEO:** Dynamic canonical URLs, auto-generated `sitemap-index.xml`, and `robots.txt.ts`.
- **Fully Responsive:** Beautiful desktop layout ready for esports registration.
- **Immersive Elements:** Cyberpunk aesthetics and zero JavaScript overhead for visuals.

---

## 🧭 Pages

- `/` - Main tournament landing page
- `/robots.txt` - Crawler rules generated dynamically
- `/sitemap-index.xml` - Auto-generated sitemap

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|------------|
| Framework | Astro 6 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + custom CSS neon effects |
| SEO | `@astrojs/sitemap`, canonical metadata, robots.txt |
| Hosting | Static deployment ready (Netlify optimized) |

---

## 🚀 Local Development

### 📦 Install

```bash
npm install
```

### ▶️ Run dev server

```bash
npm run dev
```

### 🏗️ Build

```bash
npm run build
```

---

## 📁 Project Structure

```text
astro-tron-vr-tournament/
├── public/
│   ├── favicon.svg
│   └── og.svg
├── src/
│   ├── components/
│   │   ├── AudioPlayer.astro
│   │   ├── Features.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   └── Hero.astro
│   ├── data/
│   │   └── site.ts
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── robots.txt.ts
│   └── styles/
│       └── global.css
├── .gitignore
├── astro.config.mjs
├── LICENSE
├── netlify.toml
├── package-lock.json
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🌐 Deployment

### 🌐 Netlify (Recommended)

1. Push your code to GitHub
2. Connect repository to Netlify
3. Build settings are auto-configured via `netlify.toml`
4. Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

---

## 📄 License

MIT License. See `LICENSE`.
