# Portfolio

Next.js, Tailwind CSS and GSAP, exported as static files for Cloudflare.

- `npm run dev`: work on it
- `npm run build`: build it into `out/`
- `npm start`: serve that build the way Cloudflare does
- `npm run deploy`: publish it to benmaltimouaad.com

Text, links, colours and projects are in `content.ts`; pictures are in `public`. Search for `TODO` there for missing details.
Titles, descriptions and structured data for search engines are in `seo.tsx`; the French page is `app/fr/page.tsx`; link preview pictures are in `public/og`.
The logo is in `components/Owl.tsx` (top of the site), `app/icon.svg` (browser tab) and `brand` (image files).
Each project's logo is `public/logos/<slug>.svg`. `home: true` in `content.ts` puts a project on the home page; `/projects` shows them all.
The animated walkthrough of each project is in `components/Scene.tsx`.
