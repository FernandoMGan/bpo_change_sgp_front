import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import PARAMETROS_SISTEMA from './config/parametrosSistema'

// Inicializar variables CSS globales desde parámetros del sistema
document.documentElement.style.setProperty('--background-color-form', PARAMETROS_SISTEMA.BackGroundColorForm)
document.documentElement.style.setProperty('--background-color-titules', PARAMETROS_SISTEMA.BackGroundColorTitules)
document.documentElement.style.setProperty('--background-color-tablas-cabecera', PARAMETROS_SISTEMA.BackGroundColorTablasCabecera)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
