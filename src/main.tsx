import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { CheckoutProvider } from './components/shared/checkout-context/CheckoutContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CheckoutProvider>
      <App />
    </CheckoutProvider>
  </StrictMode>,
)
