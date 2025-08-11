// Componente principal de la aplicación
// Maneja el enrutamiento y la estructura general de la app

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import ModalLogin from './components/ModalLogin/ModalLogin';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import LandingPage from './pages/LandingPage/LandingPage';

import { usarTiendaAutenticacion } from './store/tiendaAutenticacion';
import { usarTiendaIdioma } from './store/tiendaIdioma';
import './App.css';


// Componente para rutas protegidas
const RutaProtegida: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { autenticado } = usarTiendaAutenticacion();
  
  // Si no está autenticado, redirigir al login
  if (!autenticado) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

// Componente para el layout del dashboard
const LayoutDashboard: React.FC = () => {
  const location = useLocation();
  const [mostrarModalSuscriptores, setMostrarModalSuscriptores] = useState(false);
  const [mostrarModalClientes, setMostrarModalClientes] = useState(false);
  const [mostrarModalProveedores, setMostrarModalProveedores] = useState(false);
  const [mostrarModalProductosInsumos, setMostrarModalProductosInsumos] = useState(false);
  const [mostrarModalInsumos, setMostrarModalInsumos] = useState(false);

  // Efecto para detectar cambios en la ruta y abrir modales correspondientes
  useEffect(() => {
    if (location.pathname === '/suscriptores') {
      setMostrarModalSuscriptores(true);
    } else if (location.pathname === '/clientes') {
      setMostrarModalClientes(true);
    } else if (location.pathname === '/proveedores') {
      setMostrarModalProveedores(true);
    } else if (location.pathname === '/productos-insumos') {
      setMostrarModalProductosInsumos(true);
    } else if (location.pathname === '/insumos') {
      setMostrarModalInsumos(true);
    } else {
      setMostrarModalSuscriptores(false);
      setMostrarModalClientes(false);
      setMostrarModalProveedores(false);
      setMostrarModalProductosInsumos(false);
      setMostrarModalInsumos(false);
    }
  }, [location.pathname]);

  // Función para cerrar el modal de suscriptores
  const cerrarModalSuscriptores = () => {
    setMostrarModalSuscriptores(false);
    // Redirigir de vuelta al dashboard
    window.history.pushState({}, '', '/dashboard');
  };

  const cerrarModalClientes = () => {
    setMostrarModalClientes(false);
    window.history.pushState({}, '', '/dashboard');
  };

  const cerrarModalProveedores = () => {
    setMostrarModalProveedores(false);
    window.history.pushState({}, '', '/dashboard');
  };

  const cerrarModalProductosInsumos = () => {
    setMostrarModalProductosInsumos(false);
    // Redirigir de vuelta al dashboard
    window.history.pushState({}, '', '/dashboard');
  };

  const cerrarModalInsumos = () => {
    setMostrarModalInsumos(false);
    // Redirigir de vuelta al dashboard
    window.history.pushState({}, '', '/dashboard');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-content">
        <Dashboard 
          mostrarModalSuscriptores={mostrarModalSuscriptores}
          cerrarModalSuscriptores={cerrarModalSuscriptores}
          mostrarModalClientes={mostrarModalClientes}
          cerrarModalClientes={cerrarModalClientes}
          mostrarModalProveedores={mostrarModalProveedores}
          cerrarModalProveedores={cerrarModalProveedores}
          mostrarModalProductosInsumos={mostrarModalProductosInsumos}
          cerrarModalProductosInsumos={cerrarModalProductosInsumos}
          mostrarModalInsumos={mostrarModalInsumos}
          cerrarModalInsumos={cerrarModalInsumos}
        />
      </div>
    </div>
  );
};

// Componente principal de la aplicación
const App: React.FC = () => {
  // Estados locales
  const [mostrarModalLogin, setMostrarModalLogin] = useState(false);

  // Obtener datos de las tiendas
  const { autenticado, verificarAutenticacion } = usarTiendaAutenticacion();
  const { obtenerIdiomaActual } = usarTiendaIdioma();

  // Efecto para verificar autenticación al cargar la app
  useEffect(() => {
    verificarAutenticacion();
  }, [verificarAutenticacion]);

  // Efecto para establecer el idioma del documento
  useEffect(() => {
    const idioma = obtenerIdiomaActual();
    document.documentElement.lang = idioma;
  }, [obtenerIdiomaActual]);

  // Función para abrir el modal de login
  const abrirModalLogin = () => {
    setMostrarModalLogin(true);
  };

  // Función para cerrar el modal de login
  const cerrarModalLogin = () => {
    setMostrarModalLogin(false);
  };

  return (
    <Router>
      <div className="app">
        {/* Navbar siempre visible */}
        <Navbar onLoginClick={abrirModalLogin} />
        
        {/* Contenido principal */}
        <main className="main-content">
          <Routes>
            {/* Ruta pública - Landing page */}
            <Route 
              path="/" 
              element={
                autenticado ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <LandingPage />
                )
              } 
            />
            
            {/* Rutas protegidas del dashboard */}
            <Route 
              path="/dashboard" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            {/* Rutas para diferentes secciones del dashboard */}
            <Route 
              path="/suscriptores" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            <Route 
              path="/empresas" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            <Route 
              path="/clientes" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            <Route 
              path="/proveedores" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            <Route 
              path="/productos-insumos" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            <Route 
              path="/insumos" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            <Route 
              path="/distritos" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            <Route 
              path="/tareas" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            <Route 
              path="/sectores" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            <Route 
              path="/tareas-favoritas" 
              element={
                <RutaProtegida>
                  <LayoutDashboard />
                </RutaProtegida>
              } 
            />
            
            {/* Rutas públicas adicionales */}
            <Route path="/servicios" element={<LandingPage />} />
            <Route path="/presupuestos" element={<LandingPage />} />
            <Route path="/seguimiento" element={<LandingPage />} />
            <Route path="/contacto" element={<LandingPage />} />
            <Route path="/testimonios" element={<LandingPage />} />
            <Route path="/faq" element={<LandingPage />} />
            
            {/* Ruta de login (redirige al modal) */}
            <Route 
              path="/login" 
              element={
                autenticado ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Navigate to="/" replace />
                )
              } 
            />
            

            
            {/* Ruta por defecto - redirigir a inicio */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Modal de login */}
        <ModalLogin 
          estaAbierto={mostrarModalLogin}
          cerrarModal={cerrarModalLogin}
        />
      </div>
    </Router>
  );
};

export default App;
