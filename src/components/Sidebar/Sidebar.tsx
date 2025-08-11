// Componente de barra lateral (sidebar)
// Muestra el menú de navegación del dashboard con acceso basado en roles

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiUsers, 
  FiMapPin, 
  FiList, 
  FiStar,
  FiChevronDown,
  FiChevronRight,
  FiPackage
} from 'react-icons/fi';
import { usarTiendaAutenticacion } from '../../store/tiendaAutenticacion';
import { usarTiendaIdioma } from '../../store/tiendaIdioma';
import type { ElementoMenu } from '../../types';
import './Sidebar.css';

// Componente principal del Sidebar
const Sidebar: React.FC = () => {
  // Estados locales
  const [seccionesAbiertas, setSeccionesAbiertas] = useState<{[key: string]: boolean}>({
    'maestros_sistemas': true,
    'maestros_gerencia': true,
    'maestros_usuario': true,
    'favoritos': true
  });

  // Obtener datos de las tiendas
  const { usuario } = usarTiendaAutenticacion();
  const { obtenerTexto } = usarTiendaIdioma();
  const location = useLocation();

  // Definir elementos del menú según el rol del usuario
  const obtenerElementosMenu = (): ElementoMenu[] => {
    const elementos: ElementoMenu[] = [
      // Dashboard Principal - visible para todos
      {
        id: 'dashboard',
        titulo: obtenerTexto('dashboard_principal'),
        icono: 'FiHome',
        ruta: '/dashboard',
        seccion: 'dashboard',
        visiblePara: ['admin', 'gerencia', 'usuario']
      },
      
      // Maestros de Sistemas - solo admin
      {
        id: 'suscriptores',
        titulo: obtenerTexto('suscriptores'),
        icono: 'FiUsers',
        ruta: '/suscriptores',
        seccion: 'maestros_sistemas',
        visiblePara: ['admin']
      },
      
      // Maestros de Gerencia - admin y gerencia
      {
        id: 'empresas',
        titulo: obtenerTexto('empresas'),
        icono: 'FiBuilding',
        ruta: '/empresas',
        seccion: 'maestros_gerencia',
        visiblePara: ['admin', 'gerencia']
      },
      {
        id: 'clientes',
        titulo: obtenerTexto('clientes') || 'Clientes',
        icono: 'FiUsers',
        ruta: '/clientes',
        seccion: 'maestros_gerencia',
        visiblePara: ['admin', 'gerencia']
      },
      {
        id: 'proveedores',
        titulo: obtenerTexto('proveedores') || 'Proveedores',
        icono: 'FiTruck',
        ruta: '/proveedores',
        seccion: 'maestros_gerencia',
        visiblePara: ['admin', 'gerencia']
      },
      {
        id: 'distritos',
        titulo: obtenerTexto('distritos'),
        icono: 'FiMapPin',
        ruta: '/distritos',
        seccion: 'maestros_gerencia',
        visiblePara: ['admin', 'gerencia']
      },
      {
        id: 'productos_insumos',
        titulo: obtenerTexto('productos_insumos'),
        icono: 'FiPackage',
        ruta: '/productos-insumos',
        seccion: 'maestros_gerencia',
        visiblePara: ['admin', 'gerencia']
      },
      {
        id: 'insumos',
        titulo: 'Insumos',
        icono: 'FiPackage',
        ruta: '/insumos',
        seccion: 'maestros_gerencia',
        visiblePara: ['admin', 'gerencia']
      },
      
      // Maestros de Usuario - todos los roles
      {
        id: 'tareas',
        titulo: obtenerTexto('tareas'),
        icono: 'FiList',
        ruta: '/tareas',
        seccion: 'maestros_usuario',
        visiblePara: ['admin', 'gerencia', 'usuario']
      },
      
      // Favoritos - todos los roles
      {
        id: 'sectores',
        titulo: obtenerTexto('sectores'),
        icono: 'FiStar',
        ruta: '/sectores',
        seccion: 'favoritos',
        visiblePara: ['admin', 'gerencia', 'usuario']
      },
      {
        id: 'tareas_favoritas',
        titulo: obtenerTexto('tareas'),
        icono: 'FiList',
        ruta: '/tareas-favoritas',
        seccion: 'favoritos',
        visiblePara: ['admin', 'gerencia', 'usuario']
      }
    ];

    return elementos;
  };

  // Función para alternar sección
  const alternarSeccion = (seccion: string) => {
    setSeccionesAbiertas(prev => ({
      ...prev,
      [seccion]: !prev[seccion]
    }));
  };

  // Función para obtener icono por nombre
  const obtenerIcono = (nombreIcono: string) => {
    const iconos: {[key: string]: React.ReactNode} = {
      'FiHome': <FiHome />,
      'FiUsers': <FiUsers />,
      'FiBuilding': <FiHome />,
      'FiMapPin': <FiMapPin />,
      'FiList': <FiList />,
      'FiStar': <FiStar />,
      'FiPackage': <FiPackage />
    };
    return iconos[nombreIcono] || <FiHome />;
  };

  // Función para verificar si un elemento es visible para el usuario actual
  const esElementoVisible = (elemento: ElementoMenu): boolean => {
    if (!usuario) return false;
    return elemento.visiblePara.includes(usuario.rol);
  };

  // Función para agrupar elementos por sección
  const agruparElementosPorSeccion = () => {
    const elementos = obtenerElementosMenu();
    const agrupados: {[key: string]: ElementoMenu[]} = {};

    elementos.forEach(elemento => {
      if (esElementoVisible(elemento)) {
        if (!agrupados[elemento.seccion]) {
          agrupados[elemento.seccion] = [];
        }
        agrupados[elemento.seccion].push(elemento);
      }
    });

    return agrupados;
  };

  // Función para obtener título de sección
  const obtenerTituloSeccion = (seccion: string): string => {
    const titulos: {[key: string]: string} = {
      'dashboard': 'DASHBOARD',
      'maestros_sistemas': obtenerTexto('maestros_sistemas'),
      'maestros_gerencia': obtenerTexto('maestros_gerencia'),
      'maestros_usuario': obtenerTexto('maestros_usuario'),
      'favoritos': obtenerTexto('favoritos')
    };
    return titulos[seccion] || seccion;
  };

  // Función para verificar si una ruta está activa
  const esRutaActiva = (ruta: string): boolean => {
    return location.pathname === ruta;
  };

  const elementosAgrupados = agruparElementosPorSeccion();

  return (
    <aside className="sidebar">
      <div className="sidebar-contenido">
        {/* Iterar sobre las secciones */}
        {Object.entries(elementosAgrupados).map(([seccion, elementos]) => (
          <div key={seccion} className="seccion-menu">
            {/* Encabezado de sección */}
            <button
              className="seccion-header"
              onClick={() => alternarSeccion(seccion)}
            >
              <span className="seccion-titulo">
                {obtenerTituloSeccion(seccion)}
              </span>
              {seccionesAbiertas[seccion] ? (
                <FiChevronDown className="icono-flecha" />
              ) : (
                <FiChevronRight className="icono-flecha" />
              )}
            </button>

            {/* Elementos de la sección */}
            {seccionesAbiertas[seccion] && (
              <div className="seccion-elementos">
                {elementos.map((elemento) => (
                  <Link
                    key={elemento.id}
                    to={elemento.ruta}
                    className={`elemento-menu ${esRutaActiva(elemento.ruta) ? 'activo' : ''}`}
                  >
                    <span className="elemento-icono">
                      {obtenerIcono(elemento.icono)}
                    </span>
                    <span className="elemento-titulo">
                      {elemento.titulo}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar; 