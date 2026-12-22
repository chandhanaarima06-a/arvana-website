import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Each page is a real HTML file so Google and AI search can read every page on its own.
const pages = ['index.html', 'book-demo', 'services/clinic-website', 'services/seo-geo-aeo', 'services/meta-google-ads', 'services/whatsapp-ai-agent', 'services/crm-reminders-reviews', 'playbooks/hair-clinics', 'playbooks/dental-clinics', 'playbooks/skin-clinics', 'faq', 'about', 'privacy-policy', 'pricing-policy', 'terms', 'cookie-policy']

export default defineConfig({
  plugins: [react()],
  // three.js alone is ~510 kB; it loads separately, after the page text.
  build: { chunkSizeWarningLimit: 600, rollupOptions: { input: Object.fromEntries(pages.map(p => [p, p.endsWith('.html') ? p : `${p}/index.html`])) } },
})
