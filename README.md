# Ladson Concrete website

Next.js (App Router), TypeScript, Tailwind and GSAP. Every page is prerendered. The only server code is `/api/lead`.

    npm install
    npm run dev         # local site on http://localhost:3000
    npm run lint
    npm run typecheck
    npm run build

## Where things live

| What | Where |
| --- | --- |
| Photos and project records | `data/projects.json`, files in `public/assets` |
| Service pages | `data/services.json` |
| Town pages | `data/towns.json` |
| Permit guide | `data/guides.json` |
| Reviews, word for word from Google | `data/reviews.json`, grouping in `data/review-groups.json` |
| Homepage questions, business schema | `data/home-faq.json`, `data/business.schema.json` |
| County map | `data/map.json`, rebuilt with `npm run map` from US Census outlines |
| Colors, type, buttons, photo masks | `app/globals.css` |
| Six-job showcase with the concrete pour | `components/Showcase.tsx`, `components/pour.ts` |
| Wall of reviewer names | `components/NameWall.tsx` |
| Estimate builder | `components/EstimateBuilder.tsx`, `app/api/lead/route.ts`, `lib/lead-email.ts` |

To add an estimate button anywhere, use `<Estimate source="Where it is" type="Driveway" />`.

A new page also needs a line in `public/sitemap.xml` and `public/llms.txt`.

## Deploying

The repo is connected to Vercel. A push to any branch builds a preview. A push to `main` goes live, so only do that once the change is approved.

Environment variables are listed in `.env.example`. Preview builds check estimate requests but send nothing, and the form says so. Set `LEAD_SEND_FROM_PREVIEW=1` to change that.

To go back to an earlier version, use Instant Rollback on the previous deployment in Vercel.
