# Chandrakala Koratana — React Portfolio

A responsive, animated portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the `chandrakala-portfolio` folder in VS Code.
3. Open Terminal in VS Code and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Personalise before publishing

- Replace `public/profile-placeholder.svg` with a real professional photo if you want one. Update the image path in `src/components/Hero.jsx`.
- The resume PDF included in `public/resume.pdf` is the resume supplied for this portfolio.
- Add verified GitHub repository/demo URLs in `src/data.js` where the project links are currently marked `#`.
- Add your certificate links in `src/data.js` when available.
- Review all project descriptions and only keep features you can demonstrate.
- The contact form opens the visitor's email app using a prefilled message. To make it submit without an email app, connect a form service such as EmailJS or Formspree.

## Deploy

Push the project to GitHub, import the repository into Vercel, and use:
- Build command: `npm run build`
- Output directory: `dist`

No environment variables are required for the included version.

## Notes

The content is based on the supplied resume. Social and project destinations are only linked where a URL was provided; project demo/repository links are intentionally placeholders until you add verified URLs.
