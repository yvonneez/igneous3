# Igneous Rocks Teaching App

## Quick start (locally)
1. Copy files into a folder (e.g., `igneous-rocks-app`).
2. In that folder run:

```bash
npm install
npm run dev
```

3. Open `http://localhost:5173`.

## Build for production
```bash
npm run build
npm run preview
```

## Deploy to Vercel
**Option 1 — From Vercel dashboard:**
- Push project to GitHub.
- In Vercel, click *New Project → Import from GitHub → Deploy*.
- Set build command: `npm run build`, output directory: `dist`.

**Option 2 — Using Vercel CLI:**
```bash
npm i -g vercel
vercel
```

When asked, set build command to `npm run build` and output directory to `dist`.
