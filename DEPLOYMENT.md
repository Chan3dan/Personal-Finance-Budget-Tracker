# Deployment Guide

## Vercel

1. Import the GitHub repository into Vercel.
2. Use the default Vite settings.
3. Build command: `npm run build`
4. Output directory: `dist`

The included `vercel.json` is ready for SPA routing.

## Netlify

1. Import the GitHub repository into Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

The included `netlify.toml` handles SPA redirects.

## GitHub Pages

1. Push the project to GitHub.
2. Go to repository **Settings > Pages**.
3. Set source to **GitHub Actions**.
4. Run the included **Deploy to GitHub Pages** workflow.

The command `npm run build:github` builds with the correct repository base path.
