import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/DineVibe.css'   // CSS here
import App from './App.jsx'     // App component here

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
