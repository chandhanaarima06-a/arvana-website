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
- **Clinic playbooks:** text in `CLINICS` in `src/site.ts`, layout in `src/pages/Playbook.tsx`
- **Privacy, cookie, pricing and terms pages:** `src/pages/Legal.tsx`
- **Demo form:** `src/components/DemoForm.tsx`; `src/lib/send.ts` sends it in the background through FormSubmit, which emails arvanahq@gmail.com
- **Sample screens on each service page:** `src/components/Samples.tsx`
- **Videos:** `public/media/` (free Pexels stock clips 6755017, 6755025, 6755008, 6755015, 6325290, 6998342; the people are models, so keep the stock footage label)
- **3D funnel:** `src/components/FunnelScene.tsx`
- **Look and colours:** `src/styles.css` (colour variables at the top)
- **Pages:** each page has its own `index.html` (home, `services/*`, `playbooks/*`, `faq`, `privacy-policy`, `cookie-policy`, `pricing-policy`, `terms`, `book-demo`). If you add a page, also add it to `vite.config.ts`, `public/sitemap.xml` and `.github/workflows/ci.yml`.
- **Text for Google and AI tools:** `npm run build` also runs `scripts/prerender.mjs`. It writes each page's finished text, structured data and share picture (`public/share.png`) into its HTML file, and makes `/llms.txt` from `src/site.ts`. The build stops if a page has no text.

## Demo form emails
The form posts to `https://formsubmit.co/ajax/arvanahq@gmail.com`. The **first** submission from the live site sends an activation email to arvanahq@gmail.com: open it and click **Activate**. Every later submission then arrives as an email.

## Publishing
The domain is hosted on Vercel. Pushing to the `main` branch on GitHub updates the live site (if the Vercel project is linked to this repo). Build command: `npm run build`, output folder: `dist`.

## Check form validation
```bash
node src/lib/validate.check.ts
node src/lib/send.check.ts
```

## CI/CD
- **CI (GitHub Actions, free):** `.github/workflows/ci.yml` runs on every push and pull request. It checks form validation, type-checks, builds, and confirms every page was built. See the **Actions** tab on GitHub.
- **CD (Vercel):** every pushed branch gets a preview link; pushing to `main` updates arvanahq.com.
- Safe routine: make changes on a branch → push → check the preview and the green CI tick → merge into `main`.
