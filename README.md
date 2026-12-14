# Arvana website (arvanahq.com)

Website for Arvana: AI automation and marketing for hair, dental and skin clinics. React + TypeScript + Vite, with a Three.js 3D funnel.

## Run it on your computer
```bash
npm install
npm run dev
```
Open http://localhost:5173.

## Where things are
- **All text, services, FAQs and contact details:** `src/site.ts`. Most wording changes happen here.
- **Privacy and cookie policies:** `src/pages/Legal.tsx`
- **Demo form:** `src/components/DemoForm.tsx` (sends to FormSubmit, which emails arvanahq@gmail.com)
- **3D funnel:** `src/components/FunnelScene.tsx`
- **Look and colours:** `src/styles.css` (colour variables at the top)
- **Pages:** each page has its own `index.html` (home, `services/*`, `faq`, `privacy-policy`, `cookie-policy`, `book-demo`). If you add a page, also add it to `vite.config.ts` and `public/sitemap.xml`.

## Demo form emails
The form posts to `https://formsubmit.co/ajax/arvanahq@gmail.com`. The **first** submission from the live site sends an activation email to arvanahq@gmail.com: open it and click **Activate**. Every later submission then arrives as an email.

## Publishing
The domain is hosted on Vercel. Pushing to the `main` branch on GitHub updates the live site (if the Vercel project is linked to this repo). Build command: `npm run build`, output folder: `dist`.

## Check form validation
```bash
node src/lib/validate.check.ts
```
