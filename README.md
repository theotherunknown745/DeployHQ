# DeployHQ
A deployment and service-health dashboard built with Next.js, TypeScript, and React.

## Run locally
Requires Node.js 20.9+.
```powershell
npm install
npm run dev
```
Open http://localhost:3000.

## Structure
- `src/app/page.tsx` — dashboard and client-side interactions
- `src/app/globals.css` — styling
- `src/lib/data.ts` — sample deployment and service data

This is a front-end prototype using sample data. Authentication, persistence, provider integrations, and real deployment actions are not connected. Do not treat it as a live infrastructure control plane.
