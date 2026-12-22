import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'; 
import './index.css'
import './assets/css/rtl.css'
import { isArabic, lang } from './i18n'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'

document.documentElement.lang = isArabic ? lang : 'en-IN'
document.documentElement.dir = isArabic ? 'rtl' : 'ltr'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={isArabic ? '/ar' : '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
