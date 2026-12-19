import { startAnalytics } from './analytics'
import { LanguageProvider } from './language'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/main.css'
import './styles/desktop.css'
import './styles/theme.css'

createRoot(document.getElementById('root')!).render(<LanguageProvider><App /></LanguageProvider>)

startAnalytics()
