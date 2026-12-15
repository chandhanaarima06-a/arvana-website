import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { resendUnsent } from './lib/send'
import './styles.css'

resendUnsent()
const root = document.getElementById('root')!
ReactDOM.createRoot(root).render(
  <React.StrictMode><App page={root.dataset.page ?? 'home'} /></React.StrictMode>,
)
