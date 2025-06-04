import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ClientContextProvider from './context/ClientContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Buffer } from 'buffer';
window.Buffer = Buffer;





createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <ClientContextProvider>
      <App/>
     </ClientContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
