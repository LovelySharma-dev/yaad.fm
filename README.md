# yaad.fm (Detailed)

A Next.js application (created with create-next-app) — this repository contains the source for the yaad.fm project. This README documents how to run, build, and contribute to the project, and explains how to add and display screenshots / animated GIFs from the included screenshots folder.

---

## Table of contents

- Project overview
- Features
- Built with
- Quick start (development)
- Production build and deploy
- Folder structure
- Screenshots and GIFs (how to add and reference)
- Recommended image formats and sizes
- Contributing
- License

---

## Project overview

This repository is a Next.js app used as the frontend for yaad.fm. The app uses the app/ directory structure and standard Next.js conventions. The README was expanded to include detailed setup instructions and a dedicated screenshots folder for hosting images and animated GIFs used in documentation or the README itself.


## Features

- Next.js (app router)
- Uses modern styling and components under components/
- Public assets are served from the `public/` directory (including screenshots)


## Built with

- Next.js
- Node.js and npm (or yarn / pnpm)


## Quick start (development)

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open http://localhost:3000 in your browser.


## Production build and deploy

Build and start locally:

```bash
npm run build
npm run start
```

Deploy to Vercel (recommended for Next.js) or any other Node hosting provider that supports Next.js.


## Folder structure (important files)

- `app/` - Next.js app routes and pages
- `components/` - Reusable UI components
- `public/` - Static assets served at the root of the site (example: `/logo.png`)
  - `public/screenshots/` - Dedicated folder for screenshots and GIFs. Files placed here are served at `/screenshots/<file>`
- `package.json` - Scripts and dependencies


## Screenshots and GIFs (how to add and reference)

A `public/screenshots` folder has been added to this repository to keep your images and animated GIFs that are referenced by the README or the application. Git does not track empty folders, so a `.gitkeep` placeholder file was added to ensure the folder is present in the repository.

How to add screenshots or GIFs:

1. Save your image(s) into `public/screenshots/` (for example `public/screenshots/demo.gif` or `public/screenshots/homepage.png`).
2. Commit the new image files to the repository.

How to reference images in the README and other Markdown files:

- Use the public path (no `public/` prefix) when referencing files from the `public` directory. Example (Markdown):

```markdown
![Demo GIF](/screenshots/demo.gif)
```

This will display the image served from `public/screenshots/demo.gif` when viewed on GitHub or when the site is deployed.

Example (Next.js <Image /> from `next/image`):

```tsx
import Image from 'next/image'

export default function Demo() {
  return <Image src="/screenshots/demo.gif" alt="Demo" width={800} height={450} />
}
```

Notes:
- Animated GIFs will play automatically in browsers when embedded with standard Markdown or an <img> tag.
- Prefer using `public/screenshots` for documentation images so they are available both in the repository and in the deployed site without extra configuration.


## Recommended image formats and sizes

- Static screenshots: use PNG or JPEG (.png, .jpg)
- Animated examples: use GIF (.gif) or optimized video formats like MP4 / WebM when appropriate (for README and GitHub, GIF is the simplest).
- Keep image widths reasonably sized for README viewing (e.g., 800–1280px wide) to balance clarity and repository size.
- If file sizes are large, consider hosting videos externally or compressing GIFs with tools like gifsicle or online compressors.


## Committing new screenshots

When adding screenshots, keep commits atomic and descriptive, for example:

```
git add public/screenshots/homepage.gif
git commit -m "docs: add homepage demo GIF to screenshots folder"
```


## Contributing

Contributions are welcome. Please open issues or PRs describing the change. For documentation updates (including new screenshots), add images under `public/screenshots/` and reference them in your PR description and/or README updates.


## License

Add your license here (e.g., MIT). If you don’t have a license configured, consider adding one so contributors know the terms.

---

If you want, the README can be further customized with project-specific usage examples, API docs, or a gallery of screenshots (auto-generated) that lists images found in `public/screenshots/`.
