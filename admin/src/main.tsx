import { createRoot } from 'react-dom/client'
import App from './App'
import './style.css'


declare global {
    interface Window {
        __SINGLE_SPA_GLOBAL_FLAG__: boolean
    }
}

window.__SINGLE_SPA_GLOBAL_FLAG__ = true

createRoot(document.getElementById('root')!).render(<App />)
