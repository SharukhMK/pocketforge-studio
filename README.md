# PocketForge Studio

An original, zero-upload browser utility suite built with **React, TypeScript, Vite, Tailwind CSS, and `pdf-lib`**. All file processing—PDF merging/splitting/image-to-PDF, image compression/resizing, JSON formatting, CSV conversion, JWT decoding, password generation, hashing, and financial math—executes locally inside the visitor's browser.

## Deploy to GitHub Pages (Free)

1. Create a new repository on GitHub (for example, `pocketforge-studio`).
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial PocketForge Studio release"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/pocketforge-studio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds `dist/` and publishes to:
   `https://<YOUR-USERNAME>.github.io/pocketforge-studio/`

## Local Development

```bash
npm install
npm run dev
```
