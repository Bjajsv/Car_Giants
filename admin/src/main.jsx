import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AdminContextProvider from './context/AdminContext.jsx'
import UserContextProvider from './context/UserContext.jsx'
import AppContextProvider from './context/AppContext.jsx'
import { Buffer } from 'buffer';
window.Buffer = Buffer;


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AdminContextProvider>
        <UserContextProvider>
          <AppContextProvider>
            <App />
          </AppContextProvider>
        </UserContextProvider>
      </AdminContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
