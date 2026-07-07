# Mohaneshwari Shanmugaraj — Portfolio (React)

A React + Vite rebuild of the portfolio — same black-and-yellow design, same content,
now as proper components instead of a single static HTML file.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/`, which you can deploy to Vercel, Netlify, GitHub Pages,
or any static host.

## Project structure

```
src/
  main.jsx              entry point
  App.jsx               composes all sections
  index.css             design system (colors, type, layout, animations)
  hooks/
    useReveal.js         scroll-triggered fade/slide-up reveal
    useTypedText.js       terminal-style typing effect for the hero role line
    useCounter.js          animated count-up for hero stats
  components/
    Nav.jsx, Hero.jsx, About.jsx, Skills.jsx,
    Projects.jsx, BankingMockup.jsx, Internships.jsx,
    Certifications.jsx, Contact.jsx, Footer.jsx, Lightbox.jsx
public/
  images/                 all project screenshots & certificates
  resume.pdf
```

## Notes

- The **Online Banking Management System** project has no real screenshot on file, so its
  visual is a hand-built CSS "dashboard mockup" (`BankingMockup.jsx`) rather than a photo.
  Swap in a real screenshot by replacing that component with an `<img>` once you have one.
- Click any project screenshot or certificate to open it full-size in the lightbox.
- Update the resume by replacing `public/resume.pdf`.
