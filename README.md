# Matheus França’s robotics portfolio

An Astro site with robotics projects, technical articles, professional experience, publications, and an English CV.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:4321. Use `npm run build` to generate the static site in `dist/` and `npm run preview` to serve that build locally.

## Edit content

- Edit articles in `src/content/articles/` and projects in `src/content/projects/`. Public images and videos are in `public/assets/`.
- The development server includes articles with future dates for review. Production builds use an article’s `publish_at` when set and its `date` otherwise. Listings sort by `date`, so articles can share a release time while keeping their order. Deploy a new build to make them public.
- Edit work history in `src/data/professional.ts`. The Professional page and the CV PDF both use this file.
- Edit the CV profile, education, skills, research, and publication details in `src/data/cv.ts`. Astro generates `/cv.pdf` from the source files and embeds it on `/cv/`. The development server shows changes on refresh, and each production build regenerates the PDF.

## Deploy

The GitHub Actions workflow installs dependencies from `package-lock.json`, builds the site, and publishes the contents of `dist/` to the existing `gh-pages` branch on pushes to `master`. It then requests a GitHub Pages build from that branch. The workflow can also be run manually.
