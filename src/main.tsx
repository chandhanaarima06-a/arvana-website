import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { resendUnsent } from './lib/send'
import './styles.css'

resendUnsent()
const root = document.getElementById('root')!
const app = <React.StrictMode><App page={root.dataset.page ?? 'home'} /></React.StrictMode>
// Published pages already hold their text (scripts/prerender.mjs), so React only takes over. With `npm run dev` they start empty.
// A transition lets it work in small steps, so taps and scrolling aren't held up.
if (root.firstElementChild) React.startTransition(() => { ReactDOM.hydrateRoot(root, app) })
else ReactDOM.createRoot(root).render(app)
