import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"

import './index.css'
import App from './App.jsx'
import { AuthProvider } from './components/Context/auth.jsx'
import { ItemsContextProvider } from './components/Context/items.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ItemsContextProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ItemsContextProvider>
    </BrowserRouter>
  </StrictMode>
)
