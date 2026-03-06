# emerch

A Next.js 15 + TypeScript + Tailwind starter for the emerch storefront. Generated with `create-next-app` (App Router) and ready for containerized deployment.

## Local development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app. Edit files under `src/app` and the dev server will hot-reload.

## Production build

```bash
npm run build
npm run start
```

The included Dockerfile performs the same steps in a multi-stage build so CapRover (or any container runtime) can run the app via `npm run start` on port `3000`.

## Deployment (CapRover)

This repo is wired to auto-deploy to CapRover (`emerch.this.prod.zenika.id`) whenever code lands on `main`:

1. Add two repository secrets in **Settings → Secrets and variables → Actions**:
   - `CAPROVER_URL` → `https://captain.this.prod.zenika.id`
   - `CAPROVER_PASSWORD` → the CapRover admin password (`ZenikaRuangKreasi070805` or the latest value).
2. GitHub Actions workflow `.github/workflows/deploy.yml` installs the CapRover CLI and runs `caprover deploy --branch main --caproverApp emerch`.
3. CapRover builds using the provided `Dockerfile`/`captain-definition` and releases a single instance.

To roll back or trigger manually, re-run the workflow from the Actions tab or push a new commit to `main`.

## Project structure

- `src/app` – Next.js App Router pages/layout
- `src/app/globals.css` – Tailwind base styles
- `Dockerfile` – Production image definition (Node 20 + multi-stage build)
- `captain-definition` – Points CapRover to the Dockerfile
- `.github/workflows/deploy.yml` – CI/CD pipeline for CapRover

Feel free to extend with components, API routes, or integrate real data sources as emerch evolves.
