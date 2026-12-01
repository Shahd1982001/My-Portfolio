# Shahd Albasha — Portfolio

**UI/UX Designer & Frontend Developer** — Libya • Remote

> I blend visual artistry with clean code. I design calm, intuitive mobile & web experiences in Figma and build them with Flutter & modern frontend.

**Live:** https://shahd-albasha.netlify.app  
**Contact:** shahedal691@gmail.com • [LinkedIn](https://www.linkedin.com/in/shahd-albasha-6141b9397/) • [GitHub](https://github.com/Shahd1982001) • [Behance](https://www.behance.net/shoshohes)

---

## ✨ What’s inside

- **8 projects** — UI/UX, Website, Graphic Design (bilingual EN/AR case studies)
  - GeoVision (AI mineral ID), Daily Spark (habit tracker), Masgi (recipe library), Neo Wallet, AURA, LMAPI, +2 graphic works
- **Design → Build** workflow documented: Figma files & prototype links
- Responsive, accessible, SEO-ready (OG, sitemap, structured data)
- Motion & micro-interactions with `motion` + Tailwind

## 🧩 Stack

- **Design:** Figma, Photoshop, Canva — design systems, auto-layout, prototyping
- **Build:** Flutter, Firebase, VS Code, HTML/CSS/JavaScript
- **Web:** React 18, Vite 6, Tailwind 4, motion, React Router, lucide-react

## 🚀 Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production in dist/
npm run preview
```

## 📁 Structure

```
public/images/          # covers & gallery (optimize before commit)
src/app/components/     # Hero, About, Projects, Skills, Experience, Contact...
src/app/data/projectsData.ts  # add projects via createProject()
src/styles/             # globals, theme
```

### Add a project

1. Put images in `public/images/`
2. Edit `src/app/data/projectsData.ts`:
```ts
createProject({
  id: "my-project",
  title: "My Project",
  description: "Short card blurb",
  category: "UI/UX Design", // or Website / Application / Graphic Design
  tools: ["Figma"],
  imageSrc: "/images/my-cover.png",
  details: { en: "...", ar: "..." },
  gallery: ["/images/my-screen-1.png"],
  designFileLink: "https://figma.com/..."
})
```

## 🎯 Recent improvements (2025)

- [x] Professional SEO: canonical, OG, Twitter, JSON-LD, robots, sitemap
- [x] Hero with availability badge & clear value prop
- [x] Expanded About + Experience timeline
- [x] Skills with levels & proper filtering (fixed random bug)
- [x] Project cards with lazy images & a11y
- [x] AllProjects page with search + category counts
- [x] Mobile nav + skip link + focus states
- [ ] Image optimization (convert to WebP, compress)
- [ ] Lighthouse 95+ audit, CV PDF download

## 📸 Performance note

Images are currently ~21MB total — run through [Squoosh](https://squoosh.app) or `sharp` to WebP <200KB each before deploying for best LCP.

## 📄 License

MIT — feel free to fork for your own portfolio, but replace content & images.

---

Designed & built with 💜 by Shahd — PRs welcome!
