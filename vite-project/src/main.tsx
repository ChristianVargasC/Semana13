import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TemaProvider } from './contexts/TemaContext'
import App from './App'
import './index.css'
createRoot(document.getElementById('root')!).render(
<StrictMode>
<TemaProvider> {/* Todos los componentes pueden leer el tema */}
<App />
</TemaProvider>
</StrictMode>,
)