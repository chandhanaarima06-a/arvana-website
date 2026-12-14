import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Each page is a real HTML file so Google and AI search can read every page on its own.
const pages = ['index.html', 'book-demo', 'services/website-seo-ai-search', 'services/meta-google-ads', 'services/whatsapp-ai-agent', 'services/crm-reminders-reviews', 'faq', 'privacy-policy', 'cookie-policy']

export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: Object.fromEntries(pages.map(p => [p, p.endsWith('.html') ? p : `${p}/index.html`])) } },
})
