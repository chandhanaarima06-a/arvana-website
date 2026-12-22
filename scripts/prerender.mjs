// Runs after `vite build`. Writes each page's finished text, share image and structured data into its HTML file,
// so Google and AI tools that don't run JavaScript can read the whole site.
import { readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const SHARE_IMAGE = 'https://www.arvanahq.com/share.png'

const vite = await createServer({ mode: 'production', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } })
try {
  const { llms, render, schema } = await vite.ssrLoadModule('/src/prerender.tsx')
  for (const file of Object.values(vite.config.build.rollupOptions.input)) {
    const html = readFileSync(`dist/${file}`, 'utf8')
    const read = pattern => {
      const found = html.match(pattern)?.[1]
      if (!found) throw new Error(`${file}: nothing matches ${pattern}`)
      return found.replaceAll('&amp;', '&')
    }
    const page = read(/<div id="root" data-page="([\w-]+)"><\/div>/)
    const body = render(page)
    if (!body.includes('<h1')) throw new Error(`${file}: the page text is missing`)
    const data = schema(page, { url: read(/rel="canonical" href="([^"]+)"/), title: read(/<title>([^<]+)/), description: read(/name="description" content="([^"]+)"/) })
    const head = [
      `<meta property="og:image" content="${SHARE_IMAGE}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      data && `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`,
    ].filter(Boolean).join('\n    ')
    // functions, because a "$" in the page text would mean something to replace()
    writeFileSync(`dist/${file}`, html.replace('</head>', () => `  ${head}\n  </head>`).replace(/(<div id="root"[^>]*>)<\/div>/, (_, root) => `${root}${body}</div>`))
  }
  writeFileSync('dist/llms.txt', llms())
} finally {
  await vite.close()
}
