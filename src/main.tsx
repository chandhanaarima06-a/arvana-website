import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

const root = document.getElementById('root')!
ReactDOM.createRoot(root).render(
  <React.StrictMode><App page={root.dataset.page ?? 'home'} /></React.StrictMode>,
)
