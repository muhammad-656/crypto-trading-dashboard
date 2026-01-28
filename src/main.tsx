import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('app')
  if (container) {
    ReactDOM.createRoot(container).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    )
  } else {
    console.error('Container with id "app" not found')
  }
})
