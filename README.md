# Ayush Pandey | Portfolio

My personal portfolio: projects, experience, tech stack and contact details.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lenis.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Editing content

| What | Where |
| --- | --- |
| Email, social links, resume path, site URL | `src/lib/site.ts` |
| Projects | `src/components/sections/Projects.tsx` |
| Work & education | `src/components/sections/Experience.tsx` |
| Tech stack | `src/components/sections/TechStack.tsx` |
| About text | `src/app/about/AboutContent.tsx` |
| Resume PDF | `public/resume.pdf` |

## Deployment

Deployed on Vercel. The canonical URL comes from `NEXT_PUBLIC_SITE_URL` if set,
otherwise from Vercel's production URL automatically. Set `NEXT_PUBLIC_SITE_URL`
once you have a custom domain.
