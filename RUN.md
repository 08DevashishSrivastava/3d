# Devashish Srivastava — 3D Interactive Portfolio

Interactive 3D portfolio built with React, Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`), Framer Motion, and Vite, customized from the MIT-licensed `sen-3d-resume` architecture.

## Prerequisites

- **Node.js** 18+ (verified on Node v26.13.0)
- **npm** 9+ (verified on npm 11.20.0)
- **Python 3.10+** (only needed if regenerating `web/public/models/me.glb` via script)

## Installation

```bash
cd sen-3d-resume-main/web
npm install
```

## Local Development

```bash
cd sen-3d-resume-main/web
npm run dev
```

Open `http://localhost:5173` in your browser.

## Typecheck, Lint & Production Build

```bash
cd sen-3d-resume-main/web
npm run typecheck
npm run lint
npm run build
npm run preview
```

The production bundle is output to `sen-3d-resume-main/web/dist/`.

## Customization Guide

- **Hero & Metadata:** Edit `web/src/App.tsx` (`COPY`, `hero-chrome`) and `web/index.html`.
- **Resume Timeline (5 Focus Nodes):** Edit `web/src/ui/Resume.tsx`. Keep the 5 entries aligned with `FOCUS_POINTS` in `web/src/data/focusPoints.ts`.
- **Resume PDF Download:** Replace `web/public/resume/Devashish_Srivastava_Resume.pdf`.
- **Selected Works & Gallery:** Edit `web/src/data/works.ts` and add/edit markdown detail files in `web/src/content/works/*.md`.
- **3D Avatar (`web/public/models/me.glb`):**
  - Currently uses a custom stylized 3D GLB avatar matching `ai avatar for potfoliao.png` (spiky brown hair, glasses, black `</>` hoodie, coffee cup, wristwatch, blue jeans, black/red/white sneakers) with `eye1`/`eye2` cursor-tracking and preserved `Camera` / `CameraAction` / `focus-0..5` / `focus-works` rig.
  - To swap in a Blender-sculpted `.glb`, ensure it retains `Camera`, `CameraAction`, `focus-0..5`, `focus-works`, and `eye1`/`eye2` nodes.

## Vercel Deployment

1. Push `sen-3d-resume-main` to a GitHub repository.
2. Import the project in [Vercel](https://vercel.com/).
3. Set **Root Directory** to `web` (or `sen-3d-resume-main/web` if deploying from the outer folder).
4. **Framework Preset:** `Vite` (already configured in `web/vercel.json`).
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.

## License & Attribution

- Source code architecture is based on `sen-3d-resume` by Sen Zheng (SEN) under the **MIT License** (see `LICENSE` and `NOTICE`).
- All personal content, resume data, project descriptions, and the custom 3D avatar in `web/public/models/me.glb` belong to **Devashish Srivastava**.
