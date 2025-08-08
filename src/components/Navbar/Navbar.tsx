// Componente de navegación principal
// Muestra el menú superior con logo, enlaces y controles de usuario

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiGlobe, FiUser, FiSettings, FiMessageCircle, FiBell, FiHelpCircle, FiLogOut } from 'react-icons/fi';
import { usarTiendaAutenticacion } from '../../store/tiendaAutenticacion';
import { usarTiendaIdioma } from '../../store/tiendaIdioma';
import './Navbar.css';

// Props del componente
interface NavbarProps {
  onLoginClick?: () => void;
}

// Componente principal del Navbar
const Navbar: React.FC<NavbarProps> = ({ onLoginClick }) => {
  // Estados locales
  const [mostrarMenuUsuario, setMostrarMenuUsuario] = useState(false);
  const [mostrarSelectorIdioma, setMostrarSelectorIdioma] = useState(false);

  // Obtener datos de las tiendas
  const { usuario, autenticado, hacerLogout } = usarTiendaAutenticacion();
  const { idiomaActual, cambiarIdioma, obtenerTexto } = usarTiendaIdioma();

  // Función para manejar el logout
  const manejarLogout = () => {
    hacerLogout();
    setMostrarMenuUsuario(false);
  };

  // Función para cambiar idioma
  const manejarCambioIdioma = (nuevoIdioma: 'es' | 'en' | 'pt' | 'zh') => {
    cambiarIdioma(nuevoIdioma);
    setMostrarSelectorIdioma(false);
  };

  // Función para alternar menú de usuario
  const alternarMenuUsuario = () => {
    setMostrarMenuUsuario(!mostrarMenuUsuario);
  };

  // Función para alternar selector de idioma
  const alternarSelectorIdioma = () => {
    setMostrarSelectorIdioma(!mostrarSelectorIdioma);
  };

  return (
    <nav className="navbar">
      {/* Logo y título */}
      <div className="navbar-logo">
        <div className="logo-icon">
          <span className="logo-text">♻️</span>
        </div>
        <div className="logo-texto">
          <h1>{obtenerTexto('titulo_principal')}</h1>
          <p>{obtenerTexto('subtitulo_principal')}</p>
        </div>
      </div>

      {/* Enlaces de navegación - solo visibles si no está autenticado */}
      {!autenticado && (
        <div className="navbar-enlaces">
          <Link to="/" className="nav-link">{obtenerTexto('inicio')}</Link>
          <Link to="/servicios" className="nav-link">{obtenerTexto('servicios')}</Link>
          <Link to="/presupuestos" className="nav-link">{obtenerTexto('presupuestos')}</Link>
          <Link to="/seguimiento" className="nav-link">{obtenerTexto('seguimiento')}</Link>
          <Link to="/contacto" className="nav-link">{obtenerTexto('contacto')}</Link>
          
          {/* Menú desplegable "Más" */}
          <div className="nav-dropdown">
            <span className="nav-link">{obtenerTexto('mas')}</span>
            <div className="dropdown-contenido">
              <Link to="/testimonios">{obtenerTexto('testimonios')}</Link>
              <Link to="/faq">{obtenerTexto('preguntas_frecuentes')}</Link>
            </div>
          </div>
        </div>
      )}

      {/* Enlace Dashboard - solo visible si está autenticado */}
      {autenticado && (
        <div className="navbar-enlaces">
          <Link to="/dashboard" className="nav-link">{obtenerTexto('dashboard')}</Link>
        </div>
      )}

      {/* Controles del lado derecho */}
      <div className="navbar-controles">
        {/* Selector de idioma */}
        <div className="idioma-selector">
          <button 
            className="idioma-boton"
            onClick={alternarSelectorIdioma}
            title={obtenerTexto('idioma')}
          >
            <FiGlobe />
          </button>
          
          {mostrarSelectorIdioma && (
            <div className="idioma-dropdown">
              <button onClick={() => manejarCambioIdioma('es')} className={idiomaActual === 'es' ? 'activo' : ''}>
                🇪🇸 Español
              </button>
              <button onClick={() => manejarCambioIdioma('en')} className={idiomaActual === 'en' ? 'activo' : ''}>
                🇺🇸 English
              </button>
              <button onClick={() => manejarCambioIdioma('pt')} className={idiomaActual === 'pt' ? 'activo' : ''}>
                🇧🇷 Português
              </button>
              <button onClick={() => manejarCambioIdioma('zh')} className={idiomaActual === 'zh' ? 'activo' : ''}>
                🇨🇳 中文
              </button>
            </div>
          )}
        </div>

        {/* Iconos de usuario - solo visibles si está autenticado */}
        {autenticado && (
          <>
            <button className="icono-boton" title={obtenerTexto('configuracion')}>
              <FiSettings />
            </button>
            
            <button className="icono-boton" title={obtenerTexto('mensajes')}>
              <FiMessageCircle />
              <span className="notificacion-badge">1</span>
            </button>
            
            <button className="icono-boton" title={obtenerTexto('notificaciones')}>
              <FiBell />
              <span className="notificacion-badge">5</span>
            </button>
            
            <button className="icono-boton" title={obtenerTexto('ayuda')}>
              <FiHelpCircle />
            </button>
          </>
        )}

        {/* Menú de usuario */}
        {autenticado ? (
          <div className="usuario-menu">
            <button className="usuario-boton" onClick={alternarMenuUsuario}>
              <div className="usuario-avatar">
                <FiUser />
              </div>
              <span className="usuario-nombre">{usuario?.nombre}</span>
            </button>
            
            {mostrarMenuUsuario && (
              <div className="usuario-dropdown">
                <div className="usuario-info">
                  <p className="usuario-saludo">{obtenerTexto('bienvenido')}, {usuario?.nombre}</p>
                  <p className="usuario-rol">{usuario?.rol}</p>
                </div>
                <button className="dropdown-item">
                  <FiUser />
                  {obtenerTexto('perfil')}
                </button>
                <button className="dropdown-item">
                  <FiSettings />
                  {obtenerTexto('configuracion')}
                </button>
                <hr />
                <button className="dropdown-item logout" onClick={manejarLogout}>
                  <FiLogOut />
                  {obtenerTexto('cerrar_sesion')}
                </button>
              </div>
            )}
          </div>
        ) : (
          // Botón de login - solo visible si no está autenticado
          <button 
            className="login-boton"
            onClick={onLoginClick}
          >
            {obtenerTexto('inicio_sesion')}
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar; 