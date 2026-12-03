# PinoEdu3D

Marketing landing for **PinoEdu3D** — education / 3D learning, palette black · white · lime.

## Stack

Vite + React + TypeScript. No backend.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel / Cloudflare Pages)

- **Vercel:** repo includes `vercel.json`. Import `truongnt7/pinoedu3d-site` on [vercel.com/new](https://vercel.com/new), then add domain `pinoedu3d.pinoschool.com`. GoDaddy CNAME: host `pinoedu3d` → `cname.vercel-dns.com`.
- **Cloudflare Pages (optional):** `wrangler.toml` sets output `dist`. Connect the same GitHub repo, or `npm run build && npx wrangler pages deploy dist --project-name=pinoedu3d` after `wrangler login`.

Custom-domain DNS steps (Vietnamese): Project doc `docs/pinoedu3d-godaddy-domain.md`.

## Brand rename

Change `const BRAND = 'PinoEdu3D'` in `src/App.tsx`, plus `<title>` / meta in `index.html`.

## Notes

Structure mirrors high-level yoobook.vn IA (nav, hero, audiences, features, teacher, experience, proof, CTA, footer) with original Vietnamese copy. See Project docs for evaluation and brief.
