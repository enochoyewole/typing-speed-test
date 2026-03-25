import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'
import favicon from './assets/favicon.svg'

const setFavicon = () => {
  const link = document.getElementById('app-favicon') || document.createElement('link')
  link.id = 'app-favicon'
  link.rel = 'icon'
  link.type = 'image/svg+xml'
  link.href = favicon
  if (!document.getElementById('app-favicon')) {
    document.head.appendChild(link)
  }
}

setFavicon()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)