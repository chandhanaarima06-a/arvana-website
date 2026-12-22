import { Suspense, lazy, useEffect, useState } from 'react'
import type Scene from './FunnelScene'

// If the file can't load (weak signal), show no funnel. Without the catch, React would remove the whole page.
const FunnelScene = lazy(() => import('./FunnelScene').catch(() => ({ default: () => <></> })))

/** The 3D funnel. It is decoration, so it loads only after the page has loaded and the browser has nothing else to do. */
export default function Funnel(props: Parameters<typeof Scene>[0]) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const start = () => 'requestIdleCallback' in window ? requestIdleCallback(() => setReady(true)) : setTimeout(() => setReady(true), 300) // Safari has no requestIdleCallback
    if (document.readyState === 'complete') { start(); return }
    addEventListener('load', start, { once: true })
    return () => removeEventListener('load', start)
  }, [])
  return ready ? <Suspense fallback={null}><FunnelScene {...props} /></Suspense> : null
}
